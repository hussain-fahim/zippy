"use client";

// The feedback form: a problem, an idea, or anything else. Sends to /api/feedback,
// which passes it on to FEEDBACK_WEBHOOK_URL.
import { useEffect, useState } from "react";
import Icon from "../Icon";

const TOPICS = [
  ["problem", "bug", "Something's not working"],
  ["idea", "bulb", "An idea or wish"],
  ["other", "speech", "Something else"],
];

const BROWSERS = [
  ["firefox", "Firefox"],
  ["chrome", "Chrome"],
  ["edge", "Edge"],
  ["other", "Other"],
];

const PLACEHOLDERS = {
  problem: "What happened, and what did you expect? e.g. the controls don't show on a video",
  idea: "What would you like Zippy to do?",
  other: "Tell us anything",
};

export default function FeedbackForm() {
  const [topic, setTopic] = useState("problem");
  const [site, setSite] = useState("");
  const [browser, setBrowser] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState("ready"); // ready | sending | sent | error

  // Start with the browser this is (they can change it).
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/Edg\//.test(ua)) setBrowser("edge");
    else if (/Firefox\//.test(ua)) setBrowser("firefox");
    else if (/Chrome\//.test(ua)) setBrowser("chrome");
  }, []);

  const empty = !message.trim();

  async function send(e) {
    e.preventDefault();
    if (empty) return;
    setState("sending");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "feedback",
          topic,
          site,
          browser,
          message,
          website: e.target.elements.website.value, // hidden: only bots fill it in
        }),
      });
      setState(response.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  function another() {
    setSite("");
    setMessage("");
    setState("ready");
  }

  if (state === "sent") {
    return (
      <div className="form-sent">
        <p className="form-thanks">Thank you! We read every message. <Icon name="heart" /></p>
        <button type="button" className="text-button" onClick={another}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="goodbye-form feedback-form" onSubmit={send}>
      <div className="reason-list" role="radiogroup" aria-label="What's it about?">
        {TOPICS.map(([id, icon, label]) => (
          <label key={id} className={topic === id ? "reason on" : "reason"}>
            <input type="radio" name="topic" checked={topic === id} onChange={() => setTopic(id)} />
            <Icon name={icon} /> {label}
          </label>
        ))}
      </div>

      {topic === "problem" && (
        <div className="feedback-details">
          <label className="field">
            Which site?
            <input
              type="text"
              value={site}
              onChange={(e) => setSite(e.target.value)}
              placeholder="e.g. youtube.com"
              maxLength={200}
            />
          </label>
          <div className="field">
            <span id="browser-label">Which browser?</span>
            <div className="reason-list small" role="radiogroup" aria-labelledby="browser-label">
              {BROWSERS.map(([id, label]) => (
                <label key={id} className={browser === id ? "reason on" : "reason"}>
                  <input type="radio" name="browser" checked={browser === id} onChange={() => setBrowser(id)} />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      <label className="field">
        {topic === "problem" ? "What's going wrong?" : topic === "idea" ? "Your idea" : "Your message"}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          maxLength={3000}
          placeholder={PLACEHOLDERS[topic]}
          required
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
