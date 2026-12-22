import LoginForm from "./LoginForm";
import { BrandMark } from "../components/ui";

export const metadata = {
  title: "Enter password — Mariana Difini",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }) {
  const params = (await searchParams) || {};
  const from = typeof params.from === "string" ? params.from : "/";

  return (
    <div className="min-h-screen bg-bg text-text">
      <main className="page-shell flex min-h-screen w-full max-w-md flex-col justify-center py-16">
        <div className="space-y-10">
          <div className="space-y-3">
            <p className="label flex items-center gap-3">
              <BrandMark />
              ( Private )
            </p>
            <h1 className="display-l text-[clamp(32px,6vw,56px)]">
              This portfolio is password-protected
            </h1>
            <p className="body-m text-text-secondary">
              Enter the password to continue. If you don&apos;t have it, reach out at{" "}
              <a href="mailto:marianadifini@gmail.com" className="text-link">
                marianadifini@gmail.com
              </a>
              .
            </p>
          </div>

          <LoginForm from={from} />
        </div>
      </main>
    </div>
  );
}
