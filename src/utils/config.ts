import * as dotenv from 'dotenv';

dotenv.config();

export interface AppConfig {
  llm: {
    provider: 'openai' | 'anthropic';
    model: string;
    apiKey: string;
    temperature: number;
    maxTokens: number;
  };
  agent: {
    maxIterations: number;
  };
  vectorStore: {
    provider: 'pinecone' | 'in-memory';
    apiKey?: string;
    environment?: string;
  };
  logging: {
    level: string;
  };
}

export const loadConfig = (): AppConfig => {
  return {
    llm: {
      provider: (process.env.LLM_PROVIDER as 'openai' | 'anthropic') || 'openai',
      model: process.env.MODEL_NAME || 'gpt-4',
      apiKey: process.env.OPENAI_API_KEY || '',
      temperature: parseFloat(process.env.TEMPERATURE || '0.7'),
      maxTokens: parseInt(process.env.MAX_TOKENS || '2000', 10),
    },
    agent: {
      maxIterations: parseInt(process.env.MAX_ITERATIONS || '10', 10),
    },
    vectorStore: {
      provider: (process.env.VECTOR_STORE_PROVIDER as 'pinecone' | 'in-memory') || 'in-memory',
      apiKey: process.env.PINECONE_API_KEY,
      environment: process.env.PINECONE_ENVIRONMENT,
    },
    logging: {
      level: process.env.LOG_LEVEL || 'info',
    },
  };
};

export const config = loadConfig();
