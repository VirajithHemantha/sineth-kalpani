"use client";

import { useRef, useState, type FormEvent } from "react";
import { invitation as inv } from "@/lib/config";
import { cleanName, displayName, greeting, guestLink, invitationMessage, PREFIXES, type PrefixId } from "@/lib/guest";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // clipboard API needs https; fall back for plain http
    const t = document.createElement("textarea");
    t.value = text;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
}

export default function LinkGenerator() {
  const [prefix, setPrefix] = useState<PrefixId>("mr");
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const ready = cleanName(name) !== "";
  const display = displayName(prefix, name);
  const message = link && invitationMessage(display, link);

  const generate = (e: FormEvent) => {
    e.preventDefault();
    if (ready) setLink(guestLink(inv.siteUrl || window.location.origin, prefix, name));
  };

  const copy = async (text: string, done: string) => {
    setToast((await copyText(text)) ? done : "Could not copy. Please select the text and copy it.");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2200);
  };

  return (
    <div className="admin">
      <header className="admin-head">
        <p className="eyebrow">Invitation Links</p>
        <h1 className="script couple">{inv.coupleNames}</h1>
      </header>

      <form className="card form" onSubmit={generate}>
        <label>
          Select Prefix
          {/* changing an input clears the old link, so a stale one can't be copied */}
          <select value={prefix} onChange={(e) => { setPrefix(e.target.value as PrefixId); setLink(""); }}>
            {PREFIXES.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </label>
        <label>
          Guest Name
          <input
            value={name}
            onChange={(e) => { setName(e.target.value); setLink(""); }}
            placeholder="e.g. Sanjaya"
            autoComplete="off"
            maxLength={80}
            required
          />
        </label>

        {ready && <p className="admin-greeting" aria-live="polite">{greeting(display)}</p>}

        <button className="btn" type="submit" disabled={!ready}>Generate Link</button>

        {link && (
          <div className="admin-result">
            <h2>Generated link</h2>
            <a href={link} target="_blank" rel="noopener noreferrer">{link}</a>
            <h2>Message preview</h2>
            <p className="admin-message">{message}</p>
          </div>
        )}

        <div className="admin-actions">
          <button className="btn btn-silver" type="button" disabled={!link} onClick={() => copy(link, "Link copied!")}>
            Copy Link Only
          </button>
          <button className="btn btn-silver" type="button" disabled={!link} onClick={() => copy(message, "Message copied!")}>
            Copy Full Message
          </button>
        </div>
      </form>

      <div className={`toast${toast ? " show" : ""}`} role="status">{toast}</div>
    </div>
  );
}
