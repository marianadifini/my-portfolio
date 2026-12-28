import { notFound } from "next/navigation";

export const published = false;

export const metadata = {
  title: "Qontent design system — Mariana Difini",
  description:
    "Qontent is Qonto’s in-house tool: CMS, CRM, DAM and more. I started to build its design system from scratch, starting with one page that will shape the rest",
  robots: { index: false, follow: false },
};

export default function QontentDesignSystemLayout({ children }) {
  if (!published && process.env.NODE_ENV === "production") {
    notFound();
  }

  return children;
}
