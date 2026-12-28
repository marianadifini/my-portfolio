"use client";

import { ThumbStage } from "./ThumbStage";
import styles from "./QontentRevampThumb.module.css";

const fieldCols = [112, 199, 286, 373];
const fieldRows = [69, 99, 129, 159, 189, 219, 249];
const sections = [
  { iconTop: 98.5, nameTop: 100, nameWidth: 36, selected: true },
  { iconTop: 120.5, nameTop: 122, nameWidth: 44, selected: false },
  { iconTop: 142.5, nameTop: 144, nameWidth: 30, selected: false },
  { iconTop: 164.5, nameTop: 166, nameWidth: 30, selected: false },
  { iconTop: 186.5, nameTop: 188, nameWidth: 40, selected: false },
];
const settings = [
  { nameTop: 96, fieldTop: 103.5 },
  { nameTop: 132, fieldTop: 139.5 },
  { nameTop: 168, fieldTop: 175.5 },
];

function OldForm() {
  return (
    <>
      <div className={styles.oldScreen} />
      {fieldRows.map((top) =>
        fieldCols.map((left) => (
          <div key={`${left}-${top}`}>
            <div className={styles.fieldLabel} style={{ left, top }} />
            <div className={styles.field} style={{ left, top: top + 6.5 }} />
          </div>
        )),
      )}
    </>
  );
}

function NewEditor() {
  return (
    <>
      <div className={styles.screen} />
      <div className={styles.canvas} />
      <div className={styles.barLine} />
      <div className={styles.pageName} />
      <div className={styles.preview} />
      <div className={styles.publish} />
      <div className={styles.structureLine} />
      <div className={styles.settingsLine} />
      <div className={styles.selectedSection} />
      {sections.map((section) => (
        <div key={section.iconTop}>
          <div
            className={section.selected ? styles.sectionIconOn : styles.sectionIcon}
            style={{ top: section.iconTop }}
          />
          <div
            className={section.selected ? styles.sectionNameOn : styles.sectionName}
            style={{ top: section.nameTop, width: section.nameWidth }}
          />
        </div>
      ))}
      <div className={styles.page} />
      <div className={styles.hero} />
      <div className={styles.headline} />
      <div className={styles.pageText} />
      <div className={styles.cardLeft} />
      <div className={styles.cardRight} />
      {settings.map((setting) => (
        <div key={setting.nameTop}>
          <div className={styles.settingName} style={{ top: setting.nameTop }} />
          <div className={styles.setting} style={{ top: setting.fieldTop }} />
        </div>
      ))}
    </>
  );
}

export function QontentRevampThumb() {
  return (
    <ThumbStage label="The old Qontent form gives way to the new visual editor">
      <div className={styles.lid} />
      <div className={styles.base} />
      <div className={styles.notch} />
      <OldForm />
      <div className={styles.reveal}>
        <div className={styles.revealInner}>
          <NewEditor />
        </div>
      </div>
      <div className={styles.divider} />
    </ThumbStage>
  );
}
