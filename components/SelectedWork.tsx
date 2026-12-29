import Link from "next/link";
import TagList from "./TagList";
import { connectCategories, managerCategories } from "@/content/projectCategories";
import { ConnectThumbnail, JourneyVisual, SortingVisual } from "./ProjectVisual";
import styles from "./Portfolio.module.css";

export default function SelectedWork() {
  return (
    <section id="projects" aria-labelledby="work-title" className={styles.workSection}>
      <div className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>Selected work / 01–03</p><h2 id="work-title">A few things<br /><em>I’ve untangled.</em></h2></div>
      </div>
      <div className={styles.projectGrid}>
        <Link href="/projects/staff-portal" className={`${styles.projectCard} ${styles.connectCard}`} aria-label="Read the MyAccess / Project Connect case study">
          <div className={styles.cardTop}><span>01 / Product design</span><span aria-hidden="true">↗</span></div>
          <ConnectThumbnail />
          <div className={styles.cardBody}>
            <p className={styles.cardKicker}>UCSF · MyAccess / Project Connect</p>
            <h3>Everyday tools.<br /><em>Within reach.</em></h3>
            <p>Redesigning how staff find, save, and return to the applications they use.</p>
            <TagList items={connectCategories} label="MyAccess categories" className={styles.cardTags} />
            <div className={styles.cardBottom}><span><strong>86.2</strong> usability score</span><span>Read the Story ↗</span></div>
          </div>
        </Link>
        <Link href="/projects/the-manager-journey" className={`${styles.projectCard} ${styles.managerCard}`} aria-label="Read The Manager Journey case study">
          <div className={styles.cardTop}><span>02 / Research &amp; information architecture</span><span aria-hidden="true">↗</span></div>
          <JourneyVisual showCaption={false} />
          <div className={styles.cardBody}>
            <p className={styles.cardKicker}>UCSF · The Manager Journey</p>
            <h3>Organized around work.<br /><em>Not the org chart.</em></h3>
            <p>A research-led structure for finding HR guidance and knowing where to act.</p>
            <TagList items={managerCategories} label="Manager Journey categories" className={styles.cardTags} />
            <div className={styles.cardBottom}><span><strong>111</strong> survey responses</span><span>Read the Story ↗</span></div>
          </div>
        </Link>
      </div>
      <Link href="/projects/ux-lab" id="ux-lab" className={`${styles.projectCard} ${styles.toolFeature}`} aria-labelledby="tool-title">
        <div className={styles.toolCopy}>
          <p className={styles.eyebrow}>03 / Designed &amp; built</p>
          <h3 id="tool-title">Sometimes I make<br /><em>the research tool, too.</em></h3>
          <p>I built UX Lab to run card sorting studies: create a study, let people group the cards, and see the patterns in their responses.</p>
          <TagList items={["Study setup", "Participant sorting", "Results & analysis"]} label="UX Lab capabilities" className={styles.toolFeatures} />
          <span className={styles.textLink}>See the Tool ↗</span>
        </div>
        <SortingVisual />
      </Link>
    </section>
  );
}
