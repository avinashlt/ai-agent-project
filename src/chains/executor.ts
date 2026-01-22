export interface ChainStep {
  name: string;
  execute: (input: any) => Promise<any>;
  onError?: (error: Error) => Promise<any>;
}

export class ChainExecutor {
  private steps: ChainStep[] = [];

  addStep(step: ChainStep): void {
    this.steps.push(step);
  }

  async run(initialInput: any): Promise<any> {
    let currentInput = initialInput;

    for (const step of this.steps) {
      try {
        currentInput = await step.execute(currentInput);
      } catch (error) {
        if (step.onError) {
          currentInput = await step.onError(error as Error);
        } else {
          throw error;
        }
      }
    }

    return currentInput;
  }

  async runParallel(input: any): Promise<any[]> {
    const promises = this.steps.map(step => step.execute(input));
    return await Promise.all(promises);
  }

  clear(): void {
    this.steps = [];
  }

  getSteps(): ChainStep[] {
    return [...this.steps];
  }
}
