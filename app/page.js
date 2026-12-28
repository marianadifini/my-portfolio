"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import HomeHeader from "./components/HomeHeader";
import SiteFooter from "./components/SiteFooter";
import { Dot, SectionLabel, Tag } from "./components/ui";
import { fadeUp } from "./components/motion";
import { QontentRevampThumb } from "./components/thumbnails/QontentRevampThumb";
import { DesignSystemThumb } from "./components/thumbnails/DesignSystemThumb";
import { AiPageCreatorThumb } from "./components/thumbnails/AiPageCreatorThumb";

const projects = [
  {
    title: "Qontent Revamp",
    description: "Redesigning the editor behind qonto.com.",
    tags: ["Product design", "SaaS", "Usability testing"],
    image: "/case-studies/qontent/editor-default.webp",
    thumb: "qontent-revamp",
    href: "/works/qontent-revamp",
    published: false,
  },
  {
    title: "Qontent design system",
    description:
      "Qontent is Qonto’s in-house tool: CMS, CRM, DAM and more. I started to build its design system from scratch, starting with one page that will shape the rest",
    tags: ["Product design", "Design system"],
    image: "/case-studies/qontent-ds/placeholder.svg",
    thumb: "qontent-design-system",
    href: "/works/qontent-design-system",
    published: false,
  },
  {
    title: "Account Remuneration Simulator",
    category: "Fintech",
    year: "2025",
    image: "/simulator.png",
    href: "/works/simulator",
  },
  {
    title: "AI Page Creator",
    category: "AI · CMS",
    year: "2026",
    image: "/ai-page-generator-thumb.svg",
    thumb: "ai-page-creator",
    href: "/works/ai-page-generator",
  },
  {
    title: "Comparison Tables",
    category: "Fintech",
    year: "2025",
    image: "/comparators/hero.png",
    href: "/works/comparators-table",
  },
  {
    title: "Growth Design",
    category: "Various",
    year: "2022–2026",
    image: "/growth-design.png",
    href: "/works/growth-design",
  },
  {
    title: "AI Company Name Generator",
    category: "Fintech",
    year: "2024",
    image: "/company-name-generator.png",
    href: "/works/company-name-generator",
  },
];

const cursorCopy = {
  "view-project": { text: "View project", arrow: true },
  "view-more": { text: "View more", arrow: true },
  "contact-me": { text: "Contact me", arrow: true },
};

function CustomCursor() {
  const dotRef = useRef(null);
  const [label, setLabel] = useState(null);
  const rafRef = useRef(0);
  const pos = useRef({ x: -200, y: -200 });

  useEffect(() => {
    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    const apply = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = 0;
    };

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(apply);
      }
    };

    const onOver = (e) => {
      const target =
        e.target && e.target.closest
          ? e.target.closest("[data-cursor]")
          : null;
      if (target) {
        setLabel(target.getAttribute("data-cursor"));
      }
    };

    const onOut = (e) => {
      const target =
        e.target && e.target.closest
          ? e.target.closest("[data-cursor]")
          : null;
      if (!target) return;
      const next = e.relatedTarget;
      if (next && target.contains(next)) return;
      setLabel(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    window.addEventListener("blur", () => setLabel(null));

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined" || typeof window === "undefined") {
      return;
    }

    const sync = () => {
      const isFinePointer = !window.matchMedia("(pointer: coarse)").matches;
      const isMdUp = window.matchMedia("(min-width: 768px)").matches;
      if (label && isFinePointer && isMdUp) {
        document.body.classList.add("cursor-pill-active");
      } else {
        document.body.classList.remove("cursor-pill-active");
      }
    };

    sync();
    const mqMd = window.matchMedia("(min-width: 768px)");
    const mqPtr = window.matchMedia("(pointer: coarse)");
    mqMd.addEventListener("change", sync);
    mqPtr.addEventListener("change", sync);
    return () => {
      mqMd.removeEventListener("change", sync);
      mqPtr.removeEventListener("change", sync);
      document.body.classList.remove("cursor-pill-active");
    };
  }, [label]);

  const copy = label ? cursorCopy[label] : null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
    >
      <AnimatePresence>
        {copy ? (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border-strong bg-bg px-4 py-2 text-text"
          >
            <span className="label-strong">{copy.text}</span>
            {copy.arrow ? <span aria-hidden>→</span> : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ project, priority }) {
  const tags = project.tags || (project.category ? [project.category] : []);
  const inner = (
    <article className="work-card">
      <div className="work-card-media">
        {project.thumb === "qontent-revamp" ? (
          <QontentRevampThumb />
        ) : project.thumb === "qontent-design-system" ? (
          <DesignSystemThumb />
        ) : project.thumb === "ai-page-creator" ? (
          <AiPageCreatorThumb />
        ) : (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={priority}
          />
        )}
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-8">
        <h3 className="work-card-title heading-m">
          <span className="work-card-dot">
            <Dot />
          </span>
          {project.title}
        </h3>
        {project.description ? (
          <p className="body-m text-text-secondary">{project.description}</p>
        ) : null}
        <div className="flex flex-wrap items-center gap-3">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          {project.year ? <span className="label">{project.year}</span> : null}
        </div>
      </div>
    </article>
  );

  if (project.href) {
    return (
      <Link
        href={project.href}
        data-cursor="view-project"
        className="block md:cursor-none"
      >
        {inner}
      </Link>
    );
  }

  return inner;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <CustomCursor />
      <HomeHeader />

      <section id="works" className="page-shell section-gap">
        <motion.div className="space-y-10" {...fadeUp}>
          <div className="flex items-end justify-between gap-6">
            <div className="w-full">
              <SectionLabel>(01) SELECTED WORK</SectionLabel>
              <h2 className="heading-m mt-6">Selected work</h2>
            </div>
            <span className="label shrink-0">2022–2026</span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9">
            {projects
              .filter(
                (project) =>
                  project.published !== false ||
                  process.env.NODE_ENV !== "production",
              )
              .map((project, i) => (
                <ProjectCard key={project.title} project={project} priority={i === 0} />
              ))}
          </div>
        </motion.div>
      </section>

      <section id="info" className="page-shell section-gap">
        <motion.div className="space-y-10 md:space-y-14" {...fadeUp}>
          <SectionLabel>(02) WHO?</SectionLabel>

          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <div className="space-y-6">
              <p className="body-l measure">
                I&apos;m Mariana — a Senior Product Designer born in Brazil, based in Europe. I design B2B
                SaaS end-to-end: discovery, friction mapping, prototyping, and QA. Currently part of
                an ~80-person design org at Qonto. Previously, I built a design system from scratch at
                carbmee (climate-tech SaaS).
              </p>

              <details className="group border-t border-border pt-6">
                <summary
                  data-cursor="view-more"
                  className="flex list-none items-center justify-between gap-6 heading-m text-text cursor-pointer md:cursor-none"
                >
                  Stuff I&apos;m good at.
                  <span className="text-text-secondary transition group-open:rotate-45">+</span>
                </summary>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {[
                    "Product Design",
                    "Onboarding Flows",
                    "Conversion Optimisation",
                    "Design Systems",
                    "AI Prototyping",
                    "Design QA",
                  ].map((x) => (
                    <li key={x}>
                      <Tag>{x}</Tag>
                    </li>
                  ))}
                </ul>
              </details>

              <details className="group border-t border-border pt-6">
                <summary
                  data-cursor="view-more"
                  className="flex list-none items-center justify-between gap-6 heading-m text-text cursor-pointer md:cursor-none"
                >
                  Stuff I&apos;m still working on.
                  <span className="text-text-secondary transition group-open:rotate-45">+</span>
                </summary>
                <ul className="mt-5 border-t border-border">
                  {[
                    "Accepting that Figma files are never truly done",
                    "German (the language)",
                    "Saying no to new side projects",
                    "Pretending I don't have opinions in stakeholder reviews",
                  ].map((x) => (
                    <li
                      key={x}
                      className="flex items-center gap-3 border-b border-border py-3 body-m text-text-secondary"
                    >
                      <span className="text-text-secondary">→</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </div>

            <div className="overflow-hidden rounded-[var(--radius-sm)] bg-bg-subtle">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/profile-photo.jpeg"
                  alt="Mariana Difini"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div className="mt-20 md:mt-28" {...fadeUp}>
          <SectionLabel>(03) EXPERIENCE</SectionLabel>
          <div className="mt-10 space-y-10 border-l border-border pl-8 md:mt-12 md:space-y-12 md:pl-12">
            {[
              {
                title: "Senior Product Designer · Qonto — European Neobank",
                time: "Jun 2023 – Present",
                body: "Led end-to-end UX/UI design for a high-traffic B2B product. Improved sign-up funnel conversion through user research and A/B testing. Scaled design system components across an ~80-person design organisation. Collaborated cross-functionally with PMs, engineers, and brand designers.",
              },
              {
                title: "UX/Visual Designer · carbmee — Global Climate-Tech SaaS",
                time: "Feb 2022 – Apr 2023",
                body: "Designed complex onboarding UX and scenario-builder flows for an emissions-tracking platform. Built and owned the design system from scratch. Ran UX audits and usability testing.",
              },
              {
                title: "Visual Designer · Freelance — Multiple Clients",
                time: "2018 – 2022",
                body: "Delivered branding, web, and campaign design. Created landing pages for events and product launches. Ran A/B tests to improve conversion rates.",
              },
            ].map((item) => (
              <div key={item.title} className="relative">
                <div className="absolute -left-[2.02rem] top-1.5 md:-left-[2.88rem]">
                  <Dot />
                </div>
                <h4 className="label-strong">{item.title}</h4>
                <p className="label mt-2">{item.time}</p>
                <p className="body-m measure mt-4 text-text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="mt-20 md:mt-28" {...fadeUp}>
          <SectionLabel>(04) CONTACT</SectionLabel>
          <a
            data-cursor="contact-me"
            className="text-link mt-8 inline-block heading-m md:cursor-none"
            href="mailto:marianadifini@gmail.com"
          >
            marianadifini@gmail.com
          </a>
          <p className="label mt-6">Based in Europe · Open to remote/hybrid</p>
        </motion.div>
      </section>

      <SiteFooter />
    </div>
  );
}
