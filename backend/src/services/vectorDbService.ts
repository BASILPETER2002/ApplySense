import { Pinecone } from '@pinecone-database/pinecone';

type VectorEntry = {
  id: string;
  values: number[];
  metadata?: any;
};

// We define a mock interface in case the API key is not yet set
class MockVectorDB {
  private store: VectorEntry[] = [];
  async upsert(entries: VectorEntry[]) {
    this.store.push(...entries);
    console.log(`Inserted ${entries.length} vectors into Mock DB.`);
  }
  async query(queryVector: number[], topK: number = 3) {
    const dotProduct = (a: number[], b: number[]) => a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magnitude = (v: number[]) => Math.sqrt(v.reduce((sum, val) => sum + val * val, 0));
    const results = this.store.map(entry => {
      const sim = dotProduct(queryVector, entry.values) / (magnitude(queryVector) * magnitude(entry.values));
      return { ...entry, score: sim };
    });
    return results.sort((a, b) => b.score - a.score).slice(0, topK);
  }
}

class PineconeDB {
  private indexName = 'applysense-resumes';
  private pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY || 'dummy_key'
  });

  async upsert(entries: VectorEntry[]) {
    try {
      const index = this.pc.index(this.indexName);
      // Pinecone expects an array of records wrapped in an options object
      await index.upsert({ records: entries });
      console.log(`Successfully upserted ${entries.length} vectors to Pinecone.`);
    } catch (err: any) {
      console.error('Pinecone Upsert Error:', err.message);
    }
  }

  async query(queryVector: number[], topK: number = 3) {
    try {
      const index = this.pc.index(this.indexName);
      const queryResponse = await index.query({
        vector: queryVector,
        topK,
        includeMetadata: true,
      });
      return queryResponse.matches || [];
    } catch (err: any) {
      console.error('Pinecone Query Error:', err.message);
      return [];
    }
  }
}

// Export the real DB if key is provided, else fallback to mock so it won't crash
export const vectorDb = process.env.PINECONE_API_KEY && process.env.PINECONE_API_KEY !== 'mocked_pinecone_key'
  ? new PineconeDB() 
  : new MockVectorDB();
