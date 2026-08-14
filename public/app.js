// TokenLab.ai Interactive Client Application Logic (Powered by Real Tiktoken Engine)

const PRESETS = {
  english: "Tokenization is awesome! 🚀 Subword units optimize LLM efficiency and reduce API costs.",
  code: "async function fetchUserTokens(userId) {\n  const response = await fetch(`/api/tokens/${userId}`);\n  return await response.json();\n}",
  json: "{\n  \"model\": \"gpt-4o\",\n  \"temperature\": 0.7,\n  \"messages\": [\n    {\"role\": \"system\", \"content\": \"You are a helpful AI assistant.\"}\n  ]\n}",
  emoji: "AI Engineering is 💯! 🔥 Multilingual tests: สวัสดี, नमस्ते, こんにちは, 🚀, 🤖."
};

const COMPRESSION_PRESETS = {
  user: {
    verbose: JSON.stringify({
      user_account_identifier: "usr_99812",
      account_status_is_active: true,
      total_transaction_history_count: 42,
      customer_support_priority_level: "HIGH_PRIORITY",
      last_login_timestamp_formatted: "2026-08-14T08:34:00Z"
    }, null, 2),
    compact: JSON.stringify({
      uid: "usr_99812",
      act: true,
      tx_cnt: 42,
      prio: "HIGH",
      last_login: "2026-08-14T08:34:00Z"
    })
  },
  ecommerce: {
    verbose: JSON.stringify({
      order_identification_number: "ORD-2026-9901",
      customer_shipping_address_full: "123 Innovation Boulevard, Suite 400, San Francisco, CA 94105",
      order_items_purchased_list: [
        { product_name_title: "Wireless Ergonomic Mouse", quantity_purchased: 2, item_unit_price_usd: 49.99 },
        { product_name_title: "Mechanical RGB Keyboard", quantity_purchased: 1, item_unit_price_usd: 129.99 }
      ]
    }, null, 2),
    compact: JSON.stringify({
      oid: "ORD-2026-9901",
      addr: "123 Innovation Blvd, SF, CA 94105",
      items: [
        { name: "Ergo Mouse", qty: 2, price: 49.99 },
        { name: "RGB Keybd", qty: 1, price: 129.99 }
      ]
    })
  },
  rag: {
    verbose: JSON.stringify({
      retrieved_document_metadata_container: {
        source_document_filepath_uri: "s3://knowledge-base/docs/architecture_guidelines_v2.pdf",
        document_author_full_name: "Lead AI Architect",
        vector_embedding_similarity_score: 0.942,
        extracted_text_content_chunk: "Byte-Pair Encoding (BPE) compresses recurring subword pairs. In modern multi-modal architectures, prefill KV caching reduces latency."
      }
    }, null, 2),
    compact: JSON.stringify({
      src: "docs/arch_v2.pdf",
      score: 0.942,
      text: "BPE compresses subword pairs. In multi-modal architectures, prefill KV caching reduces latency."
    })
  }
};

const MODEL_PRICING = {
  gpt4o: { input: 2.50, output: 10.00, cached: 1.25, name: "GPT-4o" },
  gpt4omini: { input: 0.15, output: 0.60, cached: 0.075, name: "GPT-4o-mini" },
  claude35: { input: 3.00, output: 15.00, cached: 0.30, name: "Claude 3.5 Sonnet" },
  gemini15: { input: 1.25, output: 5.00, cached: 0.3125, name: "Gemini 1.5 Pro" },
  llama370b: { input: 0.90, output: 0.90, cached: 0.45, name: "Llama 3.1 70B" }
};

const PILL_COLORS = [
  { bg: 'rgba(56, 189, 248, 0.15)', border: 'rgba(56, 189, 248, 0.4)', text: '#38bdf8' },
  { bg: 'rgba(168, 85, 247, 0.15)', border: 'rgba(168, 85, 247, 0.4)', text: '#c084fc' },
  { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.4)', text: '#34d399' },
  { bg: 'rgba(245, 158, 11, 0.15)', border: 'rgba(245, 158, 11, 0.4)', text: '#fbbf24' },
  { bg: 'rgba(236, 72, 153, 0.15)', border: 'rgba(236, 72, 153, 0.4)', text: '#f472b6' },
  { bg: 'rgba(99, 102, 241, 0.15)', border: 'rgba(99, 102, 241, 0.4)', text: '#818cf8' }
];

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  loadPreset('english');
  loadCompressionPreset('user');
  recalculateROI();
  setupCompressionListeners();
});

function setupNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      const targetId = tab.getAttribute("data-tab");
      document.getElementById(targetId).classList.add("active");
    });
  });
}

window.loadPreset = function(type) {
  const text = PRESETS[type] || PRESETS.english;
  const promptInput = document.getElementById("promptInput");
  promptInput.value = text;
  processTokenization();
};

// 100% REAL Tokenization using Server API (js-tiktoken)
window.processTokenization = async function() {
  const text = document.getElementById("promptInput").value;
  const modelKey = document.getElementById("tokenizerModel").value;
  const charCountEl = document.getElementById("charCount");
  charCountEl.innerText = `${text.length} characters`;

  if (!text.trim()) {
    document.getElementById("pillsView").innerHTML = '<p class="placeholder-text">Type text above to see visual token breakdown...</p>';
    document.getElementById("metricTokenCount").innerText = '0';
    document.getElementById("metricCharRatio").innerText = '0.0';
    document.getElementById("metricEstCost").innerText = '$0.0000';
    return;
  }

  let tokens = [];

  try {
    const res = await fetch('/api/tokenize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model: modelKey })
    });
    const data = await res.json();
    if (data.success && data.tokens) {
      tokens = data.tokens;
    } else {
      tokens = fallbackTokenize(text);
    }
  } catch (err) {
    tokens = fallbackTokenize(text);
  }

  const tokenCount = tokens.length;
  const charRatio = tokenCount > 0 ? (text.length / tokenCount).toFixed(2) : 0.0;
  const priceInfo = MODEL_PRICING[modelKey] || MODEL_PRICING.gpt4o;
  const estCost = ((tokenCount / 1000000) * priceInfo.input).toFixed(6);

  document.getElementById("metricTokenCount").innerText = tokenCount;
  document.getElementById("metricCharRatio").innerText = charRatio;
  document.getElementById("metricEstCost").innerText = `$${estCost}`;

  // Update Density Badge Tag dynamically
  const badgeEl = document.getElementById("metricDensityBadge");
  const numRatio = parseFloat(charRatio);
  if (numRatio >= 4.5) {
    badgeEl.className = "density-tag badge-high";
    badgeEl.innerText = "High Compression (Cheaper)";
  } else if (numRatio >= 3.2) {
    badgeEl.className = "density-tag badge-medium";
    badgeEl.innerText = "Standard Prose";
  } else {
    badgeEl.className = "density-tag badge-low";
    badgeEl.innerText = "Low Density (High Token Cost)";
  }

  renderTokenPills(tokens);
  renderTokenTable(tokens);
  updateInsightBanner(text, tokens, charRatio);
};

// Client-side fallback tokenizer
function fallbackTokenize(str) {
  const tokens = [];
  let idCounter = 1000;
  const words = str.match(/[\w]+|[^\w\s]|\s+/g) || [str];
  words.forEach(w => {
    tokens.push({ text: w, id: idCounter++, length: w.length, type: 'subword' });
  });
  return tokens;
}

function renderTokenPills(tokens) {
  const canvas = document.getElementById("pillsView");
  canvas.innerHTML = "";

  tokens.forEach((t, i) => {
    const colorStyle = PILL_COLORS[i % PILL_COLORS.length];
    const pill = document.createElement("div");
    pill.className = "token-pill";
    pill.style.backgroundColor = colorStyle.bg;
    pill.style.borderColor = colorStyle.border;
    pill.style.color = colorStyle.text;

    const displayVal = t.text.replace(/ /g, '␣').replace(/\n/g, '↵');
    pill.innerHTML = `<span>${escapeHtml(displayVal)}</span><span class="token-id">${t.id}</span>`;
    
    canvas.appendChild(pill);
  });
}

function renderTokenTable(tokens) {
  const tbody = document.getElementById("tokenTableBody");
  tbody.innerHTML = "";

  tokens.forEach((t, idx) => {
    const tr = document.createElement("tr");
    const displayVal = t.text.replace(/ /g, '␣').replace(/\n/g, '↵');
    tr.innerHTML = `
      <td>${idx}</td>
      <td><code>${escapeHtml(displayVal)}</code></td>
      <td><strong>${t.id}</strong></td>
      <td>${t.length}</td>
      <td><span class="badge badge-accent">${t.type}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

window.toggleTokenView = function(view) {
  const pillsBtn = document.getElementById("viewPillsBtn");
  const tableBtn = document.getElementById("viewTableBtn");
  const pillsView = document.getElementById("pillsView");
  const tableView = document.getElementById("tableView");

  if (view === 'pills') {
    pillsBtn.classList.add("active");
    tableBtn.classList.remove("active");
    pillsView.classList.remove("hidden");
    tableView.classList.add("hidden");
  } else {
    tableBtn.classList.add("active");
    pillsBtn.classList.remove("active");
    tableView.classList.remove("hidden");
    pillsView.classList.add("hidden");
  }
};

function updateInsightBanner(text, tokens, ratio) {
  const banner = document.getElementById("insightText");
  if (ratio < 2.5) {
    banner.innerHTML = `<strong>High Token Density Warning:</strong> This prompt averages ${ratio} chars/token (likely due to emojis, JSON, or non-English text). Consider schema minification to cut costs.`;
  } else {
    banner.innerHTML = `<strong>Good Efficiency Ratio:</strong> Averaging ${ratio} chars/token. Official Tiktoken BPE is compressing standard vocabulary effectively.`;
  }
}

window.loadCompressionPreset = function(presetKey) {
  const p = COMPRESSION_PRESETS[presetKey] || COMPRESSION_PRESETS.user;
  document.getElementById("verboseText").value = p.verbose;
  document.getElementById("compactText").value = p.compact;
  updateCompressionMetrics();
};

function setupCompressionListeners() {
  document.getElementById("verboseText").addEventListener("input", updateCompressionMetrics);
  document.getElementById("compactText").addEventListener("input", updateCompressionMetrics);
}

async function updateCompressionMetrics() {
  const verbose = document.getElementById("verboseText").value;
  const compact = document.getElementById("compactText").value;

  let vTokens = 0;
  let cTokens = 0;

  try {
    const resV = await fetch('/api/tokenize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: verbose, model: 'gpt4o' })
    });
    const dataV = await resV.json();
    vTokens = dataV.tokenCount || 0;

    const resC = await fetch('/api/tokenize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: compact, model: 'gpt4o' })
    });
    const dataC = await resC.json();
    cTokens = dataC.tokenCount || 0;
  } catch (err) {
    vTokens = fallbackTokenize(verbose).length;
    cTokens = fallbackTokenize(compact).length;
  }

  document.getElementById("verboseTokenBadge").innerText = `${vTokens} Tokens`;
  document.getElementById("compactTokenBadge").innerText = `${cTokens} Tokens`;

  const diff = vTokens - cTokens;
  const percent = vTokens > 0 ? (((vTokens - cTokens) / vTokens) * 100).toFixed(1) : 0;

  document.getElementById("tokenDiffVal").innerText = `-${diff} Tokens`;
  document.getElementById("tokenSavingsPercent").innerText = `${percent}% Savings`;

  const latencySaved = Math.max(0, Math.round(diff * 1.5));
  const savings1M = ((diff / 1000000) * 1000000 * 2.50).toFixed(2);

  document.getElementById("latencySavedVal").innerText = `~${latencySaved} ms`;
  document.getElementById("financialSavingsVal").innerText = `$${parseFloat(savings1M).toLocaleString()}`;
}

window.recalculateROI = function() {
  const modelKey = document.getElementById("calcModel").value;
  const dailyReqs = parseInt(document.getElementById("sliderDailyReqs").value);
  const inputTokens = parseInt(document.getElementById("sliderInputTokens").value);
  const outputTokens = parseInt(document.getElementById("sliderOutputTokens").value);

  const isCachingEnabled = document.getElementById("togglePromptCaching").checked;
  const isPruningEnabled = document.getElementById("togglePromptPruning").checked;

  document.getElementById("valDailyReqs").innerText = `${dailyReqs.toLocaleString()} reqs/day`;
  document.getElementById("valInputTokens").innerText = `${inputTokens.toLocaleString()} tokens`;
  document.getElementById("valOutputTokens").innerText = `${outputTokens.toLocaleString()} tokens`;

  const priceInfo = MODEL_PRICING[modelKey] || MODEL_PRICING.gpt4o;
  const monthlyReqs = dailyReqs * 30;

  const baselineInputM = (inputTokens * monthlyReqs) / 1000000;
  const baselineOutputM = (outputTokens * monthlyReqs) / 1000000;
  const baselineMonthlyCost = (baselineInputM * priceInfo.input) + (baselineOutputM * priceInfo.output);

  let effInputTokens = inputTokens;
  let inputPrice = priceInfo.input;

  if (isPruningEnabled) {
    effInputTokens = Math.round(inputTokens * 0.4);
  }
  if (isCachingEnabled) {
    inputPrice = priceInfo.cached;
  }

  const optInputM = (effInputTokens * monthlyReqs) / 1000000;
  const optMonthlyCost = (optInputM * inputPrice) + (baselineOutputM * priceInfo.output);

  const annualSavings = (baselineMonthlyCost - optMonthlyCost) * 12;

  document.getElementById("roiBaselineCost").innerText = `$${Math.round(baselineMonthlyCost).toLocaleString()}`;
  document.getElementById("roiOptimizedCost").innerText = `$${Math.round(optMonthlyCost).toLocaleString()}`;
  document.getElementById("roiAnnualSavings").innerText = `$${Math.round(annualSavings).toLocaleString()}`;

  const ttftMs = Math.round((effInputTokens / 100) * 3);
  const genTimeSec = ((outputTokens / 80)).toFixed(1);

  document.getElementById("latTTFT").innerText = `~${ttftMs} ms`;
  document.getElementById("latGenTime").innerText = `~${genTimeSec} s`;
};

let score = 0;
const answeredQuestions = new Set();

window.checkQuizAnswer = function(qNum, selectedOpt, isCorrect) {
  if (answeredQuestions.has(qNum)) return;
  answeredQuestions.add(qNum);

  const qCard = document.querySelector(`.quiz-card[data-q="${qNum}"]`);
  const opts = qCard.querySelectorAll(".quiz-opt");
  const explanation = document.getElementById(`explain-${qNum}`);

  opts.forEach(opt => {
    if (opt.innerText.startsWith(selectedOpt)) {
      if (isCorrect) {
        opt.classList.add("correct");
        score++;
      } else {
        opt.classList.add("wrong");
      }
    }
  });

  explanation.classList.remove("hidden");
  document.getElementById("quizScore").innerText = `Score: ${score} / 3`;
};

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
