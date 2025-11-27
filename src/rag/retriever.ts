/**
 * This code creates a retriever for vector-based document search using Pinecone and Google Generative AI Embeddings.
 * It initializes the embeddings model, connects to a Pinecone index, and sets up a retriever for querying relevant documents.
 * The retriever can be used to fetch context based on user queries in a RAG system.
 **/

import { VectorStoreRetriever } from "@langchain/core/vectorstores";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";
import dotenv from "dotenv";

dotenv.config();

/**
 * Creates a retriever instance for document retrieval using Pinecone and embeddings.
 * @returns {Promise<VectorStoreRetriever>} A retriever that can query the vector store.
 */
export async function createRetriever(): Promise<VectorStoreRetriever> {
    // Initialize the embeddings model for generating vector representations.
    const embeddingsLLM = new GoogleGenerativeAIEmbeddings({
        model: "text-embedding-004",
    });

    // Create a Pinecone client instance.
    const pinecone = new Pinecone();

    // Access the specific Pinecone index for Langchain JS documentation.
    const pineconeIndex = pinecone.index("langchain-js-docs");

    // Create a vector store from the existing Pinecone index using the embeddings model.
    const vectorstores = await PineconeStore.fromExistingIndex(embeddingsLLM, {
        pineconeIndex,
    });

    // Return the vector store as a retriever for querying.
    return vectorstores.asRetriever();
}

// Test code - Uncomment to test the retriever functionality.
// const retriever = await createRetriever();
// const context = await retriever.invoke("What is langchain?");
// console.log(context);
