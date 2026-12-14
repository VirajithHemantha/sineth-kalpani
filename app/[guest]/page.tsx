import { notFound } from "next/navigation";
import Invitation from "@/components/Invitation";
import { displayName } from "@/lib/guest";

type Props = {
  params: Promise<{ guest: string }>;
  searchParams: Promise<{ p?: string | string[] }>;
};

export default async function GuestPage({ params, searchParams }: Props) {
  const { guest } = await params;
  const { p } = await searchParams;

  let name: string;
  try {
    name = decodeURIComponent(guest);
  } catch {
    notFound();
  }
  // requests for missing files (favicon.ico, music.mp3 ...) are not guests
  if (/\.(ico|txt|xml|json|png|jpe?g|webp|svg|mp3|js|css|map|php)$/i.test(name)) notFound();

  return <Invitation guest={displayName(Array.isArray(p) ? p[0] : p, name) || undefined} />;
}
