// Receives the site's two forms: the feedback form (/feedback: problems, ideas,
// anything else) and the goodbye form (/goodbye: why someone removed Zippy).
//
// Where they go: set FEEDBACK_WEBHOOK_URL in the hosting settings (Vercel →
// Project → Settings → Environment Variables) to a Discord or Slack "incoming
// webhook" address, and each answer arrives there as a message. Without it,
// answers only appear in the hosting's logs, which aren't kept for long.

const REASONS = {
  "not-working": "It didn't work on a site I use",
  "in-the-way": "The controls got in the way",
  "too-much": "It does more than I need",
  "found-another": "I found something else",
  "one-off": "I only needed it for a while",
  other: "Something else",
};

const TOPICS = {
  problem: "🐞 Something's not working",
  idea: "💡 An idea or wish",
  other: "💬 Feedback",
};

const BROWSERS = { firefox: "Firefox", chrome: "Chrome", edge: "Edge", other: "Other" };

const clip = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Spam bots fill in every field, including this hidden one: pretend it worked.
  if (clip(body.website, 200)) return Response.json({ ok: true });

  let text;
  if (body.kind === "goodbye") {
    const reasons = (Array.isArray(body.reasons) ? body.reasons : [])
      .filter((r) => r in REASONS)
      .map((r) => REASONS[r]);
    const site = clip(body.site, 200);
    const message = clip(body.message, 2000);
    if (!reasons.length && !site && !message) return Response.json({ ok: false }, { status: 400 });
    text = [
      "👋 Someone removed Zippy",
      reasons.length ? "Why: " + reasons.join("; ") : "",
      site ? "Site: " + site : "",
      message ? "Message: " + message : "",
    ]
      .filter(Boolean)
      .join("\n");
  } else if (body.kind === "feedback") {
    const topic = TOPICS[body.topic] ? body.topic : "other";
    const message = clip(body.message, 3000);
    if (!message) return Response.json({ ok: false }, { status: 400 });
    const site = topic === "problem" ? clip(body.site, 200) : "";
    const browser = topic === "problem" ? BROWSERS[body.browser] || "" : "";
    text = [
      TOPICS[topic],
      site ? "Site: " + site : "",
      browser ? "Browser: " + browser : "",
      "Message: " + message,
    ]
      .filter(Boolean)
      .join("\n");
  } else {
    return Response.json({ ok: false }, { status: 400 });
  }

  const webhook = process.env.FEEDBACK_WEBHOOK_URL;
  if (!webhook) {
    console.log(text);
    return Response.json({ ok: true });
  }
  try {
    // "content" is what Discord reads, "text" is what Slack reads.
    const sent = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text, text }),
    });
    if (!sent.ok) throw new Error("webhook answered " + sent.status);
  } catch (error) {
    console.error("Couldn't pass on a form answer:", error.message, "\n" + text);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
