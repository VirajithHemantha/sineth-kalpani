import { invitation as inv } from "./config";

/** Sends a form to the Google Sheet (see google-apps-script/Code.gs). Throws unless the sheet confirms it was saved. */
export async function saveToSheet(type: "rsvp" | "wish", form: FormData) {
  if (!inv.sheetUrl) throw new Error("sheetUrl is not set in lib/config.ts");
  // sent as plain text (no headers) because Apps Script cannot answer CORS preflight requests
  const res = await fetch(inv.sheetUrl, {
    method: "POST",
    body: JSON.stringify({ type, ...Object.fromEntries(form) }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error);
}
