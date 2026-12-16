"use client";

import { Check, Share2 } from "lucide-react";
import { useState } from "react";

export function ShareArticle({ title, label }: { title: string; label: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const data = { title, url: window.location.href };
    if (navigator.share) {
      await navigator.share(data).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(data.url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }
  return <button type="button" className="button button-outline" onClick={share}>{copied ? <Check size={16} /> : <Share2 size={16} />}{copied ? `${label} ✓` : label}</button>;
}
