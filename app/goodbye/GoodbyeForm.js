"use client";

// The "Why did you remove Zippy?" form. Sends to /api/feedback.
import { useState } from "react";
import Icon from "../Icon";

const REASONS = [
  ["not-working", "It didn't work on a site I use"],
  ["in-the-way", "The controls got in the way"],
  ["too-much", "It does more than I need"],
  ["found-another", "I found something else"],
  ["one-off", "I only needed it for a while"],
  ["other", "Something else"],
];

export default function GoodbyeForm() {
  const [reasons, setReasons] = useState([]);
  const [site, setSite] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState("ready"); // ready | sending | sent | error

  const toggle = (id) => setReasons((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));
  const empty = !reasons.length && !site.trim() && !message.trim();

  async function send(e) {
    e.preventDefault();
    if (empty) return;
    setState("sending");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "goodbye",
          reasons,
          site,
          message,
          website: e.target.elements.website.value, // hidden: only bots fill it in
        }),
      });
      setState(response.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return <p className="form-thanks">Thank you! That really helps. <Icon name="heart" /></p>;
  }

  return (
    <form className="goodbye-form" onSubmit={send}>
      <div className="reason-list">
        {REASONS.map(([id, label]) => (
          <label key={id} className={reasons.includes(id) ? "reason on" : "reason"}>
            <input type="checkbox" checked={reasons.includes(id)} onChange={() => toggle(id)} />
            {label}
          </label>
        ))}
      </div>

      {reasons.includes("not-working") && (
        <label className="field">
          Which site?
          <input
            type="text"
            value={site}
            onChange={(e) => setSite(e.target.value)}
            placeholder="e.g. example.com"
            maxLength={200}
          />
        </label>
      )}

      <label className="field">
        Anything else you&apos;d like to tell us?
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          maxLength={2000}
          placeholder="Optional"
        />
      </label>

      {/* Hidden from people; spam bots fill it in. */}
      <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button type="submit" className="pill dark" disabled={empty || state === "sending"}>
        {state === "sending" ? "Sending…" : "Send"}
      </button>
      {state === "error" && <p className="form-error">That didn&apos;t send. Please try again in a moment.</p>}
    </form>
  );
}
