/**
 * This code snippet initializes the Google Generative AI Embeddings model
 * and uses it to embed the query "What is vector embedding?" into a vector.
 * The result is an array of length 1 containing the embedded query.
 */

import dotenv from "dotenv";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai"; 

dotenv.config();

// Initialize the model. It will automatically look for a GOOGLE_API_KEY in the .env file.
// The model used is "text-embedding-004", which is a generic model for text embeddings.
const embeddingsLLM = new GoogleGenerativeAIEmbeddings({
    model: "text-embedding-004",
})

const embeddings = await embeddingsLLM.embedQuery("What is vector embedding?");

console.log(embeddings);

console.log("Array Length: ", embeddings.length);
