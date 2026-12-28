import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { FrameSequence } from "../../components/case-study/FrameSequence";
import { Lead } from "../../components/case-study/Lead";
import { Meta } from "../../components/case-study/Meta";
import { Row } from "../../components/case-study/Row";
import { ScaleSpread } from "../../components/case-study/ScaleSpread";
import { SectionHeader } from "../../components/case-study/SectionHeader";
import { Stat } from "../../components/case-study/Stat";
import { TokenBoard } from "../../components/case-study/TokenBoard";
import { Period } from "../../components/ui";
import styles from "./page.module.css";

const meta = [
  { label: "Role", value: "Product designer" },
  { label: "Scope", value: "Foundations, components, widgets" },
  { label: "Timeline", value: "Oct to Dec 2026" },
  { label: "Status", value: "Releases January 2027" },
];

const stats = [
  { value: "50", text: "component sets" },
  { value: "37", text: "color tokens, light and dark" },
  { value: "12", text: "text styles" },
];

const words = [
  {
    title: "“Base”, “Settings block”, “Hero Default”",
    text: "A module name and one line on what it’s for",
  },
  {
    title: "“H2”, shown only sometimes",
    text: "Always in the label: “Title (H2) Small”",
  },
  {
    title: "“+ Item”",
    text: "“+ Add card”, “Add new asset”, “Add tag”",
  },
];

const componentStates = [
  {
    src: "/case-studies/qontent-ds/states-regular.png",
    alt: "A sample of the kit in the Regular state: buttons, toggle, checkbox, chip, tab, market row, swatch, dropdown, comment input, navbar entry and language picker",
    label: "Regular",
  },
  {
    src: "/case-studies/qontent-ds/states-hover.png",
    alt: "The same kit in the Hover state",
    label: "Hover",
  },
  {
    src: "/case-studies/qontent-ds/states-pressed.png",
    alt: "The same kit in the Pressed state",
    label: "Pressed",
  },
  {
    src: "/case-studies/qontent-ds/states-focus.png",
    alt: "The same kit in the Focus state",
    label: "Focus",
  },
];

const anatomy = [
  {
    src: "/case-studies/qontent-ds/anatomy-1.png",
    alt: "Nine components on their own: label badge, badge, tab, dropdown, swatches, checkbox and extension row",
    label: "Components",
  },
  {
    src: "/case-studies/qontent-ds/anatomy-2.png",
    alt: "Those components assembled into sub-components: a header, a style block, tabs, a variation field and CTA checkboxes",
    label: "Sub-components",
  },
  {
    src: "/case-studies/qontent-ds/anatomy-3.png",
    alt: "The sub-components assembled into one side panel widget",
    label: "Widget",
  },
  {
    src: "/case-studies/qontent-ds/anatomy-4.png",
    alt: "The Edit page, built from the same widgets: page structure, live page and side panel",
    label: "Page",
  },
];

export default function QontentDesignSystemCaseStudy() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <p className={`label ${styles.draft}`}>Draft</p>
      <SiteHeader />
      <main>
        <section className={`page-shell ${styles.hero}`}>
          <div className={styles.heroInner}>
            <p className="label">Case study 02 · Qontent design system</p>
            <h1 className="display-l">
              A calm tool around a <em className="display-serif">loud</em> page
              <Period />
            </h1>
            <p className={`body-l ${styles.intro}`}>
              Qontent is Qonto’s in-house tool: CMS, CRM, DAM and more. I started to build its design system from scratch, starting with one page that will shape the rest
            </p>
            <div className={styles.metaRow}>
              {meta.map((item) => (
                <Meta key={item.label} label={item.label} value={item.value} />
              ))}
            </div>
          </div>
        </section>

        <div className={styles.panel}>
          <Image
            src="/case-studies/qontent-ds/hero-wall.png"
            alt="A wall of Qontent interface pieces: navigation, page structure, assets, a modal, buttons and the side panel"
            width={1392}
            height={840}
            priority
          />
        </div>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(01) From scratch">
              Built from scratch. One feature was the guidance.
            </SectionHeader>
            <Lead>
              The editor used to borrow the website’s components. I gave the tool a system of its own, with the Edit page as the MVP.
            </Lead>
            <div className={styles.stats}>
              {stats.map((item) => (
                <Stat key={item.value} value={item.value}>
                  {item.text}
                </Stat>
              ))}
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(02) Foundations">
              Each token has one job.
            </SectionHeader>
            <Lead>
              Slate steps back, indigo means “click me”. Every token has a light and a dark value.
            </Lead>
            <div className={styles.foundations}>
              <TokenBoard />
              <div className={styles.pair}>
                <article className={styles.foundation}>
                  <p className="label">Type · Small and tight for a dense tool</p>
                  <div className={styles.typeSample}>
                    <p className={styles.typeSection}>heading/section · 24/32</p>
                    <p className={styles.typeProminent}>body/prominent · 16/24</p>
                    <p className={styles.typeStandard}>body/standard · 14/20</p>
                    <p className={styles.typeCaption}>caption · 12/16</p>
                  </div>
                  <p className="body-m text-text-secondary">
                    Compact sizes keep panels tight.
                  </p>
                </article>
                <article className={styles.foundation}>
                  <p className="label">Radius 4 · 8 · 12 · 16 · full</p>
                  <div className={styles.radii}>
                    <span className={styles.radius} style={{ borderRadius: 4 }} />
                    <span className={styles.radius} style={{ borderRadius: 8 }} />
                    <span className={styles.radius} style={{ borderRadius: 12 }} />
                    <span className={styles.radius} style={{ borderRadius: 16 }} />
                    <span className={styles.radius} style={{ borderRadius: 40 }} />
                  </div>
                  <p className="body-m text-text-secondary">
                    Spacing from 2 to 48, on a 4-point grid.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(03) Components">
              Designed state by state.
            </SectionHeader>
            <Lead>A sample of the kit, from resting to focus.</Lead>
            <FrameSequence
              title="Component states"
              steps={componentStates}
              width={1016}
              height={540}
              dwell={1800}
            />
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(04) Anatomy">
              Small parts build big widgets.
            </SectionHeader>
            <Lead>
              Components make sub-components, sub-components make widgets, widgets make the page.
            </Lead>
            <FrameSequence
              title="From parts to page"
              steps={anatomy}
              width={1016}
              height={741}
              dwell={2700}
            />
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(05) Widgets">
              Complex tasks use familiar parts.
            </SectionHeader>
            <figure className={styles.widgetWide}>
              <Image
                src="/case-studies/qontent-ds/widget-language.png"
                alt="The language picker: market, language and action in three columns"
                width={1152}
                height={642}
              />
              <figcaption>
                <h3 className="heading-s">Language picker</h3>
                <p className="label">3 layouts · 40 row states</p>
              </figcaption>
            </figure>
            <div className={styles.widgets}>
              <figure className={styles.widget}>
                <Image
                  src="/case-studies/qontent-ds/widget-structure.png"
                  alt="The page structure panel, listing the modules on the page"
                  width={368}
                  height={520}
                />
                <figcaption>
                  <h3 className="heading-s">Page structure</h3>
                  <p className="label">5 states</p>
                </figcaption>
              </figure>
              <figure className={styles.widget}>
                <Image
                  src="/case-studies/qontent-ds/widget-nav.png"
                  alt="The website navigation, with Promo open"
                  width={368}
                  height={520}
                />
                <figcaption>
                  <h3 className="heading-s">Navigation</h3>
                  <p className="label">4 versions · 32 entry states</p>
                </figcaption>
              </figure>
              <figure className={styles.widget}>
                <Image
                  src="/case-studies/qontent-ds/widget-panel.png"
                  alt="The side panel for a selected module, with content and extensions"
                  width={368}
                  height={520}
                />
                <figcaption>
                  <h3 className="heading-s">Side panel</h3>
                  <p className="label">14 versions</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(06) Words">
              Words are part of the interface.
            </SectionHeader>
            <div>
              {words.map((item) => (
                <Row key={item.title} title={item.title}>
                  {item.text}
                </Row>
              ))}
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(07) Process">
              Design ran ahead, then froze.
            </SectionHeader>
            <Lead>
              I built the system while engineering worked on their first phase. Then the design froze, so the build started on a stable base.
            </Lead>
            <div className={styles.tracks}>
              <div className={styles.track}>
                <p className={`label-strong ${styles.trackLabel}`}>Design</p>
                <p className={`label-strong ${styles.pill} ${styles.subtle}`} style={{ width: 200 }}>
                  Prototype
                </p>
                <p className={`label-strong ${styles.pill} ${styles.inverse}`} style={{ width: 420 }}>
                  Foundations + components
                </p>
                <p className={`label-strong ${styles.pill} ${styles.accent}`} style={{ width: 120 }}>
                  Freeze
                </p>
              </div>
              <div className={styles.track}>
                <p className={`label-strong ${styles.trackLabel}`}>Engineering</p>
                <span className={styles.spacer} style={{ width: 200 }} />
                <p className={`label-strong ${styles.pill} ${styles.subtle}`} style={{ width: 420 }}>
                  Value engineering
                </p>
                <span className={styles.spacer} style={{ width: 120 }} />
                <p className={`label-strong ${styles.pill} ${styles.inverse}`} style={{ width: 228 }}>
                  Dev build
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(08) What’s next">
              The Edit page was the MVP. Now the rest.
            </SectionHeader>
            <Lead>Qontent is a huge tool. The same parts now move across it.</Lead>
            <ScaleSpread />
          </div>
        </section>

        <Link href="/works/qontent-revamp" className={styles.next}>
          <p className="label">Next case study →</p>
          <h2 className="display-l">
            From a form you fill in to a page you{" "}
            <em className="display-serif">shape</em>
            <Period />
          </h2>
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
