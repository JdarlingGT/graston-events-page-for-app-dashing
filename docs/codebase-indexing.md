# Codebase Indexing & Semantic Search

This guide explains how to set up and use the semantic search functionality for the project.

---

## 1. Environment Setup

Make sure you have an OpenAI API key available in your local environment:

```bash
# .env.local
OPENAI_API_KEY=sk-xxxx...
```

---

## 2. Index the Codebase

We built an indexing script that processes your project files, generates embeddings, and stores them in a local JSON-based vector store.

Run the following command:

```bash
npx tsx scripts/indexCodebase.ts
```

This will:

- Traverse the `src/` folder
- Split files into ~1000 character chunks
- Generate embeddings using OpenAI
- Save them to `vectorstore.json`

---

## 3. Semantic Search API

A Next.js API route has been created at:

```
POST /api/search
```

### Example Request

```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "event dashboard layout", "topK": 3}'
```

### Example Response

```json
{
  "query": "event dashboard layout",
  "results": [
    {
      "file": "src/app/layout.tsx",
      "text": "import React ...",
      "score": 0.88
    }
  ]
}
```

---

## 4. Development Notes

- The current setup uses a **local JSON vector store** (`vectorstore.json`).
- For production scale, we recommend integrating with a proper vector database like **Qdrant** or **Supabase pgvector**.
- The JSON vector store will grow with code size, so indexing can take longer on large repos.

---

## 5. Next Steps

- ✅ Index codebase with OpenAI embeddings  
- ✅ Enable local semantic search API  
- 🔲 Integrate Qdrant or Supabase for scalable vector storage  
- 🔲 Add embedding update automation (on file changes)