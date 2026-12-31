"use client";
import { useState } from "react";
import { Copy } from "lucide-react";
export function CopyBrief({ text }: { text: string }) {
  const [message, setMessage] = useState("");
  return (
    <div className="toolbar-actions">
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setMessage("Copied.");
          } catch {
            setMessage("Clipboard unavailable. Select the text below to copy.");
          }
        }}
      >
        <Copy size={15} /> Copy prompt
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
