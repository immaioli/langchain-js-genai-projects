import { PromptTemplate } from "@langchain/core/prompts"
import { ChatOpenAI } from "@langchain/openai"
import { LLMChain } from "@langchain/classic/chains"
import dotenv from "dotenv"
import { StringOutputParser } from "@langchain/core/output_parsers"
import { RunnableSequence } from "@langchain/core/runnables"
import * as bedrock from "@langchain/aws"
import * as claude from "@langchain/anthropic"


dotenv.config()

await personalisedPitch("Generative AI", "Javascript Developer", 100);

async function personalisedPitch(course: string, role: string, wordLimit: number) {

    const promptTemplate = new PromptTemplate({
        template:
            "Describe the importance of learning {course} for a {role}. Limit the output to {wordLimit} words",
        inputVariables: ["course", "role", "wordLimit"],
    });

    const formattedPrompt = await promptTemplate.format({
        course,
        role,
        wordLimit
    });

    console.log("Formatted Prompt: ", formattedPrompt);

    // ------------------------------------------------------------------------------------------------------------
    // This code creates an instance of the ChatOpenAI LLM from the Langchain OpenAI package.
    // It uses the "gpt-5-nano" model, which is a small, fast, and cheap model from OpenAI.
    // const llm = new ChatOpenAI({
    //     model: "gpt-5-nano",
    //     temperature: 1.0,
    //     topP: 1,
    //     maxTokens: 150
    // });

    // ------------------------------------------------------------------------------------------------------------
    // This code creates an instance of the BedrockConverse LLM from the Langchain AWS package.
    // It uses the "meta.llama3-70b-instruct-v1:0" model, which is a Bedrock AI model that is responsible for generating code based on human instructions.
    // const llm = new bedrock.ChatBedrockConverse({
    //     model: "meta.llama3-70b-instruct-v1:0",
    //     maxTokens: 150,
    //     topP: 0.7,
    //     region: "us-east-1",
    //     credentials: {
    //         accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    //         secretAccessKey: process.env.AWS_ACCESS_KEY_SECRET!,
    //     }
    // })
    // ------------------------------------------------------------------------------------------------------------
    
    // This code creates an instance of the ChatAnthropic LLM from the Langchain Anthropic package.
    // It uses the "claude-sonnet-4-5-20250929" model, which is an Anthropic AI model that is responsible for generating code based on human instructions.
    const llm = new claude.ChatAnthropic({
        model: "claude-sonnet-4-5-20250929",
        maxTokens: 150,
        temperature: 0.7
    })
    // ------------------------------------------------------------------------------------------------------------

    const outputParser = new StringOutputParser();

    // ------------------------------------------------------------------------------------------------------------
    // Option 1 - Langchain Legacy Chain
    // This code creates a legacy LLMChain with the prompt template, LLM, and output parser.
    // It then invokes the chain with the course, role, and word limit as inputs, and logs the answer text.
    // const legacyChain = new LLMChain({
    //     prompt: promptTemplate,
    //     llm,
    //     outputParser,
    // });
    // const answer = await legacyChain.invoke({
    //     course,
    //     role,
    //     wordLimit
    // });
    // console.log("Opiton 01 - Answer: ", answer.text);
    // ------------------------------------------------------------------------------------------------------------
    // Option 2 - LCEL chain
    // This code creates a pipeline of runnables that first invokes the prompt template, then the LLM, and finally the output parser.
    // It then invokes the pipeline with the course, role, and word limit as inputs, and logs the answer text.

    // const lcelChain = promptTemplate.pipe(llm).pipe(outputParser);
    const lcelChain = RunnableSequence.from([
        promptTemplate,
        llm,
        outputParser
    ]);

    const lcelResponse = await lcelChain.invoke({
        course,
        role,
        wordLimit
    });
    console.log("Opiton 02 - Answer from LCEL chain: ", lcelResponse);
}