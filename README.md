# 🚀 TokenLab-AI

![TokenLab AI](https://img.shields.io/badge/Project-TokenLab--AI-indigo?style=for-the-badge&logo=cpu)
![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green?style=for-the-badge&logo=node.js)
![OpenAI Tiktoken](https://img.shields.io/badge/Tiktoken-o200k__base%20%7C%20cl100k__base-00a67e?style=for-the-badge&logo=openai)
![Meta Llama 3](https://img.shields.io/badge/Meta_Llama_3-128k_Vocab-0467df?style=for-the-badge&logo=meta)
![Alibaba Qwen 2.5](https://img.shields.io/badge/Qwen_2.5-151k_Vocab-ff6a00?style=for-the-badge&logo=alibaba)
![License](https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge)

> **Interactive LLM Token Engineering, Real BPE Benchmark & Context Architecture Studio.**  
> Powered by **100% Real Model Tokenizers** and built using the **Technical Meta-Learning (TML)** framework (*Understand → Build → Reason → Architect*).

---

## 🌟 Overview

**TokenLab-AI** is a full-featured laboratory for understanding, analyzing, and optimizing **LLM Tokens**, Byte-Pair Encoding (BPE), schema compression, and operational API costs/latencies.

Whether you're building AI agents, designing RAG pipelines, or architecting enterprise LLM integrations, **TokenLab-AI** provides **live visual tools**, **official model BPE matrices**, and **CLI benchmarks** to achieve maximum token efficiency.

---

## 💡 Key Metric Explained: `CHARS / TOKEN` (Compression Density)

The **Character Density Ratio** ($\text{Chars} / \text{Token}$) measures how efficiently text is packed into tokens by a model's Byte-Pair Encoding (BPE) vocabulary matrix:

$$\text{Compression Density Ratio} = \frac{\text{Total Characters}}{\text{Total Tokens}}$$

| Density Ratio Range | Status Badge | Meaning & Impact |
| :--- | :--- | :--- |
| **$\ge 4.5$ Chars / Token** | ![High](https://img.shields.io/badge/Status-High_Compression-success) | **High Efficiency (Cheaper)**: Subwords are tightly packed into fewer tokens, cutting prompt costs. |
| **$3.2 - 4.4$ Chars / Token** | ![Medium](https://img.shields.io/badge/Status-Standard_Prose-blue) | **Standard English Density**: Average subword compression for prose text. |
| **$< 3.2$ Chars / Token** | ![Low](https://img.shields.io/badge/Status-High_Token_Cost-danger) | **Low Efficiency (More Expensive)**: Emojis, raw JSON brackets, or multi-byte UTF-8 break into many byte tokens! |

---

## 🛠️ Real Tokenizer Matrix

Unlike basic tools that use generic character approximations, **TokenLab-AI** executes 100% real model tokenizers directly in Node.js:

| Model Engine | Vocabulary Size | Tokenizer Engine | Token ID Range | BPE Status |
| :--- | :---: | :--- | :---: | :---: |
| **OpenAI GPT-4o / 4o-mini** | **200,000** | Official `o200k_base` Tiktoken | `0 - 199,999` | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |
| **OpenAI GPT-4 / GPT-3.5** | **100,000** | Official `cl100k_base` Tiktoken | `0 - 99,999` | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |
| **Meta Llama 3.1 / 3.2** | **128,000** | Official Meta BPE (`Xenova/llama-3`) | `0 - 127,999` | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |
| **Alibaba Qwen 2.5** | **151,646** | Official Qwen Byte-Level BPE (`Qwen2.5`) | `0 - 151,645` | ![Active](https://img.shields.io/badge/Status-100%25_Real-success) |

---

## 🖥️ Features & Tools Included

### 1. 🌐 TokenLab.ai Web Studio ([http://localhost:3000](http://localhost:3000))
- **Visual Token Inspector**: Live subword decomposition with color-coded token pills, density badges, character ratios, and exact production token IDs.
- **Real Model Switcher**: Instantly compare how `GPT-4o`, `GPT-4`, `Llama 3`, and `Qwen 2.5` split identical prompts and emojis differently.
- **Schema Compression Playground**: Compare uncompressed vs minified JSON payloads side-by-side with live token count diffing, latency savings (~ms), and financial savings.
- **Cost & Latency ROI Calculator**: Model daily request volumes (up to 5M reqs/day), prompt context sizes, completion limits, and Prompt Caching discounts.
- **Mastery Checklist & Knowledge Check**: Interactive 5-point audit checklist and quiz.

### 2. ⚡ Command-Line Benchmark (`demo_tokenization.js`)
A Node.js benchmark script running HuggingFace `@xenova/transformers` BPE matrices to inspect subword IDs, test schema compression savings (54.3% reduction!), and compute annual ROI savings.

### 3. 📚 Technical Meta-Learning (TML) Master Guide (`docs/TML_LLM_TOKEN_ENGINEERING.md`)
A comprehensive guide covering subword BPE mechanics, multi-byte UTF-8 token inflation, prefill vs decode stages, TTFT vs TPS latency metrics, prompt caching, and production architectural patterns.

---

## 🚀 Quick Start

### Installation
```bash
git clone https://github.com/your-username/TokenLab-AI.git
cd TokenLab-AI
npm install
```

### Launch Web Studio (Port 3000)
```bash
npm start
```
Open your browser: **[http://localhost:3000](http://localhost:3000)**

### Run CLI Tokenization Benchmark
```bash
node demo_tokenization.js
```

---

## 📁 Repository Structure

```
TokenLab-AI/
├── agent-skill/
│   └── tml-learning-skill.md     # Technical Meta-Learning (TML) framework
├── docs/
│   └── TML_LLM_TOKEN_ENGINEERING.md # Master guide for AI engineers with BPE benchmarks
├── public/
│   ├── index.html                # Web app interface with dynamic density tags
│   ├── style.css                 # Dark-mode glassmorphism styling
│   └── app.js                    # Client-side UI & real tiktoken API calls
├── demo_tokenization.js          # CLI Token benchmark script
├── server.js                     # High-performance server with 4 Real Model Tokenizers
├── package.json                  # Dependencies & scripts
└── README.md                     # Project documentation
```

---

## 📄 License
MIT License. Built for AI engineers, architects, and learners.
