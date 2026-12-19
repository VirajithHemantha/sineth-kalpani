"use client";

import { useState, type FormEvent } from "react";
import { saveToSheet } from "@/lib/sheet";

type Props = { defaultName?: string; notify: (m: string) => void };

export default function RsvpForm({ defaultName, notify }: Props) {
  const [sending, setSending] = useState(false);
  const [attend, setAttend] = useState("Attending");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    try {
      await saveToSheet("rsvp", new FormData(form));
      form.reset();
      setAttend("Attending");
      notify("Thank you! Your RSVP was sent.");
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
        <input name="name" required maxLength={120} placeholder="Your full name" defaultValue={defaultName} />
      </label>
      <label>
        Attendance
        <select name="attend" required value={attend} onChange={(e) => setAttend(e.target.value)}>
          <option value="Attending">Joyfully attending</option>
          <option value="Not attending">Regretfully unable to attend</option>
        </select>
      </label>
      {attend === "Attending" && (
        <label>
          Number of guests
          <select name="count">
            {[1, 2, 3, 4].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        Wishes
        <textarea name="msg" rows={3} maxLength={2000} placeholder="Write your wishes for the couple" />
      </label>
      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send RSVP"}
      </button>
    </form>
  );
}
