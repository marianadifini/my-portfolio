import { notFound } from "next/navigation";

export const published = false;

export const metadata = {
  title: "Qontent Revamp — Mariana Difini",
  description:
    "Qontent is the in-house CMS behind qonto.com. I turned its Edit page from a form into a visual editor.",
  robots: { index: false, follow: false },
};

export default function QontentRevampLayout({ children }) {
  if (!published && process.env.NODE_ENV === "production") {
    notFound();
  }

  return children;
}
