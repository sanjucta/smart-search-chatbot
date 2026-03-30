import { tool } from 'ai';
import { z } from 'zod';
import { getContext } from '@/app/utils/context';

// Define the search tool
export const smartSearchTool = tool({
  description:
    'Search for information about the users query using WP Engine Smart Search. Generate links to relevant posts on the WP Engine blog and provide summaries of the content to help answer user questions.',
  inputSchema: z.object({
    query: z
      .string()
      .describe(
        "The search query to find relevant information based on the user's question.",
      ),
  }),
  execute: async ({ query }) => {
    console.log(`[Tool Execution] Searching with query: "${query}"`);
    try {
      const context = await getContext(query);

      if (context.errors && context.errors.length > 0) {
        console.error(
          '[Tool Execution] Error fetching context:',
          context.errors,
        );
        // Return a structured error message that the LLM can understand
        return {
          error: `Error fetching context: ${context.errors[0].message}`,
        };
      }

      if (
        !context.data?.similarity?.docs ||
        context.data.similarity.docs.length === 0
      ) {
        console.log('[Tool Execution] No documents found for query:', query);
        return {
          searchResults: 'No relevant information found for your query.',
        };
      }

      console.log('[Tool Execution] Documents used:', context.data.similarity.docs);

      const formattedResults = context.data.similarity.docs.map((doc) => {
        if (!doc) {
          return {};
        }

        return {
          id: doc.id,
          title: doc.data.post_title,
          content: doc.data.post_content,
          url: doc.data.post_url,
          //categories: doc.data.categories?.map((category) => category.name),
          searchScore: doc.score,
        };
      });

      // console.log("[Tool Execution] Search results:", formattedResults);

      return { searchResults: formattedResults }; // Return the formatted string
    } catch (error) {
      console.error('[Tool Execution] Exception:', error);
      return {
        error: `An error occurred while searching: ${error instanceof Error ? error.message : String(error)}`,
      };
    }
  },
});
