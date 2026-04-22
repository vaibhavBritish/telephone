const fastify = require('fastify')({ logger: true });
const fastifyWebsocket = require('@fastify/websocket');
const twilio = require('twilio');
const OpenAI = require('openai');
const axios = require('axios');
const dotenv = require('dotenv');
const { PrismaClient } = require('@prisma/client');

dotenv.config();
dotenv.config({ path: '../../.env' });

fastify.register(fastifyWebsocket);

const { createClient } = require('@deepgram/sdk');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const prisma = new PrismaClient();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

const PORT = process.env.PORT || 5050;

/**
 * Middleware: Twilio Request Validation
 * Ensures that only Twilio can call our webhooks
 */
const validateTwilioRequest = (request, reply, done) => {
  if (process.env.NODE_ENV === 'development') return done();

  const signature = request.headers['x-twilio-signature'];
  const url = `${request.protocol}://${request.hostname}${request.url}`;
  const params = request.body || {};

  const isValid = twilio.validateRequest(
    process.env.TWILIO_AUTH_TOKEN,
    signature,
    url,
    params
  );

  if (!isValid) {
    return reply.status(403).send('Forbidden: Invalid Twilio Signature');
  }
  done();
};

/**
 * Twilio Voice Webhook
 */
fastify.post('/incoming-call', { preHandler: validateTwilioRequest }, async (request, reply) => {
  const agentId = request.query.agentId || '662615462fc1d0f5e1439013'; 

  const twiml = new twilio.twiml.VoiceResponse();
  const connect = twiml.connect();
  connect.stream({ 
    url: `wss://${request.headers.host}/media-stream?agentId=${agentId}` 
  });
  
  reply.type('text/xml').send(twiml.toString());
});

/**
 * Exotel Voice Webhook (India)
 * Supports both GET and POST for maximum compatibility
 */
fastify.route({
  method: ['GET', 'POST'],
  url: '/exotel-incoming',
  handler: async (request, reply) => {
    console.log(`📞 INCOMING CALL FROM EXOTEL (${request.method})`);
    
    // Check both query and body for agentId
    const agentId = request.query.agentId || (request.body && request.body.agentId);
    
    if (!agentId) {
      console.error('❌ ERROR: No agentId provided in Exotel webhook!');
    }
  
  // Exotel uses ExoML, which is very similar to TwiML
  const exoml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Connect>
        <Stream url="wss://${request.headers.host}/media-stream/${agentId}" />
    </Connect>
</Response>`;

  reply.type('text/xml').send(exoml);
  }
});

/**
 * WebSocket Media Stream Handler
 */
fastify.register(async (fastify) => {
  fastify.get('/media-stream/:agentId', { websocket: true }, async (connection, req) => {
    console.log('📡 WS: Handshake attempt received');
    console.log('📡 WS: Headers:', JSON.stringify(req.headers, null, 2));

    let streamSid;
    let dgLive;
    let agent;
    let messages = [];

    // Extract agentId from path parameter
    const agentId = req.params.agentId;
    console.log('🤖 WS: Target Agent ID:', agentId);

    try {
      agent = await prisma.agent.findUnique({
        where: { id: agentId }
      });
      
      if (!agent) {
        console.log('⚠️ Agent not found, using default fallback');
        agent = { 
          name: 'Assistant', 
          prompt: 'You are a helpful business assistant. Be concise.',
          voiceId: '21m00Tcm4TlvDq8ikWAM',
          language: 'en-US'
        };
      }
      console.log(`✅ Using Agent: ${agent.name} (${agent.language})`);

      messages = [{ 
        role: 'system', 
        content: `You are ${agent.name}. ${agent.prompt}` 
      }];
    } catch (error) {
      console.error('❌ DATABASE ERROR:', error);
      connection.socket.close();
      return;
    }

    try {
      dgLive = deepgram.listen.live({
        model: 'nova-2',
        language: agent.language || 'en-US',
        smart_format: true,
        encoding: 'mulaw',
        sample_rate: 8000,
      });

      dgLive.on('open', async () => {
        console.log('🎙️ Deepgram connection opened');
        const greeting = `Hello! I am ${agent.name}. How can I help you today?`;
        console.log('🤖 Greeting:', greeting);
        const audioBuffer = await getAudio(greeting, agent.voiceId);
        connection.socket.send(JSON.stringify({
          event: 'media',
          streamSid: streamSid,
          media: { payload: audioBuffer.toString('base64') },
        }));
      });
      dgLive.on('error', (e) => console.error('❌ Deepgram Error:', e));
    } catch (e) {
      console.error('❌ Failed to initialize Deepgram:', e);
    }

    const handleTranscript = async (data) => {
      const transcript = data.channel?.alternatives?.[0]?.transcript;
      if (transcript && data.is_final) {
        console.log('🎤 User:', transcript);
        messages.push({ role: 'user', content: transcript });

        // Using Gemini for thinking
        const model = genAI.getGenerativeModel({ 
          model: 'gemini-2.0-flash',
          systemInstruction: `You are ${agent.name}. ${agent.prompt}`
        });

        const history = messages.filter(m => m.role !== 'system').slice(0, -1).map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }],
        }));

        const chat = model.startChat({ history });
        const result = await chat.sendMessage(transcript);
        const aiText = result.response.text();
        
        console.log('🤖 AI:', aiText);
        messages.push({ role: 'assistant', content: aiText });

        const audioBuffer = await getAudio(aiText, agent.voiceId);
        
        connection.socket.send(JSON.stringify({
          event: 'media',
          streamSid: streamSid,
          media: {
            payload: audioBuffer.toString('base64'),
          },
        }));
      }
    };

    dgLive.on('transcript', handleTranscript);
    dgLive.on('Results', handleTranscript); // For some Deepgram versions

    connection.socket.on('message', async (message) => {
      const data = JSON.parse(message);
      if (data.event === 'start') {
        streamSid = data.start.streamSid;
      } else if (data.event === 'media') {
        if (dgLive.getReadyState() === 1) {
          dgLive.send(Buffer.from(data.media.payload, 'base64'));
        }
      }
    });

    connection.socket.on('close', () => {
      if (dgLive) dgLive.finish();
    });
  });
});

/**
 * Smart TTS Provider (Deepgram Aura or ElevenLabs)
 */
async function getAudio(text, voiceId) {
  // If it's a Deepgram Aura voice
  if (voiceId.startsWith('aura-')) {
    console.log(`🔊 Using Deepgram Aura TTS: ${voiceId}`);
    try {
      const response = await axios.post(
        `https://api.deepgram.com/v1/speak?model=${voiceId}&encoding=mulaw&sample_rate=8000`,
        { text },
        {
          headers: {
            'Authorization': `Token ${process.env.DEEPGRAM_API_KEY}`,
            'Content-Type': 'application/json'
          },
          responseType: 'arraybuffer'
        }
      );
      return Buffer.from(response.data);
    } catch (err) {
      console.error('❌ Deepgram TTS Error:', err.response?.data || err.message);
      // Fallback to ElevenLabs if Deepgram fails
      return getElevenLabsAudio(text, '21m00Tcm4TlvDq8ikWAM');
    }
  }

  // Otherwise use ElevenLabs
  console.log(`🔊 Using ElevenLabs TTS: ${voiceId}`);
  return getElevenLabsAudio(text, voiceId);
}

async function getElevenLabsAudio(text, voiceId) {
  const response = await axios({
    method: 'post',
    url: `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    data: { text, model_id: 'eleven_monolingual_v1' },
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY },
    responseType: 'arraybuffer',
  });
  return Buffer.from(response.data);
}

/**
 * Health Check
 */
fastify.get('/health', async () => {
  return { status: 'ok', service: 'voice-bridge' };
});

const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: '0.0.0.0' });
    console.log(`🚀 Voice Service is running on port ${PORT}`);
    console.log(`👉 Test here: http://localhost:${PORT}/health`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
