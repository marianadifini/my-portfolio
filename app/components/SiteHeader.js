"use client";

import Link from "next/link";
import { BrandMark, NavLink, StatusPill } from "./ui";

export default function SiteHeader() {
  return (
    <header className="home-nav page-shell" style={{ paddingTop: 48, paddingBottom: 24 }}>
      <Link href="/" className="home-nav-brand">
        <BrandMark />
        <span className="label-strong">Mariana Difini</span>
      </Link>
      <nav className="home-nav-links">
        <NavLink href="/#works" index="01">
          Works
        </NavLink>
        <NavLink href="/#info" index="02">
          Info
        </NavLink>
        <StatusPill />
      </nav>
    </header>
  );
}
