/**
 * This code handles the vectorization process for documents in a RAG system.
 * It loads and splits documents, initializes embeddings, and stores the vectorized chunks in Pinecone.
 * The process is batched for efficiency, with progress tracking to handle large document sets.
 **/

import dotenv from "dotenv";
import { loadDocuments } from "./loadDocuments";
import { splitDocuments } from "./splitDocuments";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";
import cliProgress from "cli-progress";

dotenv.config();

// Load the raw documents from the crawled URLs.
const rawDocuments = await loadDocuments();

// Split the documents into smaller chunks for better processing.
const chunkedDocuments = await splitDocuments(rawDocuments);

// Initialize the embeddings model for generating vector representations.
const embeddingsLLM = new GoogleGenerativeAIEmbeddings({
    model: "text-embedding-004",
});

// Create a Pinecone client instance.
const pinecone = new Pinecone();

// Access the Pinecone index for storing Langchain JS documentation vectors.
const pineconeIndex = pinecone.index("langchain-js-docs");

console.log("Starting Vectorization...");
const progressBar = new cliProgress.SingleBar({});
progressBar.start(chunkedDocuments.length, 0);

// Process documents in batches of 100 to optimize performance and memory usage.
for (let i = 0; i < chunkedDocuments.length; i = i + 100) {
  const batch = chunkedDocuments.slice(i, i + 100);
  await PineconeStore.fromDocuments(batch, embeddingsLLM, {
    pineconeIndex,
  });

  progressBar.increment(batch.length);
}

progressBar.stop();
console.log("Chunked documents stored in Pinecone.");


