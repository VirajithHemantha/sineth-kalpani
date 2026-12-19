"use client";

import { useState, type FormEvent } from "react";
import { saveToSheet } from "@/lib/sheet";

export default function Wishes({ notify }: { notify: (m: string) => void }) {
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    try {
      await saveToSheet("wish", new FormData(form));
      form.reset();
      notify("Thank you for your wishes!");
    } catch (err) {
      console.error(err);
      notify("Could not send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="card form reveal" onSubmit={submit}>
      <label>
        Name
        <input name="name" required maxLength={120} placeholder="Your name" />
      </label>
      <label>
        Message
        <textarea name="msg" rows={3} required maxLength={2000} placeholder="Your wishes" />
      </label>
      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send Wishes"}
      </button>
    </form>
  );
}
