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
    // model: "gpt-5-nano" -> (Using gpt-5-nano because it is the last free version of GPT-5.)
    // topP: 1 -> (controls the "creativity" or randomness of the output. A higher topP will result in more diverse and creative outputs. Defaults to 1)
    // temperature: 1.0 -> (controls the "creativity" or randomness of the output. A higher temperature will result in more diverse and creative outputs. Defaults to 1.0)
    // maxTokens: 150 -> (controls the maximum number of tokens in the output. Defaults to 1000)
    // const llm = new ChatOpenAI({
    //     model: "gpt-5-nano",
    //     temperature: 1,
    //     topP: 1,
    //     maxTokens: 150
    // });
    // ------------------------------------------------------------------------------------------------------------

    // ------------------------------------------------------------------------------------------------------------
    // This code creates an instance of the BedrockConverse LLM from the Langchain AWS package.
    // It uses the "meta.llama3-70b-instruct-v1:0" model, which is a Bedrock AI model that is responsible for generating code based on human instructions.
    // The maxTokens parameter is set to 150, which means that the generated code will not exceed 150 tokens in length.
    // The topP parameter is set to 0.7, which controls the "creativity" or randomness of the generated code.
    // The region parameter is set to "us-east-1", which specifies the AWS region in which the Bedrock AI model is located.
    // The credentials parameter is used to authenticate the request to the Bedrock AI model.
    // It uses the AWS_ACCESS_KEY_ID and AWS_ACCESS_KEY_SECRET environment variables to authenticate the request.
    // const llm = new bedrock.ChatBedrockConverse({
    //     // model: "amazon.titan-text-lite-v1",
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
    // The maxTokens parameter is set to 150, which means that the generated code will not exceed 150 tokens in length.
    // The temperature parameter is set to 0.7, which controls the "creativity" or randomness of the generated code.
    // A higher temperature will result in more diverse and creative outputs, while a lower temperature will result in more conservative and predictable outputs.
    const llm = new claude.ChatAnthropic({
        model: "claude-sonnet-4-5-20250929",
        maxTokens: 150,
        temperature: 0.7
    })
    // ------------------------------------------------------------------------------------------------------------

    const outputParser = new StringOutputParser();

    // ------------------------------------------------------------------------------------------------------------
    // Option 1 - Langchain Legacy Chain
    // >>>> This code creates a legacy LLMChain with the prompt template, LLM, and output parser.
    // >>>> It then invokes the chain with the course, role, and word limit as inputs, and logs the answer text.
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
    // >>>> This code creates a pipeline of runnables that first invokes the prompt template, then the LLM, and finally the output parser.
    // >>>> It then invokes the pipeline with the course, role, and word limit as inputs, and logs the answer text.
    // const lcelChain = promptTemplate.pipe(llm).pipe(outputParser);
    // ------------------------------------------------------------------------------------------------------------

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