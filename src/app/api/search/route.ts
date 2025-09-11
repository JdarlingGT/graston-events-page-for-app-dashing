import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { embedText } from "@/lib/openaiEmbedder";

// Location of the JSON vector store
const VECTOR_STORE_PATH = path.resolve("vectorstore.json");

// Cosine similarity between two vectors
function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dot / (magA * magB);
}

export async function POST(req: NextRequest) {
  try {
    const { query, topK = 5 } = await req.json();

    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    if (!fs.existsSync(VECTOR_STORE_PATH)) {
      return NextResponse.json({ error: "Vector store not found. Run indexing first." }, { status: 500 });
    }

    const store = JSON.parse(fs.readFileSync(VECTOR_STORE_PATH, "utf-8"));
    const queryEmbedding = await embedText(query);

    // Rank chunks by similarity
    const scored = store.map((entry: any) => ({
      ...entry,
      score: cosineSimilarity(queryEmbedding, entry.embedding),
    }));

    scored.sort((a: any, b: any) => b.score - a.score);

    return NextResponse.json({
      query,
      results: scored.slice(0, topK).map((r: any) => ({
        file: r.file,
        text: r.text,
        score: r.score,
      })),
    });
  } catch (err) {
    console.error("Search failed:", err);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}