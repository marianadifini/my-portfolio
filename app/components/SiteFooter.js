import { BrandMark, NavLink, Period } from "./ui";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="mx-auto flex w-full max-w-[var(--content-max)] flex-col gap-12">
        <p className="display-l">
          Based in Europe · Open to remote/hybrid
          <Period />
        </p>
        <nav className="flex flex-wrap gap-8">
          <NavLink href="mailto:marianadifini@gmail.com" index="01">
            marianadifini@gmail.com
          </NavLink>
          <NavLink href="/#works" index="02">
            Works
          </NavLink>
          <NavLink href="/#info" index="03">
            Info
          </NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <BrandMark />
          <span className="label">© {new Date().getFullYear()} Mariana Difini</span>
        </div>
      </div>
    </footer>
  );
}
