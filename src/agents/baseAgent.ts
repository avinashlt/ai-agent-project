import { AgentConfig, AgentResponse, AgentStep, Tool, Message } from './types';
import { ToolRegistry } from '../tools/registry';
import { Logger } from '../utils/logger';

export class BaseAgent {
  protected config: AgentConfig;
  protected toolRegistry: ToolRegistry;
  protected logger: Logger;
  protected conversationHistory: Message[] = [];

  constructor(config: AgentConfig) {
    this.config = {
      temperature: 0.7,
      maxTokens: 2000,
      maxIterations: 10,
      memoryType: 'short-term',
      ...config,
    };
    this.toolRegistry = new ToolRegistry();
    this.logger = new Logger(config.name);
  }

  async run(input: string): Promise<AgentResponse> {
    const startTime = Date.now();
    let iterations = 0;
    const toolsUsed: string[] = [];

    try {
      this.logger.info(`Starting agent execution: ${input}`);
      
      // Add user message to history
      this.addMessage('user', input);

      // Main execution loop
      while (iterations < this.config.maxIterations!) {
        iterations++;
        
        const step = await this.executeStep();
        
        if (step.action) {
          toolsUsed.push(step.action);
          this.logger.debug(`Executing tool: ${step.action}`);
        }

        // Check if we have a final answer
        if (this.isFinalAnswer(step)) {
          const executionTime = Date.now() - startTime;
          return {
            success: true,
            result: step.observation,
            iterations,
            executionTime,
            toolsUsed,
          };
        }
      }

      throw new Error('Max iterations reached without final answer');
    } catch (error) {
      const executionTime = Date.now() - startTime;
      this.logger.error('Agent execution failed', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        iterations,
        executionTime,
        toolsUsed,
      };
    }
  }

  protected async executeStep(): Promise<AgentStep> {
    // This should be implemented by subclasses to call LLM
    // For now, return a placeholder
    return {
      thought: 'Thinking...',
      action: undefined,
      observation: 'Not implemented',
    };
  }

  protected isFinalAnswer(step: AgentStep): boolean {
    // Check if the step contains a final answer
    return !step.action && !!step.observation;
  }

  protected addMessage(role: 'system' | 'user' | 'assistant', content: string) {
    this.conversationHistory.push({
      role,
      content,
      timestamp: new Date(),
    });
  }

  public registerTool(tool: Tool) {
    this.toolRegistry.register(tool);
  }

  public getTools(): Tool[] {
    return this.toolRegistry.getAll();
  }

  public clearHistory() {
    this.conversationHistory = [];
  }
}
