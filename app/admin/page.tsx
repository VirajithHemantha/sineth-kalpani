import type { Metadata } from "next";
import LinkGenerator from "@/components/LinkGenerator";

export const metadata: Metadata = {
  title: "Invitation Link Generator",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <LinkGenerator />;
}
