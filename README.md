# Generative AI & LangChain for JavaScript Developers

## Description

This repository contains all the practical code, exercises, and projects featured in the [Generative AI & LangChain for JavaScript Developers](https://www.udemy.com/course/genai-langchain-for-javascript-developers/) Udemy course. The course empowers JavaScript and Node.js professionals to create advanced generative AI applications, leveraging frameworks like LangChain.js and integrating industry-leading LLM providers.

---

## Technologies Used

- Node.js
- TypeScript
- LangChain.js
- LLM providers:
  - AWS Bedrock
  - GPT
  - Anthropic
- Vector databases:
  - Pinecone
- Other libraries for embeddings, RAG, crawlers, loaders, text splitters

---

## Prerequisites

- Intermediate/advanced JavaScript (and optionally, TypeScript)
- Node.js installed
- VS Code (recommended, but not required)
- Free or trial accounts for some AI/bot providers

---

## Installation

1. Clone the repository: git clone https://github.com/immaioli/langchain-js-genai-projects.git

2. Install dependencies: npm install

---

## Configuration

- Set up environment variables as needed (see example.env):
  - OPENAI_API_KEY (register for a free API key at <https://beta.openai.com/account/api-keys>)
  - AWS_ACCESS_KEY_ID (register for a free AWS account at <https://aws.amazon.com/>, and see <https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html> for more information)
  - AWS_ACCESS_KEY_SECRET (register for a free AWS account at <https://aws.amazon.com/>, and see <https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html> for more information)
  - ANTHROPIC_API_KEY (register for a free API key at <https://www.anthropic.ai/docs/getting-started>)
  - LANGCHAIN_TRACING_V2 (register for a free API key at <https://langchain.ai/docs/getting-started>)
  - LANGCHAIN_API_KEY (register for a free API key at <https://langchain.ai/docs/getting-started>)
  - PINECONE_API_KEY (register for a free API key at <https://www.pinecone.io/docs/getting-started>)

---

## How to Run

- Navigate to each module for specific README and setup instructions.
- Run scripts as per module documentation.

---

## Project Structure

```
src/                          # Active code modules
├── llmChain/                 # LLM chain examples
├── rag/                      # Retrieval-Augmented Generation examples
└── utils/                    # Utility functions

docs/                         # Documentation
└── langchain/                # LangChain guides
```

---

## Features

- Full source code for all course modules
- Hands-on exercises with solutions
- LangChain.js fundamentals and advanced features
- LLM integration and parameters
- Embeddings & vector databases
- Retrieval-Augmented Generation (RAG)
- Memory and chat history management
- LangSmith for experiment tracking/debugging

---

## Credits and References

- [Generative AI & LangChain for JavaScript Developers - Udemy Course](https://www.udemy.com/course/genai-langchain-for-javascript-developers/)
- LangChain.js Documentation
- Developer: Irineu Marcelo Maioli (immaioli)

To contribute, open an issue or pull request in the repository. Feel free to suggest improvements!
