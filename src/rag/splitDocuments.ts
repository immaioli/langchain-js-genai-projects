/**
 * This code splits documents into smaller chunks using a recursive character text splitter.
 * It processes an array of Document objects, dividing them into manageable pieces while preserving text integrity.
 * The splitter is configured for HTML content with specified chunk size and overlap for optimal processing.
 **/

import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { loadDocuments } from "./loadDocuments";

/**
 * Splits an array of documents into smaller chunks using a text splitter.
 * @param {Document[]} rawDocuments - The array of documents to split.
 * @returns {Promise<Document[]>} An array of document chunks.
 */
export async function splitDocuments(
    rawDocuments: Document[]
): Promise<Document[]> {
    console.log("Splitting Documents...");

    // Initialize the text splitter for HTML language with specified chunk size and overlap.
    const splitter = RecursiveCharacterTextSplitter.fromLanguage("html", {
        chunkSize: 500,
        chunkOverlap: 100,
    });

    // Split the documents into chunks.
    const documentChunks = await splitter.splitDocuments(rawDocuments);

    console.log(`${rawDocuments.length} documents split into ${documentChunks.length} chunks.`);

    return documentChunks;
}

// Uncomment the following lines to test the function.
// const rawDocuments = await loadDocuments();
// await splitDocuments(rawDocuments);
