# Aura AI | Telephonic AI SaaS

A secure, multi-tenant telephonic AI platform that enables businesses to deploy natural voice agents for phone calls and meeting scheduling.

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18 or later
- **MongoDB**: Atlas cluster or local instance
- **Ngrok**: Required for local testing to receive Twilio webhooks

### 2. Environment Setup
Fill in the `.env` file at the root of the project with your API keys:
```env
DATABASE_URL="postgresql://..."
OPENAI_API_KEY="sk-..."
DEEPGRAM_API_KEY="..."
ELEVENLABS_API_KEY="..."
TWILIO_ACCOUNT_SID="..."
TWILIO_AUTH_TOKEN="..."
```

### 3. Database Initialization
```bash
# Install dependencies
npm install

# Push the schema to your database
npx prisma db push

# Generate Prisma client
npx prisma generate
```

### 4. Running the Dashboard (Frontend)
The dashboard allows you to configure agents and view call logs.
```bash
npm run dev
# Dashboard available at http://localhost:3000
```

### 5. Running the Voice Service (Telephony Backend)
The voice service handles the real-time bi-directional audio streams.
```bash
cd apps/voice-service
npm install
node server.js
# Voice service listening on port 5050
```

### 6. Local Telephony Testing
To test actual phone calls:
1. Start an Ngrok tunnel to the voice service:
   ```bash
   ngrok http 5050
   ```
2. Copy the Ngrok URL (e.g., `https://abcd-123.ngrok-free.app`).
3. In your Twilio Console, set the **Voice URL** for your phone number to:
   `https://abcd-123.ngrok-free.app/incoming-call`
4. Call your Twilio number!

## 🛠 Tech Stack
- **Frontend**: Next.js 15 (App Router), Tailwind CSS, Lucide Icons
- **Backend**: Next.js API Routes + Fastify (WebSocket Server)
- **Database**: MongoDB with Prisma ORM
- **AI**: OpenAI GPT-4o, Deepgram (STT), ElevenLabs (TTS)
- **Telephony**: Twilio Media Streams
