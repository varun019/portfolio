import { google } from "@ai-sdk/google";
import { APICallError, jsonSchema, Output, streamText, type ModelMessage } from "ai";
import { reserveQuestion } from "./quota";
import { system } from "./knowledge";

export const maxDuration = 60;
const windows = new Map<string, { count: number; until: number }>();

function limited(ip: string) {
  const now = Date.now();
  const bucket = windows.get(ip);
  if (bucket && bucket.until > now) return ++bucket.count > 10;
  if (windows.size >= 4096) {
    for (const [key, entry] of windows) if (entry.until <= now) windows.delete(key);
    if (windows.size >= 4096) return true;
  }
  windows.set(ip, { count: 1, until: now + 60000 });
  return false;
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return new Response(null, { status: 403 });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return new Response(null, { status: 415 });
  const ip = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for") || "unknown" : "local";
  if (limited(ip)) return new Response(null, { status: 429, headers: { "Retry-After": "60" } });

  const messages: ModelMessage[] = [];
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error();
    const bytes = new Uint8Array(131072);
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > bytes.length) {
        void reader.cancel();
        return new Response(null, { status: 413 });
      }
      bytes.set(value, size);
      size += value.length;
    }
    const { question, history } = JSON.parse(new TextDecoder().decode(bytes.subarray(0, size)));
    const valid = (v: unknown, limit: number): v is string =>
      typeof v === "string" && !!v.trim() && v.length <= limit;
    if (!valid(question, 500) || !Array.isArray(history) || history.length > 10) throw new Error();
    for (const turn of history) {
      if (!valid(turn?.question, 500) || !valid(turn?.answer, 8000)) throw new Error();
      messages.push({ role: "user", content: turn.question }, { role: "assistant", content: turn.answer });
    }
    messages.push({ role: "user", content: question });
  } catch {
    return new Response(null, { status: 400 });
  }
  const id = crypto.randomUUID();
  const model = "gemini-3.1-flash-lite";
  const started = Date.now();
  const meta = { id, model, messages: messages.length };
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim()) {
    console.error("chat.configuration_missing", meta);
    return new Response(null, { status: 503 });
  }

  try {
    const quota = await reserveQuestion(ip);
    if (quota !== "allowed") {
      console.info("chat.limit", { ...meta, quota });
      return Response.json({ error: quota }, { status: 429 });
    }
  } catch {
    console.error("chat.quota_unavailable", meta);
    return Response.json({ error: "quota_store" }, { status: 503 });
  }

  console.info("chat.start", meta);
  const timeout = AbortSignal.timeout(50000);
  const signal = AbortSignal.any([request.signal, timeout]);
  const body = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const send = (event: object) => controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      let status: number | undefined;
      let updates = 0;
      try {
        const result = streamText({
          model: google(model), system, messages,
          output: Output.object({
            schema: jsonSchema<{ answer: string; suggestions: string[] }>({
              type: "object", additionalProperties: false,
              properties: {
                answer: { type: "string" },
                suggestions: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 2 },
              },
              required: ["answer", "suggestions"],
            }),
          }),
          temperature: 0.35, maxOutputTokens: 600, maxRetries: 0, abortSignal: signal,
          onFinish: ({ totalUsage, finishReason }) => {
            const { inputTokens, outputTokens, totalTokens } = totalUsage;
            console.info("chat.usage", { ...meta, inputTokens, outputTokens, totalTokens, finishReason });
          },
          onError: ({ error }) => {
            if (APICallError.isInstance(error)) status = error.statusCode;
          },
        });
        let last = "";
        for await (const part of result.partialOutputStream) {
          if (typeof part.answer === "string" && part.answer !== last) {
            last = part.answer;
            send({ answer: last });
            updates++;
          }
        }
        const { answer, suggestions } = await result.output;
        if (typeof answer !== "string" || !answer.trim() || answer.length > 8000 ||
          !Array.isArray(suggestions) || await result.finishReason !== "stop") throw new Error();
        send({ answer, suggestions: suggestions.filter(q => typeof q === "string" &&
          q.trim() && q.length <= 160 && !q.includes("http")).slice(0, 2), done: true });
        console.info("chat.complete", { ...meta, updates, ms: Date.now() - started });
      } catch (error) {
        if (APICallError.isInstance(error)) status = error.statusCode;
        const code = request.signal.aborted ? "cancelled" : timeout.aborted ? "timeout" :
          status === 429 ? "quota" : status === 400 || status === 401 || status === 403 ||
          status === 404 ? "configuration" : "provider";
        console.warn("chat.failed", { ...meta, code, status, updates, ms: Date.now() - started });
        if (!request.signal.aborted) send({ error: code });
      } finally {
        if (!request.signal.aborted) controller.close();
      }
    },
  });
  return new Response(body, { headers: {
    "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store, no-transform",
  } });
}
