import { invitation as inv } from "./config";

// `id` travels in the link (?p=mr). "dear" adds nothing to the name: the greeting already says "Dear".
export const PREFIXES = [
  { id: "mr", label: "Mr.", format: (n: string) => `Mr. ${n}` },
  { id: "mrs", label: "Mrs.", format: (n: string) => `Mrs. ${n}` },
  { id: "miss", label: "Miss", format: (n: string) => `Miss ${n}` },
  { id: "mr-mrs", label: "Mr. & Mrs.", format: (n: string) => `Mr. & Mrs. ${n}` },
  { id: "family", label: "Family", format: (n: string) => `${n} and Family` },
  { id: "dear", label: "Dear", format: (n: string) => n },
] as const;

export type PrefixId = (typeof PREFIXES)[number]["id"];

export const cleanName = (name: string) => name.trim().replace(/\s+/g, " ");

export function displayName(prefix: string | undefined, name: string) {
  const n = cleanName(name);
  return PREFIXES.find((p) => p.id === prefix)?.format(n) ?? n;
}

export const greeting = (display: string) => `Dear ${display} ❤️`;

/** {baseURL}/{guestName}, plus ?p= when a prefix has to be shown */
export function guestLink(baseUrl: string, prefix: PrefixId, name: string) {
  let n = cleanName(name);
  if (n === "admin") n = "Admin"; // /admin is the link generator itself
  // also escape characters that chat apps tend to cut off from the end of a link
  const slug = encodeURIComponent(n).replace(/[!'()*]|\.$/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  return `${baseUrl.replace(/\/+$/, "")}/${slug}${prefix === "dear" ? "" : `?p=${prefix}`}`;
}

export const invitationMessage = (display: string, link: string) => `${greeting(display)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${inv.groom.short} & ${inv.bride.short}`;
