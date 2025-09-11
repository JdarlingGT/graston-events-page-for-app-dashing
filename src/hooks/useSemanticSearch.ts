import { useState } from "react";

type SearchResult = {
  file: string;
  lineRange?: string;
  snippet: string;
  score: number;
};

export function useSemanticSearch() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search(query: string, topK = 5) {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query, topK }),
      });

      if (!res.ok) {
        throw new Error(`Search failed: ${res.statusText}`);
      }

      const data = await res.json();

      setResults(
        (data.results || []).map((r: any) => ({
          file: r.file,
          lineRange: r.lineRange ?? "N/A",
          snippet: r.text ?? r.snippet ?? "",
          score: r.score,
        }))
      );
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }

  return { results, search, isLoading, error };
}