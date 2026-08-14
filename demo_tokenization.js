import { AutoTokenizer } from '@xenova/transformers';

async function runTokenDemo() {
  console.log("==================================================");
  console.log("🧪 LLM TOKENIZATION & EFFICIENCY BENCHMARK");
  console.log("==================================================\n");

  console.log("⏳ Loading HuggingFace Tokenizer (Xenova/gpt-4o or gpt2)...");
  // Loading a local / light tokenizer for demonstration
  const tokenizer = await AutoTokenizer.from_pretrained('Xenova/gpt2');

  // 1. Text vs Tokens Inspection
  const sampleText = "Tokenization is awesome! 🚀 Subword units optimize LLM efficiency.";
  const encoded = tokenizer.encode(sampleText);
  
  console.log(`\n1. TEXT INSPECTION:`);
  console.log(`Original Text: "${sampleText}"`);
  console.log(`Character Count: ${sampleText.length} characters`);
  console.log(`Token Count: ${encoded.length} tokens`);
  console.log(`Ratio: ~${(sampleText.length / encoded.length).toFixed(2)} chars/token`);

  // Decode individual tokens to see boundaries
  console.log(`\nTokens breakdown:`);
  encoded.forEach((id, idx) => {
    const tokenStr = tokenizer.decode([id]);
    console.log(`  Token [${idx.toString().padStart(2, ' ')}]: ID ${id.toString().padStart(6, ' ')} -> "${tokenStr}"`);
  });

  // 2. Schema Compression Benchmark (Verbose vs Compact JSON)
  console.log(`\n--------------------------------------------------`);
  console.log(`2. ARCHITECTURAL PATTERN: SCHEMA COMPRESSION`);
  console.log(`--------------------------------------------------`);

  const verbosePayload = JSON.stringify({
    user_account_identifier: "usr_99812",
    account_status_is_active: true,
    total_transaction_history_count: 42,
    customer_support_priority_level: "HIGH_PRIORITY",
    last_login_timestamp_formatted: "2026-08-14T08:34:00Z"
  }, null, 2);

  const compactPayload = JSON.stringify({
    uid: "usr_99812",
    act: true,
    tx_cnt: 42,
    prio: "HIGH",
    last_login: "2026-08-14T08:34:00Z"
  });

  const verboseTokens = tokenizer.encode(verbosePayload).length;
  const compactTokens = tokenizer.encode(compactPayload).length;
  const reduction = (((verboseTokens - compactTokens) / verboseTokens) * 100).toFixed(1);

  console.log(`🔴 Verbose Payload Tokens: ${verboseTokens} tokens`);
  console.log(`🟢 Compact Payload Tokens: ${compactTokens} tokens`);
  console.log(`🔥 SAVINGS: ${reduction}% fewer input tokens!`);

  // 3. Cost & Latency Calculator Simulation
  console.log(`\n--------------------------------------------------`);
  console.log(`3. COST CALCULATOR SIMULATION (1,000,000 API Calls)`);
  console.log(`--------------------------------------------------`);

  // GPT-4o Pricing: $2.50 / 1M Input, $10.00 / 1M Output
  const INPUT_PRICE_PER_M = 2.50;
  const OUTPUT_PRICE_PER_M = 10.00;

  function calculateCost(inputTokensPerReq, outputTokensPerReq, totalReqs = 1000000) {
    const totalInputM = (inputTokensPerReq * totalReqs) / 1000000;
    const totalOutputM = (outputTokensPerReq * totalReqs) / 1000000;
    
    const inputCost = totalInputM * INPUT_PRICE_PER_M;
    const outputCost = totalOutputM * OUTPUT_PRICE_PER_M;
    const totalCost = inputCost + outputCost;

    return { inputCost, outputCost, totalCost };
  }

  const unoptimizedCost = calculateCost(2500, 400); // 2500 input, 400 output
  const optimizedCost = calculateCost(600, 100);    // 600 input (RAG + Prompt Pruning), 100 output (Concise constraint)

  console.log(`❌ Unoptimized Architecture (2500 input, 400 output):`);
  console.log(`   Input Cost:  $${unoptimizedCost.inputCost.toFixed(2)}`);
  console.log(`   Output Cost: $${unoptimizedCost.outputCost.toFixed(2)}`);
  console.log(`   TOTAL COST:  $${unoptimizedCost.totalCost.toFixed(2)} / 1M calls`);

  console.log(`\n✅ Optimized Architecture (600 input, 100 output):`);
  console.log(`   Input Cost:  $${optimizedCost.inputCost.toFixed(2)}`);
  console.log(`   Output Cost: $${optimizedCost.outputCost.toFixed(2)}`);
  console.log(`   TOTAL COST:  $${optimizedCost.totalCost.toFixed(2)} / 1M calls`);

  const dollarsSaved = unoptimizedCost.totalCost - optimizedCost.totalCost;
  const percentSaved = ((dollarsSaved / unoptimizedCost.totalCost) * 100).toFixed(1);
  console.log(`\n💰 ANNUAL SAVINGS: $${dollarsSaved.toLocaleString()} (${percentSaved}% reduction)`);
  console.log("==================================================\n");
}

runTokenDemo().catch(console.error);
