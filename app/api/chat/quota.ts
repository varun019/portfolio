import { createHmac } from "node:crypto";

const visitorLimit = 15;
const dayFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
});

// Check and reserve both slots atomically across Vercel instances. A visitor
// who has reached their limit cannot consume another visitor's allowance.
const reserve = `
local total = tonumber(redis.call('GET', KEYS[1]) or '0')
local visitor = tonumber(redis.call('GET', KEYS[2]) or '0')
if total >= tonumber(ARGV[1]) then return 'daily' end
if visitor >= tonumber(ARGV[2]) then return 'visitor' end
for i = 1, 2 do
  if redis.call('INCR', KEYS[i]) == 1 then redis.call('EXPIRE', KEYS[i], 172800) end
end
return 'allowed'`;

let localDay = "";
let total = 0;
const visitors = new Map<string, number>();

function reserveLocal(day: string, ip: string, limit: number) {
  if (day !== localDay) {
    localDay = day;
    total = 0;
    visitors.clear();
  }
  const count = visitors.get(ip) ?? 0;
  if (total >= limit) return "daily";
  if (count >= visitorLimit) return "visitor";
  visitors.set(ip, count + 1);
  total++;
  return "allowed";
}

export async function reserveQuestion(ip: string) {
  const day = dayFormat.format(new Date());
  const limit = Number(process.env.CHAT_DAILY_LIMIT || 200);
  if (!Number.isInteger(limit) || limit < 1 || limit > 200) throw new Error("Invalid daily limit");

  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!process.env.VERCEL && !url && !token) return reserveLocal(day, ip, limit);
  if (!url?.startsWith("https://") || !token) throw new Error("Missing quota store");

  const key = "ask-varun:{" + day + "}";
  const visitor = createHmac("sha256", token).update(day + ":" + ip).digest("hex");
  const response = await fetch(url, {
    method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(3000),
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL", reserve, 2, key, key + ":" + visitor, limit, visitorLimit]),
  });
  if (!response.ok) throw new Error("Quota store unavailable");
  const { result } = await response.json();
  if (result !== "allowed" && result !== "visitor" && result !== "daily")
    throw new Error("Invalid quota response");
  return result;
}
