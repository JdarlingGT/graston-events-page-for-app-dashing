import fs from "fs";
import path from "path";
import { embedText } from "../src/lib/openaiEmbedder";

const VECTOR_STORE_PATH = path.resolve("vectorstore.json");

// Recursively collect all files under src/
function getAllFiles(dir: string, extFilter: string[] = [".ts", ".tsx"]) {
  let results: string[] = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllFiles(filePath, extFilter));
    } else if (extFilter.includes(path.extname(file))) {
      results.push(filePath);
    }
  });
  return results;
}

async function indexCodebase() {
  const files = getAllFiles(path.resolve("src"));
  console.log(`📂 Found ${files.length} source files to index.`);

  const store: any[] = [];

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    if (!content.trim()) continue;

    // Simple chunking strategy: split by 1000 characters
    const chunks = content.match(/[\s\S]{1,1000}/g) || [];

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      try {
        const embedding = await embedText(chunk);
        store.push({
          file,
          chunkIndex: i,
          text: chunk,
          embedding,
        });
        console.log(`✅ Embedded ${file} [chunk ${i + 1}/${chunks.length}]`);
      } catch (err) {
        console.error(`❌ Failed to embed ${file} [chunk ${i + 1}]`, err);
      }
    }
  }

  fs.writeFileSync(VECTOR_STORE_PATH, JSON.stringify(store, null, 2));
  console.log(`\n📦 Vector store saved to ${VECTOR_STORE_PATH} with ${store.length} entries.`);
}

indexCodebase().catch((err) => {
  console.error("Indexing failed:", err);
  process.exit(1);
});