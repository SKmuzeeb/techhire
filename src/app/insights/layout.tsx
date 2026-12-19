import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights on Websites, Software, SEO and AI",
  description: "Perspectives on website development, software engineering, SEO, AI automation and long-term website management.",
};

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
