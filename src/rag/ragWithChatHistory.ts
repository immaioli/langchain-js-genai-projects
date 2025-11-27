/**
 * This code implements a Retrieval-Augmented Generation (RAG) system with chat history support using LangChain.
 * It maintains a conversation history, contextualizes user questions based on previous interactions, and generates answers using retrieved documents.
 * The system uses a question contextualization chain to reformulate questions and a generation chain for producing responses.
 **/

import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { createRetriever } from "./retriever";
import { RunnableSequence } from "@langchain/core/runnables";
import { formatDocumentsAsString } from "@langchain/classic/util/document";
import { ChatHandler, chat } from "../utils/chat";
import { BaseMessage, AIMessage, HumanMessage } from "@langchain/core/messages";

// Define the main prompt template for question-answering, including placeholders for context and chat history.
const prompt = ChatPromptTemplate.fromMessages([
    [
        "human",
        `You are an assistant for question-answering tasks. 
        Use the following pieces of retrieved context to answer the question. 
        If you don't know the answer, just say that you don't know. 
        Use three sentences maximum and keep the answer concise.
        Context: {context} 
  `,
    ],
    new MessagesPlaceholder("chat_history"),
    ["human", "{question}"],
]);

// Initialize the OpenAI chat model.
const llm = new ChatOpenAI({
    model: "gpt-5-nano",
});

// Create an output parser for string responses.
const outputParser = new StringOutputParser();

// Create a retriever for fetching relevant documents.
const retriever = await createRetriever();

// Define the retrieval chain to get and format documents based on the question.
const retrievalChain = RunnableSequence.from([
    (input) => input.question,
    retriever,
    formatDocumentsAsString,
]);

// Define the generation chain that combines question, context, and chat history to generate answers.
const generationChain = RunnableSequence.from([
    {
        question: (input) => input.question,
        context: retrievalChain,
        chat_history: (input) => input.chat_history
    },
    prompt,
    llm,
    outputParser,
]);

// Define the system prompt for question contextualization based on chat history.
const qcSystemPrompt = `Given a chat history and the latest user question
which might reference context in the chat history, formulate a standalone question
which can be understood without the chat history. Do NOT answer the question,
just reformulate it if needed and otherwise return it as is.`;

// Create the prompt for the question contextualization chain.
const qcPrompt = ChatPromptTemplate.fromMessages([
    ["system", qcSystemPrompt],
    new MessagesPlaceholder("chat_history"),
    ["human", "{question}"],
]);

// Define the question contextualization chain using the prompt and LLM.
const qcChain = RunnableSequence.from([
    qcPrompt,
    llm,
    outputParser,
]);

// Initialize an array to store the chat history as a sequence of messages.
const chatHistory: BaseMessage[] = [];

// Define the chat handler to process user questions, contextualize them if needed, and stream answers.
const chatHandler: ChatHandler = async (question: string) => {
    let contextualizedQuestion = null;

    // If there is chat history, use the QC chain to reformulate the question.
    if (chatHistory.length > 0) {
        contextualizedQuestion = await qcChain.invoke({
            question,
            chat_history: chatHistory,
        });
        console.log(`Contextualized Question: ${contextualizedQuestion}`);
    }

    // Return the streaming answer and a callback to update chat history after the answer is generated.
    return {
        answer: generationChain.stream({
            question: contextualizedQuestion || question,
            chat_history: chatHistory,
        }),
        answerCallBack: async (answerText: string) => {
            // Add the user's question and AI's answer to the chat history.
            chatHistory.push(new HumanMessage(contextualizedQuestion || question));
            chatHistory.push(new AIMessage(answerText));
        },
    };
};

// Start the chat interface with the defined handler.
chat(chatHandler);
