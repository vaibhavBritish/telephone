import { createClient } from '@deepgram/sdk';
import axios from 'axios';

export class VoiceService {
  private deepgram;

  constructor() {
    this.deepgram = createClient(process.env.DEEPGRAM_API_KEY || '');
  }

  /**
   * Deepgram STT (Streaming)
   * This would typically be used within a WebSocket connection
   */
  getDeepgramLiveClient() {
    return this.deepgram.listen.live({
      model: 'nova-2',
      language: 'en-US',
      smart_format: true,
      encoding: 'mulaw', // Standard for Twilio
      sample_rate: 8000,
    });
  }

  /**
   * Deepgram Aura TTS (Streaming)
   */
  async getDeepgramTtsStream(text: string, model: string = 'aura-2-odysseus-en') {
    const url = `https://api.deepgram.com/v1/speak?model=${model}&encoding=mulaw&sample_rate=8000`;
    
    const response = await axios({
      method: 'post',
      url,
      data: { text },
      headers: {
        'Authorization': `Token ${process.env.DEEPGRAM_API_KEY}`,
        'Content-Type': 'application/json',
      },
      responseType: 'stream',
    });

    return response.data;
  }

  /**
   * ElevenLabs TTS (Streaming)
   * Returns a readable stream of audio data
   */
  async getElevenLabsStream(text: string, voiceId: string) {
    const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/stream`;
    
    const response = await axios({
      method: 'post',
      url,
      data: {
        text,
        model_id: 'eleven_monolingual_v1',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      },
      headers: {
        'Accept': 'audio/mpeg',
        'xi-api-key': process.env.ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
      },
      responseType: 'stream',
    });

    return response.data;
  }
}
