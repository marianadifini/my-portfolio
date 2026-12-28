"use client";

import { motion } from "framer-motion";
import {
  CaseImage,
  CaseStudyFooterNav,
  CaseStudyFrame,
  CaseStudyHero,
  CaseStudyIntro,
  CaseStudySection,
} from "../../components/CaseStudyChrome";
import { SectionLabel } from "../../components/ui";
import { fadeUp, itemReveal, sectionStagger } from "../../components/motion";

const problems = [
  {
    n: "01",
    title: "Hidden Content",
    body: "Crucial SEO content was buried behind dropdowns, making it invisible to search engines and hard for users to discover.",
  },
  {
    n: "02",
    title: "Information Overload",
    body: "Users faced walls of unstructured text with no clear hierarchy, making scanning nearly impossible.",
  },
  {
    n: "03",
    title: "Poor Comparability",
    body: "Side-by-side comparison was unclear, reducing user confidence and increasing decision fatigue.",
  },
];

const discovery = [
  {
    title: "Content & SEO Audit",
    body: "Analyzed analytics and search data to identify where content was hidden from crawlers and users.",
  },
  {
    title: "User Flow Analysis",
    body: "Mapped existing user journeys to pinpoint where drop-offs and confusion occurred.",
  },
  {
    title: "Competitive Benchmarking",
    body: "Reviewed 6+ competitor comparison pages to identify best practices in structure and clarity.",
  },
];

const process = [
  {
    n: "01",
    title: "Layout Iterations",
    body: "Reimagined the table structure to surface comparison points without overwhelming users.",
  },
  {
    n: "02",
    title: "Prototype & Test",
    body: "Built interactive prototypes to validate hierarchy and readability improvements.",
  },
  {
    n: "03",
    title: "Refine & Ship",
    body: "Collaborated with SEO and engineering teams to align final designs with technical requirements.",
  },
];

const results = [
  {
    text: "Replaced deep dropdowns with optimized horizontal scrolling and additional comparators.",
    media: {
      src: "/comparators/result-01.png",
      alt: "Horizontal scroll navigation with left and right arrow controls",
    },
  },
  {
    text: "Reduced text volume by 40%, grouping content into digestible, scannable blocks.",
    media: {
      src: "/comparators/result-02.png",
      alt: "Scannable pricing and support cards with concise content",
    },
  },
  {
    text: "Highlighted core comparison points to support faster, more confident decision-making.",
    media: {
      src: "/comparators/result-03.png",
      alt: "Differences-only toggle with Pricing & legal forms and Payment methods filters",
    },
  },
];

function ResultCardMedia({ src, alt }) {
  if (!src) {
    return (
      <div className="flex aspect-[4/3] w-full shrink-0 items-center justify-center bg-bg-subtle px-4 text-center">
        <p className="label">
          Add an image or GIF · set <code>media.src</code> in <code>page.js</code>
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-bg-subtle">
      <img
        src={src}
        alt={alt || ""}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export default function ComparatorsTableCaseStudy() {
  return (
    <CaseStudyFrame>
      <CaseStudyHero
        kicker="Fintech · Website Design · 2025"
        title="Comparison Tables"
        client="Qonto"
        serifWord="Tables"
      />

      <CaseStudyIntro
        lead="Qonto’s comparison experience needed to balance dense product information with discoverability and trust. This project focused on surfacing what matters—clearly, for humans and for search—without sacrificing depth."
        meta={[
          { label: "Year", value: "2025" },
          { label: "Client", value: "Qonto" },
          {
            label: "Deliverables",
            value: "Website Design, UI/UX Design, Product Design, CMS Integration",
          },
        ]}
      />

      <motion.section
        className="page-shell grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3 md:gap-y-8"
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        <motion.div variants={itemReveal} className="md:col-span-3">
          <SectionLabel>(01) PROBLEM</SectionLabel>
        </motion.div>
        {problems.map((item) => (
          <motion.article key={item.n} variants={itemReveal} className="surface-card">
            <span className="label mb-6 block">{item.n}</span>
            <h3 className="heading-m mb-4">{item.title}</h3>
            <p className="body-m text-text-secondary">{item.body}</p>
          </motion.article>
        ))}
      </motion.section>

      <motion.section
        className="page-shell mt-16 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-24 md:grid-cols-3 md:gap-y-8"
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        <motion.div variants={itemReveal} className="md:col-span-3">
          <SectionLabel>(02) DISCOVERY</SectionLabel>
        </motion.div>
        {discovery.map((item) => (
          <motion.article key={item.title} variants={itemReveal} className="surface-card">
            <h3 className="heading-m mb-4">{item.title}</h3>
            <p className="body-m text-text-secondary">{item.body}</p>
          </motion.article>
        ))}
      </motion.section>

      <CaseStudySection label="(03) PROCESS">
        <ol className="relative mx-auto max-w-3xl space-y-0 border-l border-border pl-8 md:pl-12">
          {process.map((step, i) => (
            <motion.li
              key={step.n}
              className="relative pb-16 pl-2 last:pb-0 md:pb-20"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
            >
              <span className="absolute -left-8 top-0 flex h-6 w-6 -translate-x-[calc(50%-0.5px)] items-center justify-center rounded-full border border-border bg-bg label md:-left-12 md:h-7 md:w-7">
                {step.n}
              </span>
              <h3 className="heading-m mb-3">{step.title}</h3>
              <p className="body-m text-text-secondary">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </CaseStudySection>

      <motion.section className="w-full overflow-hidden" {...fadeUp}>
        <CaseImage src="/comparators/hero.png" alt="Comparison tables — hero view" />
      </motion.section>

      <motion.section
        className="page-shell section-gap grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3 md:gap-y-8"
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div variants={itemReveal} className="md:col-span-3">
          <SectionLabel>(04) RESULTS</SectionLabel>
        </motion.div>
        {results.map((item, i) => (
          <motion.article key={i} variants={itemReveal} className="surface-card overflow-hidden p-0">
            <ResultCardMedia src={item.media?.src} alt={item.media?.alt} />
            <p className="p-8 heading-m text-[clamp(20px,2vw,28px)]">{item.text}</p>
          </motion.article>
        ))}
      </motion.section>

      <motion.section className="w-full overflow-hidden pb-16 md:pb-24" {...fadeUp}>
        <CaseImage src="/comparators/01.webp" alt="Comparison tables — detail view" />
      </motion.section>

      <CaseStudyFooterNav nextHref="/works/simulator" />
    </CaseStudyFrame>
  );
}
