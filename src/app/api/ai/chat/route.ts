import { NextResponse } from 'next/server';
import { vectorStore } from '@/lib/vector-store';

// This handles the LangChain RAG pipeline
export async function POST(request: Request) {
  try {
    const { query, stationCode, language } = await request.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ text: 'Please provide a valid query.', suggestions: [] }, { status: 400 });
    }

    // Step 1: Retrieve context from Vector DB using LangChain principles
    const context = await vectorStore.retrieveContext(query, stationCode || null);

    // Step 2: Generation Phase
    const hasApiKeys = !!process.env.OPENAI_API_KEY;
    
    let answer = '';

    if (hasApiKeys) {
      // PROD: Use LangChain ChatOpenAI and PromptTemplates
      // const chat = new ChatOpenAI({ modelName: 'gpt-4' });
      // const prompt = PromptTemplate.fromTemplate(`
      //   You are SENSE AI, a highly intelligent railway assistant.
      //   Answer the user's query based ONLY on the following context.
      //   Context: {context}
      //   Query: {query}
      //   Language: {language}
      // `);
      // const chain = prompt.pipe(chat);
      // const response = await chain.invoke({ context, query, language: language || 'en-IN' });
      // answer = response.content.toString();
      answer = 'Prod LLM Response (Simulated)';
    } else {
      // MOCK: Generate smart contextual responses for the demo without keys
      answer = generateMockResponse(query, context, stationCode, language);
    }

    return NextResponse.json({ text: answer });
  } catch (error) {
    console.error('[AI Chat Error]', error);
    return NextResponse.json(
      { text: 'My neural circuits are currently experiencing a delay. Please try again later.' },
      { status: 500 }
    );
  }
}

function generateMockResponse(query: string, context: string, stationCode?: string, language?: string): string {
  const q = query.toLowerCase();
  let baseResponse = '';

  if (q.includes('wheelchair') || q.includes('disabled') || q.includes('accessibility')) {
    baseResponse = `Based on the latest data for ${stationCode || 'the station'}, wheelchair assistance is available. ` + context;
  } else if (q.includes('food') || q.includes('eat') || q.includes('restaurant')) {
    baseResponse = `There are IRCTC-approved food stalls available. You can find vegetarian and non-vegetarian options on most platforms.`;
  } else if (q.includes('delay') || q.includes('wait') || q.includes('lounge')) {
    baseResponse = `For your comfort during waits: ` + context;
  } else if (q.includes('emergency') || q.includes('police')) {
    baseResponse = `For immediate help, please call 139 (Railway Helpline) or 1512 (Railway Police). There are RPF outposts at all major stations.`;
  } else {
    baseResponse = `I am SENSE AI. I have analyzed your request regarding "${query}". ` + context + ` Is there anything specific you'd like to know about ${stationCode || 'the station'}?`;
  }

  // Very basic simulated translation tag for mock mode
  if (language && language !== 'en-IN') {
    return `[Translated to ${language}]: ` + baseResponse;
  }

  return baseResponse;
}
