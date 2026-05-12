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

    if (hasApiKeys && process.env.OPENAI_API_KEY !== 'sk-...') {
      try {
        const { ChatOpenAI } = await import('@langchain/openai');
        const { PromptTemplate } = await import('@langchain/core/prompts');

        const chat = new ChatOpenAI({ 
          modelName: 'gpt-3.5-turbo',
          temperature: 0.1,
          openAIApiKey: process.env.OPENAI_API_KEY
        });

        const promptTemplate = PromptTemplate.fromTemplate(`
          You are SENSE AI. Provide a DIRECT and CONCISE response based ONLY on the provided context.
          
          RULES:
          1. If the user mentions a city or state (e.g., Delhi, Mumbai, Haryana), output the specific facts for that tag from the context.
          2. DO NOT add conversational filler or general advice.
          3. If multiple tags are mentioned, provide info for each on a new line.
          4. Respond in the requested language: {language}.
          5. If no context is found, say: "I don't have specific data for that location yet."

          CONTEXT:
          {context}

          USER QUERY: {query}
          
          DIRECT RESPONSE:
        `);

        const chain = promptTemplate.pipe(chat);
        const response = await chain.invoke({ 
          context, 
          query, 
          stationCode: stationCode || 'General',
          language: language || 'English' 
        });
        
        answer = response.content.toString();
      } catch (err) {
        console.error('[OpenAI API Error]:', err);
        // Graceful fallback to mock if API fails
        answer = generateMockResponse(query, context, stationCode, language);
      }
    } else {
      // DEV/MOCK: Generate smart contextual responses for the demo without keys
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
  if (context && context.length > 5) {
    return context;
  }
  
  const q = query.toLowerCase();
  const isGreeting = /\b(hi|hello|namaste|hey)\b/i.test(q);
  if (isGreeting) return "I am SENSE AI. Mention a state or city for direct station info.";

  return "I don't have specific data for that location yet.";
}
