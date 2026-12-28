import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { BeforeAfter } from "../../components/case-study/BeforeAfter";
import { Card } from "../../components/case-study/Card";
import { Lead } from "../../components/case-study/Lead";
import { Meta } from "../../components/case-study/Meta";
import { Note } from "../../components/case-study/Note";
import { Row } from "../../components/case-study/Row";
import { SectionHeader } from "../../components/case-study/SectionHeader";
import { Stat } from "../../components/case-study/Stat";
import { Walkthrough } from "../../components/case-study/Walkthrough";
import {
  addModule,
  editButton,
  publish,
  reviewTogether,
  translate,
} from "../../components/case-study/walkthroughs";
import { Period } from "../../components/ui";
import styles from "./page.module.css";

const meta = [
  { label: "Role", value: "Product Designer" },
  { label: "Team", value: "1 PM, 2 engineers, 1 designer, 1 external UX writer" },
  { label: "Timeline", value: "Sept 2026 to Jan 2027" },
  { label: "Status", value: "Releases January 2027" },
];

const problems = [
  { n: "01", title: "No live preview" },
  { n: "02", title: "Overwhelming settings" },
  { n: "03", title: "Every field looked alike" },
  { n: "04", title: "Hidden actions" },
  { n: "05", title: "No clear way to add" },
  { n: "06", title: "Uncertainty about language" },
  { n: "07", title: "Inconsistent wording" },
];

const users = [
  {
    label: "Newcomers",
    title: "They need guidance",
    text: "Results should be clear",
  },
  {
    label: "Occasional authors",
    title: "They need certainty",
    text: "The states and labels should be clear",
  },
  {
    label: "Power users",
    title: "They need speed",
    text: "Fewer clicks",
  },
];

const process = [
  {
    when: "Before Sept 21",
    phase: "Prepare",
    text: "Audit, pain points and benchmarks.",
  },
  {
    when: "Sept 21–22",
    phase: "Workshop",
    text: "One direction was taken.",
  },
  {
    when: "Sept 23–25",
    phase: "Scope",
    text: "Every feature was mapped and scoped",
  },
  {
    when: "Sept 28 → Oct",
    phase: "Design",
    text: "AI-powered prototype",
  },
  {
    when: "Oct 12–13",
    phase: "Test",
    text: "Seven prototype interviews.",
  },
  {
    when: "Oct → Nov",
    phase: "Design iterations and build",
    text: "Design system built, then design freeze.",
  },
  {
    when: "Nov → Dec",
    phase: "Build",
    text: "Dev build",
  },
];

const zones = [
  { label: "1 · Top bar", text: "What is this page, and is it live?" },
  { label: "2 · Page structure", text: "Where am I on the page?" },
  { label: "3 · Canvas", text: "What will ship?" },
  { label: "4 · Contextual panel", text: "How do I change this?" },
];

const tradeoffs = [
  {
    title: "Not everything is doable on the Live preview",
    text: "Some settings and tasks will happen only on the right panel",
  },
  {
    title: "The core modules first, over every module at once",
    text: "Old modules are labeled as Legacy and edited in the old editor",
  },
  {
    title: "Flag deprecated sections, over force-migrating them",
    text: "A plain sentence instead of a disabled field.",
  },
];

const stats = [
  { value: "7/7", text: "positive about the new editor" },
  { value: "0", text: "blocked on a core task" },
  { value: "4", text: "concepts explored" },
  { value: "16", text: "weeks to release" },
];

const quotes = [
  { label: "Newcomer", text: "“I really like it, it’s brilliant.”" },
  { label: "Power user", text: "“Works way better than the current one.”" },
  { label: "Occasional author", text: "“Seems pretty easy to use.”" },
];

const learnings = [
  {
    title: "Test before the expensive part",
    text: "Seven honest sessions, before the live preview was built.",
  },
  {
    title: "Words are interface",
    text: "Half the friction in tests was a label, not a layout.",
  },
  {
    title: "Next: measure it",
    text: "No usage data yet. Next: compare lead time and satisfaction with the old page.",
  },
];

function QuoteCard({ label, text }) {
  return (
    <figure className={styles.quote}>
      <figcaption className="label">{label}</figcaption>
      <blockquote className="heading-s">{text}</blockquote>
    </figure>
  );
}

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

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(01) Context">
              Authors were filling in a form, blind.
            </SectionHeader>
            <Lead>
              Every page of qonto.com goes through this editor. My audit found seven main problems.
            </Lead>
            <div className={styles.problems}>
              {problems.map((item) => (
                <Card key={item.n} label={item.n} title={item.title} />
              ))}
            </div>
            <div className={styles.cause}>
              <p className="label">The root cause</p>
              <p className={`heading-m ${styles.causeText}`}>
                The first problem drives the rest: without a preview, everything needs explaining.
              </p>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(02) Users">Three types of authors.</SectionHeader>
            <div className={styles.grid3}>
              {users.map((item) => (
                <Card key={item.label} label={item.label} title={item.title}>
                  {item.text}
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={`${styles.stack} ${styles.process}`}>
            <SectionHeader label="(03) Process">
              Sixteen weeks from pain points to release.
            </SectionHeader>
            <div className={styles.timelineBlock}>
              <ol className={styles.timeline}>
                {process.map((item) => (
                  <li key={item.when} className={styles.timelineItem}>
                    <p className="label">
                      {item.when}
                      <br />
                      {item.phase}
                    </p>
                    <p className="body-m">{item.text}</p>
                  </li>
                ))}
              </ol>
              <div className={styles.deliver}>
                <p className={`label ${styles.deliverLabel}`}>
                  <span className={styles.deliverDot} aria-hidden="true" />
                  Jan 2027 · Deliver
                </p>
                <p className="body-m text-text-secondary">Release planned.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.principle}>
          <p className="label">The principle I designed against</p>
          <h2 className="heading-l">
            What you edit should look like what you ship, the moment you{" "}
            <em className="display-serif">touch</em> it
            <Period />
          </h2>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(04) Decision 01">
              Put the live page at the center of the editor.
            </SectionHeader>
            <Lead>The form is still there, but now it follows what you select.</Lead>
            <BeforeAfter
              width={1392}
              height={760}
              before={{
                src: "/case-studies/qontent/before.webp",
                alt: "The old Edit page: a long form of fields, with no preview",
              }}
              after={{
                src: "/case-studies/qontent/after.webp",
                alt: "The new editor: the live page in the middle, its structure and settings on each side",
              }}
              caption="Drag to compare · Same page, same task, before and after"
            />
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(05) Decision 02">
              Four zones, each answering one question.
            </SectionHeader>
            <Lead>Find the page, find the spot, check the result, change the detail.</Lead>
            <div className={styles.zones}>
              <Image
                src="/case-studies/qontent/four-zones.webp"
                alt="The editor with its four zones numbered: top bar, page structure, canvas and contextual panel"
                width={1288}
                height={776}
              />
            </div>
            <div className={styles.grid4}>
              {zones.map((item) => (
                <Note key={item.label} label={item.label}>
                  {item.text}
                </Note>
              ))}
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(07) Decision 04">
              Edit a button where it lives.
            </SectionHeader>
            <Lead>
              One of the most frequent tasks on the website, without leaving the page.
            </Lead>
            <div className={styles.walkBlock}>
              <Walkthrough title="Edit a button" steps={editButton} />
              <div className={styles.notes2}>
                <Note card label="Why">Newcomers use the page, power users the panel. Same field.</Note>
                <Note card label="From testing">Newcomers edited the CTA without help.</Note>
              </div>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(08) Decision 05">
              Add a module in one move.
            </SectionHeader>
            <Lead>
              What power users do every week, now where their eyes already are.
            </Lead>
            <div className={styles.walkBlock}>
              <Walkthrough title="Add a module" steps={addModule} />
              <div className={styles.notes2}>
                <Note card label="Why">“+ Add” is always visible, not only on scroll.</Note>
                <Note card label="From testing">
                  Everyone found it. And could easily move the module from place to place
                </Note>
              </div>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(09) Decision 06">
              Translate without duplicating.
            </SectionHeader>
            <Lead>Every market in one menu: market, language, action.</Lead>
            <div className={styles.walkBlock}>
              <Walkthrough title="Translate a page" steps={translate} />
              <div className={styles.notes2}>
                <Note card label="Why">Two clear choices: with or without translation.</Note>
                <Note card label="From testing">
                  Three testers used “Duplicate page” to translate, so I split the two actions.
                </Note>
              </div>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(10) Decision 07">
              Publish with a safety net.
            </SectionHeader>
            <div className={styles.walkBlock}>
              <Walkthrough title="Review and publish" steps={publish} />
              <div className={styles.notes2}>
                <Note card label="Why">Authors catch issues before a reviewer does.</Note>
                <Note card label="From testing">
                  “Send for approval” became “Send for review”, with who and when.
                </Note>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.highlight}>
          <div className={styles.highlightPanel}>
            <header className={styles.highlightHeader}>
              <p className={styles.highlightTag}>Highlight</p>
              <h2 className="heading-l">
                Talk about the page, <em className="display-serif">on the page</em>
                <Period />
              </h2>
              <p className="body-l">
                Comments, replies and approval live inside the editor, so feedback stays next to the work.
              </p>
            </header>
            <div className={styles.highlightBody}>
              <Walkthrough title="Review together" steps={reviewTogether} />
              <div className={styles.closeups}>
                <figure className={styles.closeup}>
                  <div className={styles.closeupVisual}>
                    <Image
                      src="/case-studies/qontent/review-nav.png"
                      alt="The Website navigation with a red Inbox badge showing 1"
                      width={496}
                      height={380}
                    />
                  </div>
                  <figcaption className={styles.closeupCaption}>
                    <h3 className="heading-s">Always in the nav</h3>
                    <p className="body-m text-text-secondary">
                      The Inbox badge shows what is new, from any page.
                    </p>
                  </figcaption>
                </figure>
                <figure className={styles.closeup}>
                  <div className={styles.closeupVisual}>
                    <Image
                      src="/case-studies/qontent/review-thread.png"
                      alt="A comment thread with a reply, a field to add a comment, and a Resolve action"
                      width={496}
                      height={380}
                    />
                  </div>
                  <figcaption className={styles.closeupCaption}>
                    <h3 className="heading-s">Clear threads</h3>
                    <p className="body-m text-text-secondary">
                      Each comment has its section, its people and one way to close it.
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(11) Trade-offs">
              What we traded to ship on time.
            </SectionHeader>
            <div>
              {tradeoffs.map((item) => (
                <Row key={item.title} title={item.title}>
                  {item.text}
                </Row>
              ))}
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(12) Validation">
              Seven people, seven tasks, nobody blocked.
            </SectionHeader>
            <Lead>
              Four newcomers, one occasional author and two power users, before the expensive part was built.
            </Lead>
            <div className={styles.stats}>
              {stats.map((item) => (
                <Stat key={item.value} value={item.value}>
                  {item.text}
                </Stat>
              ))}
            </div>
            <div className={styles.quotes}>
              {quotes.map((item) => (
                <QuoteCard key={item.label} label={item.label} text={item.text} />
              ))}
            </div>
          </div>
        </section>

        <section className={`page-shell ${styles.section}`}>
          <div className={styles.stack}>
            <SectionHeader label="(13) Learnings">
              What I’d keep, and what comes next.
            </SectionHeader>
            <div>
              {learnings.map((item) => (
                <Row key={item.title} title={item.title}>
                  {item.text}
                </Row>
              ))}
            </div>
          </div>
        </section>

        <Link href="/works/qontent-design-system" className={styles.next}>
          <p className="label">Next case study →</p>
          <h2 className="display-l">
            A calm tool around a <em className="display-serif">loud</em> page
            <Period />
          </h2>
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
