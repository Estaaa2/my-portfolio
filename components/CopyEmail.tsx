"use client";

import { useState } from "react";
import SocialIcon from "@/components/SocialIcon";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  return (
    <div className="email-row">
      <a className="email" href={`mailto:${email}`}>
        <SocialIcon name="gmail" />
        {email}
      </a>
      <button type="button" className="btn" onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="copy-status" aria-live="polite">
        {copyFailed ? "Clipboard unavailable — select the address to copy." : ""}
      </span>
    </div>
  );
}
