import { ToolRegistry } from '../../src/tools/registry';
import { Tool } from '../../src/agents/types';

describe('ToolRegistry', () => {
  let registry: ToolRegistry;

  beforeEach(() => {
    registry = new ToolRegistry();
  });

  const mockTool: Tool = {
    name: 'mock-tool',
    description: 'A mock tool for testing',
    execute: async (input: any) => `Executed: ${input}`,
  };

  test('should register a tool', () => {
    registry.register(mockTool);
    expect(registry.has('mock-tool')).toBe(true);
  });

  test('should throw error when registering duplicate tool', () => {
    registry.register(mockTool);
    expect(() => registry.register(mockTool)).toThrow();
  });

  test('should unregister a tool', () => {
    registry.register(mockTool);
    registry.unregister('mock-tool');
    expect(registry.has('mock-tool')).toBe(false);
  });

  test('should get a tool by name', () => {
    registry.register(mockTool);
    const tool = registry.get('mock-tool');
    expect(tool).toBeDefined();
    expect(tool?.name).toBe('mock-tool');
  });

  test('should get all tools', () => {
    registry.register(mockTool);
    const tools = registry.getAll();
    expect(tools).toHaveLength(1);
  });

  test('should execute a tool', async () => {
    registry.register(mockTool);
    const result = await registry.executeTool('mock-tool', 'test input');
    expect(result).toBe('Executed: test input');
  });

  test('should clear all tools', () => {
    registry.register(mockTool);
    registry.clear();
    expect(registry.getAll()).toHaveLength(0);
  });
});
