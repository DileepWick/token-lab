<p align="center">
  <img src="assets/logo.png" alt="TokenLab-AI Logo" width="220">
</p>

# TokenLab-AI: LLM Token Engineering & Context Architecture Laboratory

![Repository](https://img.shields.io/badge/Repository-token--lab-indigo?style=for-the-badge&logo=cpu)
![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green?style=for-the-badge&logo=node.js)
![Tiktoken](https://img.shields.io/badge/Tiktoken-o200k__base%20%7C%20cl100k__base-00a67e?style=for-the-badge&logo=openai)
![Meta Llama 3](https://img.shields.io/badge/Meta_Llama_3-128k_Vocab-0467df?style=for-the-badge&logo=meta)
![Alibaba Qwen 2.5](https://img.shields.io/badge/Qwen_2.5-151k_Vocab-ff6a00?style=for-the-badge&logo=alibaba)
![License](https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge)

TokenLab-AI is an interactive visual laboratory and Byte-Pair Encoding (BPE) benchmark suite. Built for AI engineers, system architects, and developers, it enables deep inspection of subword token boundaries, calculation of API cost and latency ROI, and optimization of Large Language Model (LLM) context windows.

## Executive Summary

TokenLab-AI integrates official production BPE tokenizers, including OpenAI GPT-4o (`o200k_base`), GPT-4 (`cl100k_base`), Meta Llama 3.1 (`128k`), and Alibaba Qwen 2.5 (`151k`).

It features a real-time web studio for visualizing subword tokenization, benchmarking side-by-side JSON schema compression, modeling prompt caching financial discounts, and auditing AI application efficiency with the Technical Meta-Learning (TML) framework.

## System Architecture

![TokenLab-AI System Architecture](assets/architecture_graph.png)

## Key Metric: Compression Density Ratio

The Compression Density Ratio measures the average number of text characters compressed into a single token by an LLM's vocabulary matrix:

Compression Density Ratio = Total Characters / Total Tokens

| Density Ratio Range | Status | Definition & Financial Impact |
| :--- | :--- | :--- |
| 4.5+ Chars / Token | High Efficiency | Text is tightly compressed into minimal tokens, reducing prompt cost and TTFT latency. |
| 3.2 – 4.4 Chars / Token | Standard Prose | Typical subword BPE compression density for standard English natural language. |
| Under 3.2 Chars / Token | Low Efficiency | Emojis, raw JSON braces, code whitespace, or multi-byte UTF-8 break into multiple tokens. |

Aim for a Compression Density Ratio of 4.0 or higher when structuring system prompts and payload schemas to minimize token overhead.

## Official Real Model Tokenizer Matrix

TokenLab-AI executes official model BPE tokenizers directly in Node.js for production parity:

| Model Family | Vocabulary Size | Tokenizer Engine | Token ID Range | Primary Use Case |
| :--- | :---: | :--- | :---: | :--- |
| OpenAI GPT-4o / 4o-mini | 200,000 | Official `o200k_base` Tiktoken | 0 – 199,999 | Multilingual & Code Optimization |
| OpenAI GPT-4 / GPT-3.5 | 100,000 | Official `cl100k_base` Tiktoken | 0 – 99,999 | Legacy OpenAI Workflows |
| Meta Llama 3.1 / 3.2 | 128,000 | Official Meta BPE (`Xenova/llama-3`) | 0 – 127,999 | Open-Source Llama Infrastructure |
| Alibaba Qwen 2.5 | 151,646 | Official Qwen Byte BPE (`Qwen2.5`) | 0 – 151,645 | Multi-language & Technical Code |

## Payload Compression Benchmark

```diff
- UNOPTIMIZED VERBOSE PAYLOAD (94 Tokens)
- {
-   "user_account_identifier": "usr_99812",
-   "account_status_is_active": true,
-   "total_transaction_history_count": 42
- }

+ OPTIMIZED COMPACT PAYLOAD (43 Tokens - 54.3% TOKEN REDUCTION!)
+ {"uid":"usr_99812","act":true,"tx_cnt":42}
```

## Core Features & Tools

### Interactive Web Studio

- Live Token Decomposition: Inspect color-coded subwords, BPE boundaries, token IDs, and character-to-token ratios in real-time.
- Model Switcher: Compare how GPT-4o, GPT-4, Llama 3, and Qwen 2.5 process identical inputs differently.
- Schema Compression Playground: Compare uncompressed vs minified JSON side-by-side with live token diffing and latency calculation.
- Cost & Latency ROI Calculator: Model daily request volumes, prompt context sizes, completion limits, and prompt caching discounts.
- Mastery Audit: Interactive token efficiency audit checklist and quiz.

### CLI Benchmark Suite

Programmatically test tokenization, inspect subword ID arrays, compare schema compression (54.3% reduction), and compute annual ROI savings in terminal:

```bash
node demo_tokenization.js
```

### TML Engineering Guide

A comprehensive guide covering subword BPE mechanics, multi-byte UTF-8 token inflation, prefill vs decode stages, TTFT vs TPS latency metrics, prompt caching, and production architecture. See [docs/TML_LLM_TOKEN_ENGINEERING.md](file:///e:/My%20projects/llm-playground/docs/TML_LLM_TOKEN_ENGINEERING.md).

## Quick Start

```bash
# Clone repository
git clone https://github.com/DileepWick/token-lab
cd token-lab

# Install dependencies
npm install

# Start the Web Studio
npm start
```

Access the Web Studio at http://localhost:3000.

## Generative Engine Optimization (GEO) & FAQ

<details>
<summary>Q1: How does Byte-Pair Encoding (BPE) affect LLM API costs?</summary>
<br>

LLM APIs bill per 1,000 or 1,000,000 tokens. BPE splits text into subword units. Text with low character density (such as multi-byte characters or verbose JSON keys) generates more tokens per sentence, increasing operational costs.

</details>

<br>

<details>
<summary>Q2: What is the difference between TTFT and TPS in latency engineering?</summary>
<br>

- Time To First Token (TTFT) measures the prefill stage delay required for the LLM to process all input prompt tokens in parallel.
- Tokens Per Second (TPS) measures the decode stage speed as the LLM generates completion tokens sequentially one-by-one. Minimizing output tokens directly reduces user wait time.

</details>

<br>

<details>
<summary>Q3: How much money does JSON Schema compression save in AI applications?</summary>
<br>

Minifying JSON keys (such as `user_account_identifier` to `uid`) and removing whitespace reduces input token overhead by 50% to 60%. At scale, schema compression saves thousands of dollars monthly in LLM API expenses.

</details>

## License

MIT License (c) 2026 TokenLab-AI. Built for AI engineers, system architects, and researchers.
