import dotenv from "dotenv";
import { ChatOpenAI } from "@langchain/openai";

dotenv.config();

// Using gpt-5-nano because it is the last free version of GPT-5.
const llm = new ChatOpenAI({
  modelName: "gpt-5-nano",
});

const response = await llm.invoke(
  "Describe the importance of learning generative AI for javascript developers in 50 words."
);

console.log(response.content);
