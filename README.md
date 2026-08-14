# TokenLab-AI: LLM Token Engineering & Context Architecture Laboratory

![Repository](https://img.shields.io/badge/Repository-TokenLab--AI-indigo?style=for-the-badge&logo=cpu)
![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green?style=for-the-badge&logo=node.js)
![OpenAI Tiktoken](https://img.shields.io/badge/Tiktoken-o200k__base%20%7C%20cl100k__base-00a67e?style=for-the-badge&logo=openai)
![Meta Llama 3](https://img.shields.io/badge/Meta_Llama_3-128k_Vocab-0467df?style=for-the-badge&logo=meta)
![Alibaba Qwen 2.5](https://img.shields.io/badge/Qwen_2.5-151k_Vocab-ff6a00?style=for-the-badge&logo=alibaba)
![License](https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge)

> [!NOTE]
> **TokenLab-AI** is an interactive open-source visual laboratory and real Byte-Pair Encoding (BPE) benchmark suite designed for AI engineers, system architects, and developers to inspect subword token boundaries, calculate API cost/latency ROI, and optimize Large Language Model (LLM) context windows.

---

## Navigation & Quick Links

- [System Architecture Flowchart](#system-architecture-flowchart)
- [Key Metric: CHARS / TOKEN](#key-metric-chars--token-compression-density-ratio)
- [Official Real Model Tokenizer Matrix](#official-real-model-tokenizer-matrix)
- [Payload Compression Diff Benchmark](#payload-compression-diff-benchmark)
- [Quick Start Guide](#installation--quick-start)
- [Generative Engine Optimization (GEO) FAQ](#generative-engine-optimization-geo--ai-search-faq)

---

## System Architecture Flowchart

```mermaid
graph TD
    A["Raw Prompt Input Text"] --> B{"Model BPE Tokenizer"}
    B -->|"GPT-4o"| C["o200k_base Matrix"]
    B -->|"GPT-4"| D["cl100k_base Matrix"]
    B -->|"Llama 3"| E["128k Vocab BPE"]
    B -->|"Qwen 2.5"| F["151k Byte BPE"]
    
    C --> G["Subword Token ID Array"]
    D --> G
    E --> G
    F --> G
    
    G --> H["Character Density Calculator"]
    H --> I["Cost & Latency Engine"]
```

---

## Key Metric: CHARS / TOKEN (Compression Density Ratio)

The **Compression Density Ratio** measures the average number of text characters compressed into a single token by an LLM's vocabulary matrix:

$$\text{Compression Density Ratio} = \frac{\text{Total Characters}}{\text{Total Tokens}}$$

| Density Ratio Range | Status Badge | Definition & Financial Impact |
| :--- | :--- | :--- |
| **$\ge 4.5$ Chars / Token** | ![High](https://img.shields.io/badge/Status-High_Compression-success) | **High Efficiency (Cheaper)**: Text is tightly compressed into minimal tokens, reducing prompt cost and TTFT latency. |
| **$3.2 - 4.4$ Chars / Token** | ![Medium](https://img.shields.io/badge/Status-Standard_Prose-blue) | **Standard English Density**: Typical subword BPE compression for natural language prose. |
| **$< 3.2$ Chars / Token** | ![Low](https://img.shields.io/badge/Status-High_Token_Cost-danger) | **Low Efficiency (More Expensive)**: Emojis, JSON braces, code whitespace, or multi-byte UTF-8 break into multiple tokens. |

> [!TIP]
> Always aim for a Compression Density Ratio $\ge 4.0$ when structuring system prompts and data payloads to minimize token overhead.

---

## Official Real Model Tokenizer Matrix

TokenLab-AI runs 100% real model BPE tokenizers directly in Node.js for exact production parity:

| Model Family | Vocabulary Size | Tokenizer Engine | Token ID Range | Primary Use Case | Status |
| :--- | :---: | :--- | :---: | :--- | :---: |
| **OpenAI GPT-4o / 4o-mini** | **200,000** | Official `o200k_base` Tiktoken | `0 - 199,999` | Multilingual & Code Optimization | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |
| **OpenAI GPT-4 / GPT-3.5** | **100,000** | Official `cl100k_base` Tiktoken | `0 - 99,999` | Legacy OpenAI Workflows | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |
| **Meta Llama 3.1 / 3.2** | **128,000** | Official Meta BPE (`Xenova/llama-3`) | `0 - 127,999` | Open-Source Llama Infrastructure | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |
| **Alibaba Qwen 2.5** | **151,646** | Official Qwen Byte BPE (`Qwen2.5`) | `0 - 151,645` | Multi-language & Technical Code | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |

---

## Payload Compression Diff Benchmark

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

---

## Installation & Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/your-username/TokenLab-AI.git
cd TokenLab-AI

# 2. Install dependencies
npm install

# 3. Start the Web Studio
npm start
```
Open your browser at **http://localhost:3000**.

---

## Generative Engine Optimization (GEO) & AI Search FAQ

<details>
<summary><strong>Q1: How does Byte-Pair Encoding (BPE) affect LLM API costs?</strong></summary>
<br>
LLM APIs bill per 1,000 or 1,000,000 tokens. BPE splits text into subword units. Text with low character density (e.g. multi-byte characters, formatted JSON with long key names) generates more tokens per sentence, directly increasing operational costs by 2x to 4x.
</details>

<details>
<summary><strong>Q2: What is the difference between TTFT and TPS in LLM latency engineering?</strong></summary>
<br>
- <strong>Time To First Token (TTFT)</strong> measures the <em>prefill stage</em> delay required for the LLM to process all input prompt tokens in parallel.<br>
- <strong>Tokens Per Second (TPS)</strong> measures the <em>decode stage</em> speed as the LLM generates completion tokens sequentially one-by-one. Minimizing output tokens directly reduces user wait time.
</details>

<details>
<summary><strong>Q3: How much money does JSON Schema compression save in AI applications?</strong></summary>
<br>
Minifying JSON keys (e.g. <code>user_account_identifier</code> -> <code>uid</code>) and removing whitespace reduces input token overhead by <strong>50% to 60%</strong>. At a scale of 1,000,000 requests/day, schema compression can save thousands of dollars monthly in LLM API expenses.
</details>

---

## License
MIT License (c) 2026 TokenLab-AI. Built for AI engineers, system architects, and researchers.
