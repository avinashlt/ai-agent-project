import { BaseAgent } from '../../src/agents/baseAgent';
import { AgentConfig } from '../../src/agents/types';

describe('BaseAgent', () => {
  let agent: BaseAgent;
  const config: AgentConfig = {
    name: 'TestAgent',
    model: 'gpt-4',
    temperature: 0.7,
    maxTokens: 1000,
    maxIterations: 5,
  };

  beforeEach(() => {
    agent = new BaseAgent(config);
  });

  test('should initialize with correct config', () => {
    expect(agent).toBeInstanceOf(BaseAgent);
  });

  test('should register tools', () => {
    const tool = {
      name: 'test-tool',
      description: 'A test tool',
      execute: async (input: any) => input,
    };

    agent.registerTool(tool);
    const tools = agent.getTools();
    
    expect(tools).toHaveLength(1);
    expect(tools[0].name).toBe('test-tool');
  });

  test('should clear conversation history', () => {
    agent.clearHistory();
    // Additional assertions would require exposing conversationHistory
  });

  // Add more tests as needed
});
