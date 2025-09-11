"use client";
import React, { useState } from "react";
import { useSemanticSearch } from "../hooks/useSemanticSearch";

export function SearchPanel() {
  const [query, setQuery] = useState("");
  const { results, loading, error, search } = useSemanticSearch();

  const handleSearch = () => {
    if (query.trim().length > 0) {
      search(query);
    }
  };

  return (
    <div className="p-4 border rounded-md bg-white shadow">
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter search query..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && (
        <div className="text-red-600 mb-4">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {results.map((result, idx) => (
          <div
            key={idx}
            className="p-3 bg-gray-50 border rounded-md"
          >
            <div className="font-bold">
              {result.file}:{result.start_line}-{result.end_line}
            </div>
            <pre className="whitespace-pre-wrap mt-2 text-sm">
              {result.snippet}
            </pre>
            <div className="text-xs text-gray-500 mt-1">
              Score: {result.score.toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}