/**
 * This code loads documents from URLs crawled from the Langchain documentation website.
 * It uses the CheerioWebBaseLoader to fetch and parse HTML content from each URL, converting them into Document objects.
 * The function returns an array of raw documents, which can be further processed for text splitting or embedding.
 **/

import { Document } from "@langchain/core/documents";
import { crawlLangchainDocsUrls } from "./crawlDocuments";
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import cliProgress from "cli-progress";

// Initialize a progress bar to track document loading progress.
const progressBar = new cliProgress.SingleBar({});

/**
 * Loads documents from the crawled Langchain documentation URLs.
 * @returns {Promise<Document[]>} An array of Document objects representing the loaded documents.
 */
export async function loadDocuments(): Promise<Document[]> {
    // Retrieve the list of URLs to crawl from the crawlDocuments module.
    const langchainDocsUrls = await crawlLangchainDocsUrls();

    console.log(`Starting document download. ${langchainDocsUrls.length} total documents.`);

    // Start the progress bar with the total number of URLs.
    progressBar.start(langchainDocsUrls.length, 0);
    const rawDocuments: Document[] = [];

    // Iterate through each URL, load the document using CheerioWebBaseLoader, and collect the results.
    for (const url of langchainDocsUrls) {
        const loader = new CheerioWebBaseLoader(url);
        const docs = await loader.load();
        rawDocuments.push(...docs);
        progressBar.increment();
    }

    // Stop the progress bar and log the completion.
    progressBar.stop();
    console.log(`${rawDocuments.length} documents loaded.`);
    return rawDocuments;
}

// Load the documents and store them in rawDocuments.
const rawDocuments = await loadDocuments();

// Uncomment the following line to log a preview of the first 4 documents.
// console.log(rawDocuments.slice(0, 4));
