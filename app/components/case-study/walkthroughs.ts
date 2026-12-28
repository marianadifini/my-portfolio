// Data for every walkthrough. Positions and timings come from the Figma prototype.
import type { WalkthroughStep } from "./Walkthrough";

const img = (name: string) => `/case-studies/qontent/${name}.webp`;
const png = (name: string) => `/case-studies/qontent/${name}.png`;
const editor = "The new visual editor: page structure on the left, live page in the middle, settings on the right";

export const editButton: WalkthroughStep[] = [
  { src: img("editor-default"), alt: editor, label: "Click the button on the page", focus: [456, 458, 127, 40], cursor: [517, 481], dwell: 1.2 },
  { src: img("editor-paste-link"), alt: "A small field to paste a link opens right on top of the button", label: "Paste the link in place, press Enter", focus: [364, 480, 175, 37], cursor: [466, 499], dwell: 1.6 },
  { src: img("editor-default"), alt: "The same button settings in the panel on the right", label: "Or use the same field in the panel", focus: [965, 549, 100, 37], cursor: [1040, 568], dwell: 2.4 },
];

export const addModule: WalkthroughStep[] = [
  { src: img("editor-empty"), alt: "An empty page that says: Let’s bring this page to life", label: "Start from an empty page and click “+ Add”", focus: [56, 493, 46, 37], cursor: [81, 513], dwell: 1.2 },
  { src: img("editor-add-module"), alt: "The module library, with a search field and a list of modules", label: "Pick a module from the searchable library", focus: [65, 433, 146, 37], cursor: [150, 452], dwell: 1.4 },
  { src: img("editor-default"), alt: "The new module on the page, with its settings open on the right", label: "It lands on the canvas with its settings open", focus: [85, 172, 126, 37], cursor: [158, 192], dwell: 2.4 },
];

export const translate: WalkthroughStep[] = [
  { src: img("editor-empty"), alt: "The editor, with the locale menu in the top bar", label: "Open the locale menu from the top bar", focus: [845, 28, 164, 31], cursor: [927, 43], dwell: 1.6 },
  { src: img("editor-locale-menu"), alt: "The locale menu with three columns: market, language and action", label: "Choose market, language, then the action", focus: [978, 213, 208, 53], cursor: [1100, 242], dwell: 2.8 },
];

export const publish: WalkthroughStep[] = [
  { src: img("editor-default"), alt: editor, label: "Click “Review and publish”", focus: [1144, 25, 124, 37], cursor: [1216, 44], dwell: 1.2 },
  { src: img("review-both-devices"), alt: "The page on desktop and mobile, side by side, with a Send for review button", label: "Check desktop and mobile side by side", focus: [1147, 697, 105, 37], cursor: [1207, 717], dwell: 1.6 },
  { src: img("review-sent"), alt: "A message confirms the page was sent for review and says when to expect an answer", label: "Send for review: a reviewer gets back to you", focus: [746, 494, 102, 37], cursor: [805, 514], dwell: 2.4 },
];

export const reviewTogether: WalkthroughStep[] = [
  { src: png("review-inbox"), alt: "The editor with an Inbox badge in the left navigation", label: "Get a badge in the nav", focus: [8, 52, 82, 36], cursor: [78, 80], dwell: 2.2 },
  { src: png("review-reply"), alt: "A comment thread open on the page, with a reply field", label: "Reply on the section", focus: [985, 264, 278, 60], cursor: [1234, 296], dwell: 2.2 },
  { src: png("review-resolve"), alt: "The comment thread with a Resolve action", label: "Reviewer resolves it", focus: [983, 376, 66, 36], cursor: [1022, 392], dwell: 2.2 },
  { src: png("review-approve"), alt: "The page on desktop and mobile, with an Approve page button", label: "Then approves the page", focus: [1147, 697, 105, 37], cursor: [1207, 717], dwell: 2.4 },
];
