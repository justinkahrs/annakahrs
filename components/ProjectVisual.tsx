import Image from "next/image";
import styles from "./Portfolio.module.css";

export function ConnectVisual() {
  return (
    <figure className={styles.connectVisual}>
      <Image
        src="/projects/myaccess-prototype.png"
        alt="MyAccess design prototype showing a personalized homepage and pinned applications."
        width={1200}
        height={630}
        sizes="(max-width: 760px) 100vw, 900px"
      />
      <figcaption>MyAccess design prototype</figcaption>
    </figure>
  );
}

export function JourneyVisual({ showCaption = true }: { showCaption?: boolean }) {
  return (
    <figure className={styles.journeyVisual}>
      <div className={styles.mapHeader}>
        <span className={styles.paperLabel}>Start with the task</span>
        <span aria-hidden="true" className={styles.mapStar}>✳</span>
      </div>
      <p className={styles.mapQuestion}>What do you<br /><em>need to do?</em></p>
      <ul className={styles.mapCategories}>
        <li>Hiring &amp; staffing <span aria-hidden="true">↗</span></li>
        <li>Managing your team <span aria-hidden="true">↗</span></li>
        <li>Policies &amp; workplace guidelines <span aria-hidden="true">↗</span></li>
        <li>HR systems &amp; tools <span aria-hidden="true">↗</span></li>
      </ul>
      {showCaption && <figcaption>Proposed content groups, simplified for this portfolio</figcaption>}
    </figure>
  );
}

export function ConnectThumbnail() {
  return (
    <figure className={styles.portalThumbnail} aria-label="Illustration of application discovery">
      <div className={styles.mapHeader}><span className={styles.paperLabel}>Find. Save. Return.</span><span aria-hidden="true" className={styles.portalStar}>✳</span></div>
      <p className={styles.portalTitle}>Your tools.<br /><em>Your way.</em></p>
      <div className={styles.portalWindow}>
        <div className={styles.portalSearch}><span aria-hidden="true">⌕</span> Find an application</div>
        <div className={styles.portalTabs}><strong>App library</strong><span>Saved</span></div>
        <div className={styles.portalApps}>
          {["Calendar", "Files", "Learning"].map((name, index) => (
            <div key={name}><span aria-hidden="true" className={styles.portalIcon}>{["▦", "▱", "✳"][index]}</span><span>{name}</span></div>
          ))}
        </div>
      </div>
    </figure>
  );
}

export function SortingVisual() {
  return (
    <figure className={styles.sortingThumbnail} aria-label="Illustration of card sorting with example cards">
      <div className={styles.mapHeader}><span className={styles.paperLabel}>A little common ground</span><span aria-hidden="true" className={styles.mapStar}>✳</span></div>
      <p className={styles.sortingTitle}>Cards, meet<br /><em>categories.</em></p>
      <div className={styles.abstractSortBoard}>
        <div className={styles.abstractPile}><span>Ideas</span><span>Sketches</span><span>Inspiration</span></div>
        <div className={styles.abstractCategory}><strong>Learn</strong><span>Research</span><span>How-to guides</span></div>
        <div className={styles.abstractCategory}><strong>Make</strong><span>Prototypes</span><span>Projects</span></div>
      </div>
    </figure>
  );
}
