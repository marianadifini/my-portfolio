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
import { fadeUp, itemReveal, sectionStagger } from "../../components/motion";

const deliverables = [
  "Website Design",
  "UI/UX Design",
  "Product Design",
  "CMS Integration",
];

const approach = [
  {
    title: "Conversion mindset by default",
    body: "Each experience is designed with a conversion mindset — ensuring users quickly understand the value proposition, feel confident in their next step, and are guided toward meaningful actions without friction.",
  },
  {
    title: "System-level design thinking",
    body: "Beyond individual pages, I work at the system level, contributing to the evolution of design systems by identifying gaps, introducing new modules when needed, and ensuring scalability across markets and use cases while preserving consistency and core design principles.",
  },
  {
    title: "Visual storytelling for growth",
    body: "I also create custom UI illustrations and isometric visuals to support growth initiatives, translating complex concepts into clear, engaging visuals that improve comprehension and strengthen storytelling across acquisition funnels.",
  },
];

export default function GrowthDesignCaseStudy() {
  return (
    <CaseStudyFrame>
      <CaseStudyHero
        kicker="Fintech · Growth Design · 2025"
        title="Growth Design"
        client="Qonto"
        serifWord="Growth"
      />

      <CaseStudyIntro
        lead="I design and optimize high-impact landing pages and conversion tools across multiple websites, products, and markets. My work involve both Marketing and SEO-driven initiatives, always guided by clear user journeys, strong value communication, and measurable outcomes."
        meta={[
          { label: "Year", value: "2025" },
          { label: "Client", value: "Qonto" },
          { label: "Deliverables", value: deliverables.join(", ") },
        ]}
      />

      <motion.section className="w-full overflow-hidden" {...fadeUp}>
        <CaseImage src="/growth/02.webp" alt="Growth Design — main view" />
      </motion.section>

      <motion.section
        className="page-shell section-gap"
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        <motion.div variants={itemReveal} className="mb-12 md:mb-16">
          <div className="section-label">
            <span className="label">(01) GROWTH APPROACH</span>
          </div>
        </motion.div>
        <div className="grid gap-8 md:gap-10">
          {approach.map((item) => (
            <motion.article key={item.title} variants={itemReveal} className="surface-card">
              <h3 className="heading-m mb-4">{item.title}</h3>
              <p className="body-m measure text-text-secondary">{item.body}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section className="w-full overflow-hidden pb-16 md:pb-24" {...fadeUp}>
        <CaseImage src="/growth/03.webp" alt="Growth Design — detail view" />
      </motion.section>

      <CaseStudySection>
        <p className="body-l measure">
          This approach allows me to design experiences that are not only visually cohesive, but also
          adaptable, scalable, and optimized for growth across diverse products and audiences.
        </p>
      </CaseStudySection>

      <CaseStudyFooterNav nextHref="/works/company-name-generator" />
    </CaseStudyFrame>
  );
}
