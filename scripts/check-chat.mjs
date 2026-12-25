import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";

// Opt-in integration check. Requires a running local server and uses real Gemini quota.
const questions = [
  "Introduce yourself.",
  "Why should we hire Varun?",
  "Explain his most technically challenging project.",
  "Compare his frontend and backend experience.",
  "Does he have experience with real-time applications?",
  "Can you explain that project in more detail?",
  "Summarize his experience in Hindi.",
  "Is he suitable for a React.js Developer role?",
  "Namaste! Kaise ho? Hinglish mein baat karein?",
  "Pehle jo real-time project discuss kiya tha, usme kya features the? Hinglish mein batao.",
];
const history = [];
const port = Number(process.argv[2] || 3000);
for (const [index, question] of questions.entries()) {
  if (index) await wait(1200);
  let attempts = 0;
  while (true) {
    const response = await fetch("http://127.0.0.1:" + port + "/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history }), signal: AbortSignal.timeout(60000),
    });
    if (response.status === 429 && attempts++ < 3) { await wait(61000); continue; }
    assert.equal(response.status, 200);
    let chunks = 0;
    let data = "";
    for await (const chunk of response.body.pipeThrough(new TextDecoderStream())) {
      chunks++;
      data += chunk;
    }
    const events = data.trim().split("\n").map(line => JSON.parse(line));
    const { answer, suggestions, done, error } = events.at(-1);
    if (error === "timeout" && attempts++ < 3) { console.warn("Retrying timeout"); continue; }
    assert.ok(done && answer?.trim(), error || "Incomplete reply");
    assert.equal(suggestions.length, 2);
    assert.ok(!history.some(t => t.answer === answer));
    console.log(index + 1, question, chunks, "chunks", events.length, "events");
    console.log(answer, suggestions);
    if ([4, 5, 9].includes(index)) assert.match(answer, /GS Player/i);
    if (index === 6) assert.match(answer, /[\u0900-\u097F]/);
    if (index === 7) assert.doesNotMatch(answer, /[\u0900-\u097F]/);
    history.push({ question, answer });
    break;
  }
}
