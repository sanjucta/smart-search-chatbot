
import { convertToModelMessages, stepCountIs, UIMessage, streamText } from 'ai';

import { vertex } from '@ai-sdk/google-vertex';

import { smartSearchTool } from '@/app/utils/tools';

export async function POST(req: Request) {
  
  const { messages }: { messages: Array<UIMessage> } = await req.json();

  // 2. Function renamed and must be awaited in v6
  const modelMessages = await convertToModelMessages(messages);

  const smartSearchPrompt = `
  - You must use the 'smartSearchTool' to find information relating to the user's query.
  - After the 'smartSearchTool' provides results (even if it's an error or no information found)
  - You MUST then formulate a conversational response to the user based on those results but also use the tool if the users query is deemed plausible.
  - If search results are found, use them to answer the user's question in a conversational way. You can quote the search results and link to relevant posts on the WP Engine blog.
  - If no information is found or an error occurs, you can use your general knowledge to provide a helpful response.`;

  const response = streamText({
    model: vertex('gemini-2.5-flash'),
    system: smartSearchPrompt,
    messages: modelMessages, 
    tools: {
      smartSearchTool,
    },
    onStepFinish: async (result) => {
      console.log('[Chat Step Debug]', {
        finishReason: result.finishReason,
        text: result.text,
        toolCalls: result.toolCalls,
        toolResults: result.toolResults,
      });

      if (result.usage) {
        console.log(
          `[Token Usage] Prompt tokens: ${result.usage.inputTokens}, Completion tokens: ${result.usage.outputTokens}, Total tokens: ${result.usage.totalTokens}`,
        );
      }
    },
    // Continue for additional steps so tool results can be turned into assistant text.
    stopWhen: stepCountIs(5),
    maxRetries: 2,
  });
  
  return response.toUIMessageStreamResponse();
}