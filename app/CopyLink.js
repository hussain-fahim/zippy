"use client";

import { useState } from "react";
import Icon from "./Icon";

// "Copy link" on phones, so people can send the Zippy website to their computer.
export default function CopyLink() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const url = window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // Copying isn't allowed here: nothing to do.
    }
  }

  return (
    <button type="button" className="copy-link" onClick={copy}>
      {copied ? (
        "Copied ✓"
      ) : (
        <>
          <Icon name="link" /> Copy link
        </>
      )}
    </button>
  );
}
