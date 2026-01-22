export { ToolRegistry } from './registry';

// Example tools
export const calculatorTool = {
  name: 'calculator',
  description: 'Performs basic mathematical calculations',
  execute: async (input: string): Promise<number> => {
    try {
      // Simple eval for demo purposes - in production use a safe math parser
      return eval(input);
    } catch (error) {
      throw new Error('Invalid mathematical expression');
    }
  },
};

export const searchTool = {
  name: 'search',
  description: 'Searches for information on the web',
  execute: async (query: string): Promise<string> => {
    // Placeholder - integrate with actual search API
    return `Search results for: ${query}`;
  },
};
