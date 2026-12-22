import Image from "next/image";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { Meta } from "../../components/case-study/Meta";
import { Period } from "../../components/ui";
import styles from "./page.module.css";

const meta = [
  { label: "Role", value: "Product Designer" },
  { label: "Team", value: "1 PM, 2 engineers, 1 designer, 1 external UX writer" },
  { label: "Timeline", value: "Sept 2026 to Jan 2027" },
  { label: "Status", value: "Releases January 2027" },
];

export default function QontentRevampCaseStudy() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <p className={`label ${styles.draft}`}>Draft</p>
      <SiteHeader />
      <main>
        <section className={`page-shell ${styles.hero}`}>
          <div className={styles.heroInner}>
            <p className="label">Case study · Qontent Revamp</p>
            <h1 className="display-l">
              From a form you fill in to a page you{" "}
              <em className="display-serif">shape</em>
              <Period />
            </h1>
            <p className={`body-l ${styles.intro}`}>
              Qontent is the in-house CMS behind qonto.com. I turned its Edit page from a form into a visual editor.
            </p>
            <div className={styles.metaRow}>
              {meta.map((item) => (
                <Meta key={item.label} label={item.label} value={item.value} />
              ))}
            </div>
          </div>
        </section>

        <div className={styles.panel}>
          <div className={styles.screen}>
            <Image
              src="/case-studies/qontent/editor-default.webp"
              alt="The new visual editor: page structure on the left, live page in the middle, settings on the right"
              width={1288}
              height={776}
              priority
            />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
