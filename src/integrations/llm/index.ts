import { Message } from '../../agents/types';

export interface LLMConfig {
  model: string;
  temperature?: number;
  maxTokens?: number;
  apiKey?: string;
}

export interface LLMResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  model: string;
}

export abstract class BaseLLM {
  protected config: LLMConfig;

  constructor(config: LLMConfig) {
    this.config = config;
  }

  abstract complete(messages: Message[]): Promise<LLMResponse>;

  abstract stream(messages: Message[]): AsyncGenerator<string>;
}

export class OpenAILLM extends BaseLLM {
  async complete(messages: Message[]): Promise<LLMResponse> {
    // Placeholder - integrate with OpenAI API
    return {
      content: 'OpenAI response placeholder',
      model: this.config.model,
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    };
  }

  async *stream(messages: Message[]): AsyncGenerator<string> {
    // Placeholder - implement streaming
    yield 'Streaming response';
  }
}

export class AnthropicLLM extends BaseLLM {
  async complete(messages: Message[]): Promise<LLMResponse> {
    // Placeholder - integrate with Anthropic API
    return {
      content: 'Anthropic response placeholder',
      model: this.config.model,
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    };
  }

  async *stream(messages: Message[]): AsyncGenerator<string> {
    // Placeholder - implement streaming
    yield 'Streaming response';
  }
}
