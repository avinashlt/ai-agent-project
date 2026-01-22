import { Message } from '../agents/types';

export interface MemoryDocument {
  id: string;
  content: string;
  metadata: Record<string, any>;
  embedding?: number[];
  timestamp: Date;
}

export class LongTermMemory {
  private documents: Map<string, MemoryDocument> = new Map();

  async store(document: MemoryDocument): Promise<void> {
    this.documents.set(document.id, document);
  }

  async retrieve(id: string): Promise<MemoryDocument | undefined> {
    return this.documents.get(id);
  }

  async search(query: string, limit: number = 5): Promise<MemoryDocument[]> {
    // Placeholder - implement semantic search with vector store
    const results = Array.from(this.documents.values())
      .filter(doc => doc.content.toLowerCase().includes(query.toLowerCase()))
      .slice(0, limit);
    return results;
  }

  async delete(id: string): Promise<boolean> {
    return this.documents.delete(id);
  }

  async clear(): Promise<void> {
    this.documents.clear();
  }

  async getAll(): Promise<MemoryDocument[]> {
    return Array.from(this.documents.values());
  }

  size(): number {
    return this.documents.size;
  }
}
