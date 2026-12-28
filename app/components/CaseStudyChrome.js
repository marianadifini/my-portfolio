"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { Period, SectionLabel, Tag } from "./ui";
import { fadeUp } from "./motion";

export function CaseStudyFrame({ children }) {
  return (
    <div className="min-h-screen bg-bg text-text">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function CaseStudyHero({ kicker, title, client, serifWord }) {
  const titleNode = serifWord && title.includes(serifWord) ? (
    <>
      {title.slice(0, title.indexOf(serifWord))}
      <em className="display-serif">{serifWord}</em>
      {title.slice(title.indexOf(serifWord) + serifWord.length)}
    </>
  ) : (
    title
  );

  return (
    <motion.section className="page-shell section-gap" {...fadeUp}>
      {kicker ? <Tag>{kicker}</Tag> : null}
      <h1 className="display-l mt-8 max-w-5xl">
        {titleNode}
        <Period />
      </h1>
      {client ? (
        <p className="mt-6">
          <span className="label">Client</span>{" "}
          <span className="label-strong">{client}</span>
        </p>
      ) : null}
    </motion.section>
  );
}

export function CaseStudyIntro({ lead, meta }) {
  return (
    <motion.section className="page-shell pb-16 md:pb-24" {...fadeUp}>
      <div className="grid gap-12 border-t border-border pt-12 md:grid-cols-2 md:gap-16 md:pt-16">
        <p className="body-l measure">{lead}</p>
        <dl className="space-y-6">
          {meta.map((item) => (
            <div key={item.label} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
              <dt className="label">{item.label}</dt>
              <dd className="label-strong mt-1">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.section>
  );
}

export function CaseStudySection({ id, label, children, className = "" }) {
  return (
    <motion.section className={`page-shell section-gap ${className}`} {...fadeUp}>
      {label ? (
        <div className="mb-12 md:mb-16">
          <SectionLabel>{label}</SectionLabel>
        </div>
      ) : null}
      {id ? <div id={id}>{children}</div> : children}
    </motion.section>
  );
}

export function CaseStudyFooterNav({ backHref = "/#works", nextHref, nextLabel = "Next Project" }) {
  return (
    <motion.nav
      className="page-shell flex flex-col gap-8 border-t border-border py-16 sm:flex-row sm:items-end sm:justify-between md:py-20"
      {...fadeUp}
    >
      <Link href={backHref} className="heading-m text-text no-underline hover:text-accent">
        ← Back to Works
      </Link>
      {nextHref ? (
        <Link href={nextHref} className="heading-m text-text no-underline hover:text-accent">
          {nextLabel} →
        </Link>
      ) : null}
    </motion.nav>
  );
}

export function CaseImage({ src, alt }) {
  return (
    <div className="w-full overflow-hidden bg-bg-subtle">
      <img src={src} alt={alt || ""} className="block h-auto w-full" loading="lazy" decoding="async" />
    </div>
  );
}
