# Varun Saraswat portfolio

Next.js 15 App Router, React 19 and TypeScript. Use Node.js 22 or 24 and npm.

## Local setup

1. Run `npm ci`.
2. If you have no `.env.local`, copy `.env.example` to `.env.local`. Otherwise edit the existing file.
3. Set `GOOGLE_GENERATIVE_AI_API_KEY` to a [Google AI Studio key](https://aistudio.google.com/apikey) with Gemini API access. Keep the key server-side. Never prefix it with NEXT_PUBLIC_ or commit it.
4. Run `npm run dev` and open [localhost](http://localhost:3000). Restart after changing environment variables.

Run `npm run lint`, `npx tsc --noEmit` and `npm run build` before release. Use `npm start` to serve the build.

## Ask Varun AI

The page and assistant share projects, employment, skills, education and email in `components/portfolioData.ts`. Update the additional profile and contact entries in `app/api/chat/knowledge.ts` when those facts change.

The widget keeps the conversation in memory. Each POST to `/api/chat` sends the latest question and up to 10 previous completed exchanges as alternating user and assistant messages to Gemini 3.1 Flash-Lite through Vercel AI SDK. Gemini drafts a Markdown answer from the portfolio and suggests two contextual questions. Answers stream as generated and can contain mistakes. The renderer blocks images and only enables approved contact and resume links. Reset cancels the active request and clears local history.

Requests accept a JSON object with a question (500 characters maximum) and history (up to 10 question and answer objects, each answer capped at 8,000 characters), with a 128 KiB body limit. Generation has a 50-second timeout and 600-token budget. Missing credentials return HTTP 503 without affecting the portfolio.

The client removes the oldest whole exchanges first when the request exceeds the limit. The route streams newline-delimited JSON with partial answer snapshots and a final event containing the answer and suggestions. Failures produce a safe error code. Server logs include a request ID, model, message count, stream updates, duration and failure status without prompts, replies or credentials.

With the server running, use `node scripts/check-chat.mjs 3000` to exercise ten live Gemini scenarios with bounded timeout and rate-limit retries in one conversation. This consumes API quota and may reach the local one-minute rate limit. The script prints test answers and suggestions for manual review.

## Usage limits and monitoring

Each valid Gemini attempt reserves one of 15 daily requests per IP and one of 200 across the app. Failed attempts and retries count. Shared networks share the visitor allowance. Resetting the chat does not reset usage. Counters roll over at midnight Pacific time. Set CHAT_DAILY_LIMIT to an integer from 1 to 200 to stay below your project's actual Gemini quota. Other apps using the same Google project may also consume quota. These limits are not a billing guarantee.

Without Redis, local counters are per process and reset on restart. Vercel requires shared Redis and returns HTTP 503 before contacting Gemini if reservations fail. Redis stores daily counts under date-specific keys and keyed hashes of IPs for up to 48 hours. Run `node --test scripts/check-quota.mjs` on Node 22.18+ to test local limits without consuming API quota.

Filter server logs for `chat.usage` to see inputTokens, outputTokens, totalTokens and finishReason for completed generations. Interrupted calls may lack usage information. Check Google AI Studio for project-wide totals and billing.

## Vercel deployment

1. Import the repository with the Next.js preset and default build settings. The API requires server functions.
2. Add GOOGLE_GENERATIVE_AI_API_KEY under project environment variables for Production and trusted Preview environments. Redeploy after changes.
3. Connect an Upstash Redis database to Vercel. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (or the integration's KV_REST_API_URL and KV_REST_API_TOKEN) in the same environments as Gemini. Use one database across deployments that share the quota. Redeploy. Check the Redis plan's usage limits before enabling it.
4. Configure a Vercel Firewall rate limit for POST /api/chat by client IP, blocking above 10 requests per minute. The route also enforces 10 requests per minute per IP per warm instance on Vercel. That counter resets on cold starts and is shared locally. Use the firewall for enforcement across instances and configure Gemini quotas to bound usage.
5. Test the preview in both themes and on a narrow screen. Ask about skills, follow up about full-stack work, then try an unrelated question and reset. Confirm the terminal, command palette and section links still work before promoting to production.
