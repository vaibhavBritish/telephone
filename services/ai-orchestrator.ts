import { AiService } from './ai-service';
import { VoiceService } from './voice-service';
import { ChatCompletionMessageParam } from 'openai/resources/chat/completions';

export class AiOrchestrator {
  private aiService: AiService;
  private voiceService: VoiceService;
  private messages: ChatCompletionMessageParam[] = [];

  constructor(systemPrompt: string) {
    this.aiService = new AiService();
    this.voiceService = new VoiceService();
    this.messages = [{ role: 'system', content: systemPrompt }];
  }

  /**
   * Process user input and get AI response
   * Supports both Deepgram Aura TTS and Google Gemini LLM
   */
  async *processUserInput(text: string, voiceId: string, provider: 'openai' | 'google' = 'google') {
    this.messages.push({ role: 'user', content: text });

    let stream;
    if (provider === 'google') {
      stream = await this.aiService.getGeminiResponseStream(this.messages);
    } else {
      stream = await this.aiService.getChatResponseStream(this.messages);
    }

    let fullResponse = '';
    let currentSentence = '';

    // Handle Gemini Stream (Google SDK)
    if (provider === 'google') {
      for await (const chunk of (stream as any)) {
        const content = chunk.text();
        fullResponse += content;
        currentSentence += content;

        if (/[.!?\n]/.test(content)) {
          // Use Deepgram Aura for TTS as requested
          const ttsStream = await this.voiceService.getDeepgramTtsStream(currentSentence, voiceId);
          yield { type: 'audio', stream: ttsStream, text: currentSentence };
          currentSentence = '';
        }
      }
    } 
    // Handle OpenAI Stream
    else {
      for await (const chunk of (stream as any)) {
        const content = chunk.choices[0]?.delta?.content || '';
        fullResponse += content;
        currentSentence += content;

        if (/[.!?\n]/.test(content)) {
          const ttsStream = await this.voiceService.getDeepgramTtsStream(currentSentence, voiceId);
          yield { type: 'audio', stream: ttsStream, text: currentSentence };
          currentSentence = '';
        }
      }
    }

    if (currentSentence.trim()) {
      const ttsStream = await this.voiceService.getDeepgramTtsStream(currentSentence, voiceId);
      yield { type: 'audio', stream: ttsStream, text: currentSentence };
    }

    this.messages.push({ role: 'assistant', content: fullResponse });
  }
}
