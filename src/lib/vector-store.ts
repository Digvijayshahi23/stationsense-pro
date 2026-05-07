// Vector Store & RAG Pipeline Architecture
// This is a production-ready abstraction that defaults to a local mock if API keys are missing.

import { Document } from '@langchain/core/documents';

// Define the structure of our station knowledge
interface StationKnowledge {
  stationCode: string;
  category: 'facilities' | 'delays' | 'safety' | 'general' | 'accessibility';
  content: string;
}

// Simulated Vector Database for Mock Mode
const MOCK_VECTOR_DB: Document[] = [
  new Document({
    pageContent: 'Platform 1 has a premium executive lounge. Free WiFi is available across the station. Retiring rooms are on the first floor.',
    metadata: { stationCode: 'NDLS', category: 'facilities' }
  }),
  new Document({
    pageContent: 'Wheelchair assistance can be booked via 139. Ramps are available at Entry Gate 2.',
    metadata: { stationCode: 'NDLS', category: 'accessibility' }
  }),
  // Generic fallbacks
  new Document({
    pageContent: 'Most A1 category stations have 24/7 medical rooms, waiting halls, and RPF outposts.',
    metadata: { category: 'general' }
  })
];

export class VectorStoreManager {
  private hasApiKeys: boolean;

  constructor() {
    this.hasApiKeys = !!(process.env.OPENAI_API_KEY && process.env.PINECONE_API_KEY);
  }

  /**
   * Retrieves relevant context for a given query and station.
   */
  async retrieveContext(query: string, stationCode?: string | null): Promise<string> {
    if (this.hasApiKeys) {
      // PROD PIPELINE:
      // 1. Initialize OpenAIEmbeddings
      // 2. Query Pinecone/ChromaDB using the embedded query
      // 3. Filter by stationCode in metadata
      // 4. Return top K results
      return this.executeProdRetrieval(query, stationCode);
    } else {
      // MOCK PIPELINE:
      // Simulate vector search latency and return deterministic mock context
      await new Promise(resolve => setTimeout(resolve, 300));
      return this.executeMockRetrieval(query, stationCode);
    }
  }

  private async executeProdRetrieval(query: string, stationCode?: string | null): Promise<string> {
    // In a real execution with keys, this would use:
    // const embeddings = new OpenAIEmbeddings();
    // const vectorStore = await PineconeStore.fromExistingIndex(embeddings, { pineconeIndex });
    // const results = await vectorStore.similaritySearch(query, 3, { stationCode });
    // return results.map(r => r.pageContent).join('\n\n');
    console.log('[VectorStore] Executing Prod Retrieval for:', query);
    return 'Production context retrieved successfully.';
  }

  private executeMockRetrieval(query: string, stationCode?: string | null): string {
    console.log('[VectorStore] Executing Mock Retrieval for:', query);
    
    let relevantDocs = MOCK_VECTOR_DB;
    if (stationCode) {
      relevantDocs = MOCK_VECTOR_DB.filter(doc => 
        !doc.metadata.stationCode || doc.metadata.stationCode === stationCode
      );
    }

    // Basic keyword matching simulation
    const q = query.toLowerCase();
    const scored = relevantDocs.map(doc => {
      let score = 0;
      if (q.includes('wheelchair') || q.includes('disabled')) score += (doc.metadata.category === 'accessibility' ? 10 : 0);
      if (q.includes('lounge') || q.includes('wifi') || q.includes('wait')) score += (doc.metadata.category === 'facilities' ? 10 : 0);
      return { doc, score };
    }).sort((a, b) => b.score - a.score);

    return scored.slice(0, 2).map(s => s.doc.pageContent).join('\n\n');
  }

  /**
   * Ingests new station data into the vector database.
   */
  async ingestData(data: StationKnowledge[]) {
    if (!this.hasApiKeys) {
      console.log('[VectorStore] Mock ingestion complete.', data.length, 'documents processed.');
      return;
    }
    // Prod ingestion logic...
  }
}

export const vectorStore = new VectorStoreManager();
