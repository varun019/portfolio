import assert from "node:assert/strict";
import test from "node:test";

// Run in a separate process with Node 22.18+ and no external services.
test("daily chat reservations", async () => {
  for (const key of ["VERCEL", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN",
    "KV_REST_API_URL", "KV_REST_API_TOKEN", "CHAT_DAILY_LIMIT"]) delete process.env[key];
  const { reserveQuestion } = await import("../app/api/chat/quota.ts");
  const results = await Promise.all(Array.from({ length: 16 }, () => reserveQuestion("visitor")));
  assert.equal(results.filter(r => r === "allowed").length, 15);
  assert.equal(results[15], "visitor");
  for (let i = 15; i < 200; i++) assert.equal(await reserveQuestion(String(i)), "allowed");
  assert.equal(await reserveQuestion("another"), "daily");
  process.env.VERCEL = "1";
  await assert.rejects(reserveQuestion("another"), /Missing quota store/);
  process.env.CHAT_DAILY_LIMIT = "201";
  await assert.rejects(reserveQuestion("another"), /Invalid daily limit/);
});
