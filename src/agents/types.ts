export interface AgentConfig {
  name: string;
  description?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  maxIterations?: number;
  tools?: string[];
  memoryType?: 'short-term' | 'long-term' | 'none';
}

export interface AgentResponse {
  success: boolean;
  result?: any;
  error?: string;
  iterations: number;
  executionTime: number;
  toolsUsed: string[];
}

export interface AgentStep {
  thought: string;
  action?: string;
  actionInput?: any;
  observation?: string;
}

export interface Tool {
  name: string;
  description: string;
  execute: (input: any) => Promise<any>;
  schema?: any;
}

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}
