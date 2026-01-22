// Main entry point
export { BaseAgent } from './agents';
export { ToolRegistry, calculatorTool, searchTool } from './tools';
export { ShortTermMemory, LongTermMemory } from './memory';
export { ChainExecutor } from './chains';
export { OpenAILLM, AnthropicLLM } from './integrations/llm';
export { InMemoryVectorStore } from './integrations/vectorStore';
export { Logger, LogLevel } from './utils/logger';
export { loadConfig, config } from './utils/config';
export * from './agents/types';

// Example usage
import { BaseAgent } from './agents';
import { calculatorTool, searchTool } from './tools';
import { config } from './utils/config';

export const createAgent = (name: string = 'DefaultAgent') => {
  const agent = new BaseAgent({
    name,
    model: config.llm.model,
    temperature: config.llm.temperature,
    maxTokens: config.llm.maxTokens,
    maxIterations: config.agent.maxIterations,
  });

  // Register default tools
  agent.registerTool(calculatorTool);
  agent.registerTool(searchTool);

  return agent;
};
