// Shared board storage backed by Netlify Blobs.
// GET  /api/board?channel=upwork      -> { cards: [...] }
// PUT  /api/board?channel=upwork      -> body { cards: [...] }, saves and echoes
import { getStore } from "@netlify/blobs";

const CHANNELS = new Set(["upwork", "ppc"]);

export default async (req) => {
  const url = new URL(req.url);
  const channel = url.searchParams.get("channel");
  if (!CHANNELS.has(channel)) {
    return json({ error: "Unknown channel" }, 400);
  }

  const store = getStore("content-desk");
  const key = `board:${channel}`;

  if (req.method === "GET") {
    try {
      const existing = await store.get(key, { type: "json" });
      return json(existing || { cards: [] });
    } catch {
      return json({ cards: [] });
    }
  }

  if (req.method === "PUT" || req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }
    const cards = Array.isArray(body?.cards) ? body.cards : [];
    await store.setJSON(key, { cards, updatedAt: Date.now() });
    return json({ cards });
  }

  return json({ error: "Method not allowed" }, 405);
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json" },
  });
}
