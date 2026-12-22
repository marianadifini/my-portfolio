import Link from "next/link";

export function BrandMark({ introDot = false }) {
  return (
    <span
      className="brand-mark"
      aria-hidden="true"
      {...(introDot ? { "data-intro-dot": "" } : {})}
    />
  );
}

export function Period({ intro = false }) {
  return (
    <span
      className="period"
      aria-hidden="true"
      {...(intro ? { "data-intro-period": "" } : {})}
    />
  );
}

export function Dot({ introDot = false }) {
  return (
    <span
      className="dot"
      aria-hidden="true"
      {...(introDot ? { "data-intro-dot": "" } : {})}
    />
  );
}

export function StatusPill({ children = "Open to new projects", introDot = false }) {
  return (
    <span className="status-pill">
      <Dot introDot={introDot} />
      <span className="label-strong">{children}</span>
    </span>
  );
}

export function Tag({ children }) {
  return <span className="tag label">{children}</span>;
}

export function NavLink({ href, index, children, current = false }) {
  const className = `nav-link${current ? " is-active" : ""}`;
  const content = (
    <>
      {index ? <span className="nav-index label">{index}</span> : null}
      <span className="nav-label label-strong">{children}</span>
    </>
  );

  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={className} aria-current={current ? "page" : undefined}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={className} aria-current={current ? "page" : undefined}>
      {content}
    </a>
  );
}

export function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span className="label">{children}</span>
    </div>
  );
}

export function MetaItem({ label, value }) {
  return (
    <div>
      <dt className="label">{label}</dt>
      <dd className="label-strong">{value}</dd>
    </div>
  );
}
