"use client";

import { useSquareToDot } from "@/hooks/useSquareToDot";
import {
  BrandMark,
  Dot,
  NavLink,
  Period,
  StatusPill,
} from "./ui";

export default function HomeHeader() {
  const ref = useSquareToDot();

  return (
    <header ref={ref} id="top" data-intro="pending" className="home-header">
      <nav data-intro-fade className="home-nav">
        <a href="#top" className="home-nav-brand">
          <BrandMark introDot />
          <span className="label-strong">Mariana Difini</span>
        </a>
        <div className="home-nav-links">
          <NavLink href="#works" index="01">
            Works
          </NavLink>
          <NavLink href="#info" index="02">
            Info
          </NavLink>
          <StatusPill introDot />
        </div>
      </nav>

      <h1 className="display-xl">
        <span data-intro-mask>
          <span>Mariana</span>
        </span>{" "}
        <span data-intro-mask>
          <span>
            <em className="display-serif">Difini</em>
          </span>
        </span>
        <Period intro />
      </h1>

      <div data-intro-fade className="home-intro">
        <div className="home-intro-copy">
          <p className="label-strong mb-6 flex items-center gap-3">
            <Dot introDot />
            Senior Product Designer · UX/UI
          </p>
          <p className="body-l">
            Self-taught, deeply curious, and focused on building thoughtful, scalable{" "}
            <span className="font-medium text-text">Fintech and SaaS products</span>. 6+ years
            designing B2B experiences — from discovery and friction mapping through QA.
          </p>
        </div>
        <dl className="home-meta">
          <div>
            <dt className="label">Focus</dt>
            <dd className="label-strong">Fintech · SaaS · B2B</dd>
          </div>
          <div>
            <dt className="label">Experience</dt>
            <dd className="label-strong">6+ years</dd>
          </div>
          <div>
            <dt className="label">Built with</dt>
            <dd className="label-strong">Next.js &amp; Cursor</dd>
          </div>
        </dl>
      </div>

      <div data-intro-fade className="home-bottom">
        <span className="label">(01) SELECTED WORK</span>
        <a href="#works" className="label">
          SCROLL ↓
        </a>
      </div>
    </header>
  );
}
