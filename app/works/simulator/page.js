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
import { itemReveal, sectionStagger } from "../../components/motion";

const deliverables = [
  "Website Design",
  "UI/UX Design",
  "Product Design",
  "CMS Integration",
];

const keyUxDecisions = [
  {
    title: "Calculator-Like Interaction",
    body: "Inputs are placed directly next to results, creating a fast, familiar interaction pattern that feels reliable and reassuring.",
    media: {
      src: "/simulator/1.png",
      alt: "Calculator-like simulator layout with inputs beside results",
    },
  },
  {
    title: "Earnings before features",
    body: "Users care about results, not rates. Monthly and yearly earnings are shown before plan details so users can easily understand the amount.",
    media: {
      src: "/simulator/2.png",
      alt: "Earnings shown before plan feature details",
    },
  },
  {
    title: "Boosted Rate as a Clear Incentive",
    body: "The 4% boosted rate for the first two months is clearly highlighted and labeled, preventing misleading expectations.",
    media: {
      src: "/simulator/3.png",
      alt: "Boosted rate callout and labeling",
    },
  },
  {
    title: "Effortless Plan Comparison",
    body: "Each plan exposes: interest rate, monthly earnings, and cap. This allows users to scan and compare without reading dense explanations.",
    media: {
      src: "/simulator/4.png",
      alt: "Plan comparison with rate, earnings, and cap",
    },
  },
  {
    title: "Acquisition Boost",
    body: "The Basic plan doesn’t include Account Remuneration, so we block the results to give users a reason to choose higher plans.",
    media: {
      src: "/simulator/5.png",
      alt: "Basic plan blocked state driving upgrade",
    },
  },
];

const impactMetrics = [
  "+18–25% increase in higher-tier plan selection at signup",
  "–30% time to decision (from landing to CTA click)",
  "Increased interaction with the deposit slider",
];

function UxDecisionMedia({ src, alt }) {
  if (!src) {
    return (
      <div className="flex h-[474px] w-full items-center justify-center bg-bg-subtle text-center">
        <p className="label">
          Add <code>simulator-ux/</code>
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-[474px] w-full items-center justify-center overflow-hidden bg-bg-subtle">
      <img
        src={src}
        alt={alt || ""}
        className="h-full w-full object-contain object-center"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export default function SimulatorCaseStudy() {
  return (
    <CaseStudyFrame>
      <CaseStudyHero
        kicker="Fintech · UI/UX Design · 2025"
        title="Account Remuneration Simulator"
        client="Qonto"
        serifWord="Simulator"
      />

      <CaseStudyIntro
        lead="The Account Remuneration Simulator was designed to give freelancers and small businesses a clear and transparent way to understand how much they can earn with the new remuneration offer, turning complex financial information into an intuitive and actionable experience."
        meta={[
          { label: "Year", value: "2025" },
          { label: "Client", value: "Qonto" },
          { label: "Deliverables", value: deliverables.join(", ") },
        ]}
      />

      <CaseStudySection label="(01) CHALLENGE">
        <div className="measure space-y-8">
          <p className="label">Design Challenge</p>
          <p className="body-l text-text font-medium">
            How can we make remuneration instantly understandable and motivate users to choose
            higher-value plans when opening an account?
          </p>
        </div>
      </CaseStudySection>

      <section className="page-shell section-gap">
        <motion.div
          className="flex w-full flex-col items-start gap-16"
          variants={sectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <motion.div variants={itemReveal} className="w-full">
            <div className="mb-12 md:mb-16">
              <SectionTitleReplacement />
            </div>
          </motion.div>
          <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-14 md:gap-y-16">
            {keyUxDecisions.map((item) => (
              <motion.article
                key={item.title}
                variants={itemReveal}
                className="flex w-full flex-col gap-6"
              >
                <UxDecisionMedia src={item.media?.src} alt={item.media?.alt} />
                <div className="space-y-3">
                  <h3 className="heading-m">{item.title}</h3>
                  <p className="body-m measure text-text-secondary">{item.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <motion.section className="w-full overflow-hidden" {...{}}>
        <CaseImage
          src="/simulator/detail.png"
          alt="Account Remuneration Simulator — mobile phone mockup"
        />
      </motion.section>

      <CaseStudySection label="(03) IMPACT & METRICS">
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {impactMetrics.map((text, i) => (
            <p key={i} className="surface-card heading-m text-[clamp(22px,2vw,28px)]">
              {text}
            </p>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudyFooterNav nextHref="/#works" />
    </CaseStudyFrame>
  );
}

function SectionTitleReplacement() {
  return (
    <div className="section-label">
      <span className="label">(02) KEY UX DECISIONS</span>
    </div>
  );
}
