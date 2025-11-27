/**
 * This code implements a Retrieval-Augmented Generation (RAG) system using LangChain Expression Language (LCEL).
 * It sets up a chat interface where user questions are answered based on retrieved context from a vector store.
 * The system uses a retriever to fetch relevant documents, formats them, and generates responses using an OpenAI language model.
 **/

import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { createRetriever } from "./retriever";
import { RunnableSequence } from "@langchain/core/runnables";
import { formatDocumentsAsString } from "@langchain/classic/util/document";
import { ChatHandler, chat } from "../utils/chat";

// Define the prompt template for the question-answering task.
// This template instructs the AI to use retrieved context to answer questions concisely.
const prompt = ChatPromptTemplate.fromMessages([
    ["human", `You are an assistant for question-answering tasks. Use the following pieces of retrieved context to answer the question. If you don't know the answer, just say that you don't know. Use three sentences maximum and keep the answer concise.
        Question: {question}
        Context: {context}
        Answer:`]
]);

// Initialize the OpenAI chat model with the specified model version.
const llm = new ChatOpenAI({
    model: "gpt-5-nano",
});

// Create an output parser to handle string responses from the language model.
const outputParser = new StringOutputParser();

// Create a retriever instance for fetching relevant documents from the vector store.
const retriever = await createRetriever();

// Define the retrieval chain: takes a question, retrieves documents, and formats them as a string.
const retrievalChain = RunnableSequence.from([
    (input) => input.question,
    retriever,
    formatDocumentsAsString,
]);

// Define the generation chain: combines the question and retrieved context, applies the prompt,
// sends to the LLM, and parses the output.
const generationChain = RunnableSequence.from([
    {
        question: (input) => input.question,
        context: retrievalChain,
    },
    prompt,
    llm,
    outputParser,
]);

// Define the chat handler function to process user questions.
// It streams the answer from the generation chain based on the input question.
const chatHandler: ChatHandler = async (question: string) => {
    return {
        answer: generationChain.stream({
            question,
        })
    };
};

// Start the chat interface using the defined handler.
chat(chatHandler);
