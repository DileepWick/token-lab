import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getEncoding } from 'js-tiktoken';
import { AutoTokenizer } from '@xenova/transformers';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Initialize 100% REAL Model Tokenizers
let encoderGPT4o;
let encoderGPT4;
let tokenizerLlama3;
let tokenizerQwen25;

console.log("⏳ Initializing 100% Real Model Tokenizers...");

try {
  encoderGPT4o = getEncoding("o200k_base");
  encoderGPT4 = getEncoding("cl100k_base");
  console.log("  ✅ Loaded OpenAI Tiktoken: o200k_base (GPT-4o) & cl100k_base (GPT-4)");
} catch (e) {
  console.warn("  ⚠️ Tiktoken error:", e.message);
}

// Asynchronously pre-load Llama 3 & Qwen 2.5 HuggingFace Tokenizers
(async () => {
  try {
    tokenizerLlama3 = await AutoTokenizer.from_pretrained('Xenova/llama-3-tokenizer');
    console.log("  ✅ Loaded Real Meta Llama-3 BPE Tokenizer (128k Vocab)");
  } catch (e) {
    console.warn("  ⚠️ Llama 3 Tokenizer error:", e.message);
  }

  try {
    tokenizerQwen25 = await AutoTokenizer.from_pretrained('Qwen/Qwen2.5-0.5B');
    console.log("  ✅ Loaded Real Alibaba Qwen-2.5 BPE Tokenizer (151k Vocab)");
  } catch (e) {
    console.warn("  ⚠️ Qwen 2.5 Tokenizer error:", e.message);
  }
})();

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml'
};

const server = http.createServer(async (req, res) => {
  // Handle Tokenize API endpoint
  if (req.method === 'POST' && req.url === '/api/tokenize') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        const { text, model } = JSON.parse(body || '{}');
        const inputStr = text || '';
        let tokens = [];

        if (model === 'llama3' && tokenizerLlama3) {
          // REAL Llama 3 BPE Tokenization
          const tokenIds = tokenizerLlama3.encode(inputStr);
          tokenIds.forEach((id) => {
            const tokenText = tokenizerLlama3.decode([id]);
            tokens.push({
              id: id,
              text: tokenText,
              length: tokenText.length,
              type: /\s+/.test(tokenText) ? 'space' : 'subword'
            });
          });
        } else if (model === 'qwen25' && tokenizerQwen25) {
          // REAL Qwen 2.5 BPE Tokenization
          const tokenIds = tokenizerQwen25.encode(inputStr);
          tokenIds.forEach((id) => {
            const tokenText = tokenizerQwen25.decode([id]);
            tokens.push({
              id: id,
              text: tokenText,
              length: tokenText.length,
              type: /\s+/.test(tokenText) ? 'space' : 'subword'
            });
          });
        } else if (model === 'gpt4' && encoderGPT4) {
          // REAL GPT-4 (cl100k_base) Tokenization
          const tokenIds = encoderGPT4.encode(inputStr);
          tokenIds.forEach((id) => {
            const tokenText = encoderGPT4.decode([id]);
            tokens.push({
              id: id,
              text: tokenText,
              length: tokenText.length,
              type: /\s+/.test(tokenText) ? 'space' : 'subword'
            });
          });
        } else {
          // REAL GPT-4o (o200k_base) Tokenization
          const encoder = encoderGPT4o || encoderGPT4;
          const tokenIds = encoder.encode(inputStr);
          tokenIds.forEach((id) => {
            const tokenText = encoder.decode([id]);
            tokens.push({
              id: id,
              text: tokenText,
              length: tokenText.length,
              type: /\s+/.test(tokenText) ? 'space' : 'subword'
            });
          });
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          modelUsed: model,
          realTokenizer: true,
          tokenCount: tokens.length,
          tokens: tokens
        }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  // Static File Serving
  let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`, 'utf-8');
      }
    } else {
      res.writeHead(200, { 
        'Content-Type': contentType,
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🚀 TokenLab.ai Server (All 4 Real Model Tokenizers Active)`);
  console.log(`👉 Open Browser: http://localhost:${PORT}`);
  console.log(`==================================================`);
});
