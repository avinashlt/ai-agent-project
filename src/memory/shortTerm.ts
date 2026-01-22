import { Message } from '../agents/types';

export class ShortTermMemory {
  private messages: Message[] = [];
  private maxMessages: number;

  constructor(maxMessages: number = 10) {
    this.maxMessages = maxMessages;
  }

  add(message: Message): void {
    this.messages.push(message);
    
    // Keep only the most recent messages
    if (this.messages.length > this.maxMessages) {
      this.messages = this.messages.slice(-this.maxMessages);
    }
  }

  getAll(): Message[] {
    return [...this.messages];
  }

  clear(): void {
    this.messages = [];
  }

  getRecent(count: number): Message[] {
    return this.messages.slice(-count);
  }

  getByRole(role: 'system' | 'user' | 'assistant'): Message[] {
    return this.messages.filter(msg => msg.role === role);
  }

  size(): number {
    return this.messages.length;
  }
}
