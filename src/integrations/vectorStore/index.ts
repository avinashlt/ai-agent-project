export interface VectorDocument {
  id: string;
  content: string;
  embedding: number[];
  metadata?: Record<string, any>;
}

export interface SearchResult {
  document: VectorDocument;
  score: number;
}

export abstract class BaseVectorStore {
  abstract add(document: VectorDocument): Promise<void>;
  
  abstract addBatch(documents: VectorDocument[]): Promise<void>;
  
  abstract search(query: number[], limit?: number): Promise<SearchResult[]>;
  
  abstract delete(id: string): Promise<boolean>;
  
  abstract clear(): Promise<void>;
}

export class InMemoryVectorStore extends BaseVectorStore {
  private documents: Map<string, VectorDocument> = new Map();

  async add(document: VectorDocument): Promise<void> {
    this.documents.set(document.id, document);
  }

  async addBatch(documents: VectorDocument[]): Promise<void> {
    for (const doc of documents) {
      await this.add(doc);
    }
  }

  async search(queryEmbedding: number[], limit: number = 10): Promise<SearchResult[]> {
    const results: SearchResult[] = [];

    for (const doc of this.documents.values()) {
      const score = this.cosineSimilarity(queryEmbedding, doc.embedding);
      results.push({ document: doc, score });
    }

    return results
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  async delete(id: string): Promise<boolean> {
    return this.documents.delete(id);
  }

  async clear(): Promise<void> {
    this.documents.clear();
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    return dotProduct / (magnitudeA * magnitudeB);
  }
}
