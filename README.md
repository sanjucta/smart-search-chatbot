# Smart Search RAG Chatbot

This project is a Next.js chatbot that uses Retrieval-Augmented Generation (RAG) to improve model answers with domain-specific content.

It augments LLM knowledge with a vector database exposed by the WP Engine AI Toolkit plugin (via a Smart Search GraphQL endpoint), then asks a Google Vertex-hosted Gemini model to answer using that retrieved context.

## What This Project Does

1. Takes a user question in the chat UI.
2. Calls a server-side tool (`smartSearchTool`) to retrieve relevant documents from WP Engine AI Toolkit vector search.
3. Passes those results back into the model.
4. Streams a grounded conversational answer to the UI.

This pattern helps answers stay aligned with your WordPress content instead of relying only on base model knowledge.

## Architecture

- Frontend chat UI: Next.js App Router client components.
- API endpoint: `src/app/api/chat/route.ts`.
- Retrieval tool: `src/app/utils/tools.js`.
- Smart Search request helper: `src/app/utils/context.ts`.
- LLM provider: Google Vertex AI (`@ai-sdk/google-vertex`).

## Environment Setup

1. Copy the example file:

```bash
cp .env.example .env.local
```

2. Fill in `.env.local` with real values:

- `GOOGLE_APPLICATION_CREDENTIALS`: Absolute path to your Google service account JSON key.
- `GOOGLE_VERTEX_PROJECT`: Google Cloud project ID.
- `GOOGLE_VERTEX_LOCATION`: Vertex region (for example `us-central1`).
- `SMART_SEARCH_URL`: WP Engine Smart Search GraphQL endpoint.
- `SMART_SEARCH_ACCESS_TOKEN`: Bearer token for the Smart Search endpoint.

3. Restart the app after any env var changes.

## Running Locally

Install dependencies:

```bash
npm install
```

Start dev server:

```bash
npm run dev
```

Open http://localhost:3000

## Build and Start

```bash
npm run build
npm run start
```

## Notes

- `.env.local` is ignored by git.
- `.env.example` is tracked for onboarding.
- If answers are blank, check server logs for tool-call steps and verify a follow-up text generation step is occurring.

