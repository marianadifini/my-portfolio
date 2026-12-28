"use client";

import { motion } from "framer-motion";
import Prototype from "./Prototype";
import {
  CaseStudyFooterNav,
  CaseStudyFrame,
  CaseStudyHero,
  CaseStudyIntro,
  CaseStudySection,
} from "../../components/CaseStudyChrome";
import { SectionLabel, Tag } from "../../components/ui";
import { fadeUp, itemReveal, sectionStagger } from "../../components/motion";

const deliverables = [
  "UX Research",
  "Conversational UI",
  "AI System Design",
  "CMS Integration",
];

const problems = [
  {
    n: "01",
    title: "Brand compliance failures",
    body: "Stakeholders had the correct modules, but had a hard time telling the story properly. Choosing wrong modules for the page, not adding CTAs when necessary or choosing assets that didn't fit was only some of the problems",
  },
  {
    n: "02",
    title: "Design as a bottleneck",
    body: "We had a funnel where a designer needs to approve the page, but that was creating a lot of extra work, since every page had small issues. Creating a backlog that slowed go-to-market velocity for marketing and growth initiatives across multiple markets.",
  },
  {
    n: "03",
    title: "Rework as the default",
    body: "Every page needed to go trough a Designer, that would spend a big part of their day re-working the page, or contacting different stakeholders to make changes on the page.",
  },
];

const discovery = [
  {
    title: "CMS Audit",
    body: "Reviewed 80+ stakeholder-created pages across markets. Found that the majority had at least one design system violation — most commonly incorrect section usage and assets.",
  },
  {
    title: "Stakeholder Interviews",
    body: "Spoke with partnership managers, SEO leads, and product managers across three markets. The friction wasn't laziness — it was a genuine lack of visibility into what \u201Ccorrect\u201D actually looked like in practice.",
  },
  {
    title: "Design Review Logs",
    body: "Six months of review data showed a consistent pattern: the same types of mistakes, repeated across teams, with no feedback loop to prevent recurrence. The system had no memory of its own failures.",
  },
];

const processSteps = [
  {
    n: "01",
    title: "Reframing",
    body: "The initial thought was \u201Cimprove the CMS onboarding.\u201D But the audit told a different story — this wasn't an onboarding problem, it was a system problem. Stakeholders weren't failing because they didn't understand the tool. They were failing because the tool gave them too much freedom without enough guidance.",
    aside:
      "Reframing from a UX task to a system design problem changed everything. It opened the door to an AI-driven solution that wouldn't have been visible through a narrower lens.",
  },
  {
    n: "02",
    title: "Mapping the stakeholder landscape",
    body: "Three distinct user types emerged — each with different motivations and different tolerance for complexity. Partnership managers needed speed and autonomy. SEO leads needed structured, keyword-aware templates. Product managers needed to launch without full design cycles. Designing for one \u201Cnon-designer user\u201D would have produced a mediocre tool. Designing for three distinct contexts — with shared infrastructure — produced something specific enough to actually work.",
  },
  {
    n: "03",
    title: "Exploring directions",
    body: "Before landing on conversational AI, We analyzed the current situation and the new possibility on: flexibility, compliance guarantee, learning curve, and maintenance overhead.",
    concepts: [
      {
        label: "Current situation",
        name: "Block Builder/Templates",
        description:
          "Visual editor with pre-approved component library. Or stakeholders select a template and fill structured fields.",
        verdict:
          "High learning curve. Still allows invalid combinations. And requires ongoing Maintance",
        selected: false,
      },
      {
        label: "New solution",
        name: "Conversational AI",
        description:
          "An AI assistant guides users through a natural conversation, then generates a compliant page using real design system components.",
        verdict: "Flexible. Scales without maintenance. Handles ambiguity.",
        selected: true,
      },
    ],
  },
  {
    n: "04",
    title: "Designing the conversation — and its limits",
    body: "Choosing conversational AI was the easy part. Designing what it actually says — and when — took significantly longer. The conversation had to be short enough to feel effortless, structured enough to produce reliable output, and smart enough to know when to stop and ask the human for something it couldn't decide alone. The most important design work was invisible: deciding what the AI was and wasn't allowed to do. It could propose structures, suggest copy, and validate compliance. It couldn't invent components, confirm unverified data, or proceed without flagging missing assets.",
    aside:
      "Every chip, every branching question, every alert is a design decision about where human judgment is irreplaceable. The UI is not decoration — it's the guardrail.",
  },
];

const failureModesLeft = [
  {
    title: "Hallucinated components",
    problem: "The AI invents a block that doesn't exist in the design system.",
    fix: "Output constrained to a closed list of valid component IDs. The AI can only select, not invent.",
  },
  {
    title: "Generic AI copy tone",
    problem: "Output sounds nothing like Qonto's voice.",
    fix: "Few-shot examples of real Qonto copy embedded in the system prompt establish tone before any generation.",
  },
  {
    title: "Confident but wrong",
    problem: "The AI presents unverified competitor data as fact.",
    fix: "Comparator flow surfaces a verification requirement. The AI cannot proceed without human confirmation of data.",
  },
];

const failureModesRight = [
  {
    title: "Context drift",
    problem: "In longer conversations, the AI forgets early constraints.",
    fix: "Key design system constraints re-injected into every prompt turn, not just the first message.",
  },
  {
    title: "Misread intent",
    problem: "The AI builds the wrong page type because the user's description was ambiguous.",
    fix: "Onboarding forces explicit page type selection before any generation. Intent is declared, not inferred.",
  },
  {
    title: "Over-generation",
    problem: "The AI produces too many blocks.",
    fix: "Maximum block counts per page type enforced at the prompt level. Structure is bounded, not open-ended.",
  },
];

const keyDecisions = [
  {
    n: "01",
    title: "Conversation over form",
    body: [
      "The first instinct was a form-based template picker — familiar, safe, fast to build. The problem was that forms require users to know what they want before they start. Most stakeholders didn't know what a good page structure looked like. They knew what outcome they needed.",
      "A conversation meets users where they are. It asks what it needs to know, in the order it needs to know it. The shift from form to conversation is a shift in where the design knowledge lives — from the user to the system.",
    ],
  },
  {
    n: "02",
    title: "The asset check as a design moment",
    body: [
      "Product launch pages require assets that the AI can't generate and that need to come from the Brand team. The easy solution was to let users proceed and add assets later. The right solution was to surface this friction deliberately.",
      "The asset check isn't a warning — it's a checkpoint that protects the Brand team's work and gives stakeholders a clear, actionable path. Designing friction in the right place creates faster outcomes than removing friction everywhere.",
    ],
  },
  {
    n: "03",
    title: "Copy as a first-class output",
    body: [
      "Most CMS tools treat copy as the user's problem. This creates a second bottleneck immediately after the first: stakeholders who know what page they want but don't know how to phrase it in Qonto's voice.",
      "The AI's copy suggestions aren't autocomplete — they're a grounded starting position. The defaults are always on-brand. Nobody starts from nothing.",
    ],
  },
  {
    n: "04",
    title: "Compliance as infrastructure, not review",
    body: [
      "The existing process made compliance the design team's responsibility — a review step at the end of every request. This didn't scale, and it solved the wrong problem: catching mistakes after they were made rather than preventing them from happening.",
      "The result: design review became the exception, not the rule. Reserved for genuinely novel pages — not for every co-marketing landing page that follows a pattern the AI already knows.",
    ],
  },
];

const reflections = [
  {
    title: "What I'd do differently",
    body: "The onboarding type-selection is the right constraint for known pages — but it creates a hard wall for anything that doesn't fit a category. The more honest version of this tool would let ambiguity into the conversation earlier, and let the AI ask clarifying questions rather than forcing a declaration upfront.",
  },
  {
    title: "What surprised me",
    body: "The most contentious decisions weren't about the AI — they were about process ownership. Who decides when a page is \u201Cgood enough\u201D? Who maintains the system prompt as the design system evolves? Designing the governance model was harder than designing the tool.",
  },
  {
    title: "On designing with AI",
    body: "The instinct when using AI in a design tool is to let it do more. The discipline was knowing where to hold back. Every place the AI makes a decision without a human checkpoint is a place where mistakes scale. The best AI-powered tools aren't the ones that automate the most — they're the ones that automate the right things.",
  },
  {
    title: "On starting without a brief",
    body: "This project started without a defined scope or a named problem. The signal was just friction — things that were slow, things that broke, things nobody had formally complained about yet. Learning to find the real problem underneath the surface one was the most useful thing this project developed.",
  },
];

function PullQuote({ quote, attribution }) {
  return (
    <motion.figure className="mx-auto w-full border border-border bg-bg-subtle p-8 md:p-12" {...fadeUp}>
      <blockquote className="heading-m">&ldquo;{quote}&rdquo;</blockquote>
      {attribution ? <figcaption className="label mt-6">{attribution}</figcaption> : null}
    </motion.figure>
  );
}

function FailureModeCard({ title, rows }) {
  return (
    <motion.article variants={itemReveal} className="surface-card">
      <h3 className="heading-m mb-6">{title}</h3>
      <ul className="space-y-6">
        {rows.map((row) => (
          <li key={row.title} className="flex gap-4 border-t border-border pt-6 first:border-t-0 first:pt-0">
            <span className="pt-0.5 text-text-secondary">→</span>
            <div className="space-y-2">
              <p className="label-strong">{row.title}</p>
              <p className="body-m text-text-secondary">{row.problem}</p>
              <p className="body-m">
                <span className="label mr-2">Fix</span>
                {row.fix}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function AiPageGeneratorCaseStudy() {
  return (
    <CaseStudyFrame>
      <CaseStudyHero
        kicker="AI · Product Design · CMS · 2026"
        title="AI Page Creator"
        client="Qonto"
        serifWord="Creator"
      />

      <CaseStudyIntro
        lead="Qonto's CMS was being used by teams who moved fast and thought in outcomes, not design systems. The pages they built were almost right — which is worse than obviously wrong. This project was about closing that gap without making the design team the solution."
        meta={[
          { label: "Year", value: "2026" },
          { label: "Client", value: "Qonto" },
          { label: "Role", value: "Senior Product designer" },
          { label: "Deliverables", value: deliverables.join(", ") },
          {
            label: "Status",
            value:
              "In progress — currently being validated with SEO, Content, Development, and Brand teams.",
          },
        ]}
      />

      <CaseStudySection label="(01) PROBLEM">
        <p className="body-l measure mb-14 md:mb-20">
          The design team was a bottleneck they hadn&apos;t designed themselves into. The CMS gave
          stakeholders full freedom, without enough guidance. The result was predictable.
        </p>
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
          {problems.map((item) => (
            <article key={item.n} className="surface-card">
              <span className="label mb-6 block">{item.n}</span>
              <h3 className="heading-m mb-4">{item.title}</h3>
              <p className="body-m text-text-secondary">{item.body}</p>
            </article>
          ))}
        </div>
      </CaseStudySection>

      <motion.section className="page-shell" {...fadeUp}>
        <figure className="mx-auto max-w-[1024px] overflow-hidden border border-border p-2 md:p-3">
          <img
            src="/current-situation-before-ai.svg"
            alt="Before and after comparison of stakeholder-generated pages — pre-AI templates vs. AI-generated compliant output"
            className="mx-auto block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </motion.section>

      <section className="page-shell mt-16 md:mt-24">
        <PullQuote
          quote="I spend more time chasing the design team than building the actual partnership."
          attribution="Partnership Manager, Qonto · User interview"
        />
      </section>

      <CaseStudySection label="(02) DISCOVERY">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {discovery.map((item) => (
            <article key={item.title} className="surface-card">
              <h3 className="heading-m mb-4">{item.title}</h3>
              <p className="body-m text-text-secondary">{item.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 border border-border bg-bg-subtle p-8 md:mt-20 md:p-12">
          <p className="label mb-5">How Might We</p>
          <p className="heading-m max-w-4xl">
            How might we give non-designer stakeholders the freedom to build pages fast — while
            ensuring every output is automatically compliant with Qonto&apos;s design system?
          </p>
        </div>
      </CaseStudySection>

      <CaseStudySection label="(03) PROCESS">
        <ol className="space-y-16 md:space-y-20">
          {processSteps.map((step) => (
            <li
              key={step.n}
              className="grid grid-cols-1 gap-6 border-t border-border pt-10 md:grid-cols-[120px_1fr] md:gap-12 md:pt-12"
            >
              <span className="label">{step.n}</span>
              <div className="space-y-6">
                <h3 className="heading-m">{step.title}</h3>
                <p className="body-m measure text-text-secondary">{step.body}</p>
                {step.aside ? (
                  <aside className="measure border-l border-border-strong pl-5 body-m text-text-secondary">
                    {step.aside}
                  </aside>
                ) : null}
                {step.concepts ? (
                  <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                    {step.concepts.map((concept) => (
                      <article
                        key={concept.name}
                        className={`flex flex-col border p-6 md:p-7 ${
                          concept.selected ? "border-border-strong bg-bg-subtle" : "border-border"
                        }`}
                      >
                        <div className="mb-5 flex items-center justify-between gap-3">
                          <span className="label">{concept.label}</span>
                          {concept.selected ? <Tag>Selected</Tag> : null}
                        </div>
                        <h4 className="heading-m mb-3 text-[clamp(22px,2vw,28px)]">{concept.name}</h4>
                        <p className="body-m mb-5 text-text-secondary">{concept.description}</p>
                        <p className="mt-auto body-m text-text-secondary">{concept.verdict}</p>
                      </article>
                    ))}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </CaseStudySection>

      <motion.section className="page-shell" {...fadeUp}>
        <figure className="mx-auto max-w-[1440px] overflow-hidden border border-border p-2 md:p-3">
          <img
            src="/ai-schema-conversational-page-creator.svg"
            alt="AI system architecture diagram — how user input, design system constraints, and content guidelines flow through the model"
            className="mx-auto block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </motion.section>

      <CaseStudySection label="(04) DESIGNING FOR AI BEHAVIOUR">
        <p className="body-l measure mb-14 md:mb-20">
          Choosing AI was the straightforward part. The harder question was: what happens when
          it&apos;s wrong? These are the failure modes that shaped every decision in this project —
          and the design response to each.
        </p>
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
          variants={sectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <FailureModeCard title="Failure modes" rows={failureModesLeft} />
          <FailureModeCard title="Failure modes" rows={failureModesRight} />
        </motion.div>
      </CaseStudySection>

      <section className="page-shell">
        <PullQuote
          quote="The conversation is not free-form by accident. Every constraint is a design decision. The AI can produce output without them — the question is whether that output is safe to publish."
          attribution="Design rationale"
        />
      </section>

      <CaseStudySection label="(05) PROTOTYPE">
        <p className="label mb-4">Interactive Prototype</p>
        <p className="body-m measure mb-10 text-text-secondary md:mb-14">
          The prototype demonstrates the full end-to-end flow. Select the Product Launch page
          type on the onboarding step and follow the suggestions to experience the full journey.
          This prototype was rebuilt to hide key company information.
        </p>
        <Prototype />
      </CaseStudySection>

      <CaseStudySection label="(06) KEY DESIGN DECISIONS">
        <ol className="space-y-14 md:space-y-20">
          {keyDecisions.map((item) => (
            <li
              key={item.n}
              className="grid grid-cols-1 gap-6 border-t border-border pt-10 md:grid-cols-[260px_1fr] md:gap-12 md:pt-12"
            >
              <div className="flex flex-col gap-3">
                <span className="label">{item.n}</span>
                <h3 className="heading-m">{item.title}</h3>
              </div>
              <div className="space-y-5">
                {item.body.map((para, i) => (
                  <p key={i} className="body-m measure text-text-secondary">
                    {para}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </CaseStudySection>

      <motion.section
        className="page-shell section-gap grid grid-cols-1 gap-8 md:grid-cols-2"
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div variants={itemReveal} className="md:col-span-2">
          <SectionLabel>(07) REFLECTION</SectionLabel>
        </motion.div>
        {reflections.map((item) => (
          <motion.article key={item.title} variants={itemReveal} className="surface-card">
            <h3 className="heading-m mb-5">{item.title}</h3>
            <p className="body-m text-text-secondary">{item.body}</p>
          </motion.article>
        ))}
      </motion.section>

      <CaseStudyFooterNav nextHref="/#works" />
    </CaseStudyFrame>
  );
}
