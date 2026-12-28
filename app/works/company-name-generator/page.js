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
import { fadeUp } from "../../components/motion";

export default function CompanyNameGeneratorCaseStudy() {
  return (
    <CaseStudyFrame>
      <CaseStudyHero
        kicker="Fintech · AI Tool · 2025"
        title="AI Company Name Generator"
        client="Qonto"
        serifWord="Generator"
      />

      <CaseStudyIntro
        lead="The goal of this project was to design an AI-powered tool that helps users generate company names while driving high-quality company creation leads for Qonto."
        meta={[
          { label: "Year", value: "2025" },
          { label: "Client", value: "Qonto" },
          {
            label: "Deliverables",
            value: "Website Design, UI/UX Design, Product Design, CMS Integration",
          },
        ]}
      />

      <motion.section className="w-full overflow-hidden" {...fadeUp}>
        <CaseImage
          src="/name-generator/01.avif"
          alt="AI Company Name Generator — main view"
        />
      </motion.section>

      <CaseStudySection label="(01) PROBLEM STATEMENT">
        <div className="measure space-y-8">
          <p className="body-l text-text font-medium">
            How might we design an AI-powered company name generator that scales across hundreds of industries, drives qualified leads for Qonto, and remains intuitive and SEO-friendly for users?
          </p>
          <p className="body-m text-text-secondary">
            I collaborated with a cross-functional team including a Product Manager, SEO specialists, and a Developer to design a scalable system composed of a main landing page and hundreds of industry-specific child pages, all optimized for SEO performance.
          </p>
          <p className="body-m text-text-secondary">
            The primary UX challenge was enabling smooth navigation between the main page and the numerous child pages. To solve this, we structured the main page around key industries, using a clear and intuitive tagging system. Users could quickly explore broad categories or, if they belonged to a more niche industry, be guided to a dedicated child page offering a more tailored experience.
          </p>
          <p className="body-m text-text-secondary">
            This project balanced usability and SEO requirements, improving discoverability while maintaining a clear and intuitive user journey. The two-week timeline pushed us to work efficiently and launch hundreds of pages without compromising quality.
          </p>
        </div>
      </CaseStudySection>

      <motion.section className="w-full overflow-hidden pb-16 md:pb-24" {...fadeUp}>
        <CaseImage
          src="/name-generator/02.webp"
          alt="AI Company Name Generator — detail view"
        />
      </motion.section>

      <CaseStudyFooterNav nextHref="/works/ai-page-generator" />
    </CaseStudyFrame>
  );
}
