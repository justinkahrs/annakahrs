import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { dmSans, playfair } from "@/utils/fonts";
import Nav from "@/components/Nav";
import TagList from "@/components/TagList";
import Footer from "@/components/Footer";
import styles from "./UxLab.module.css";


export const metadata: Metadata = {
  title: "UX Lab | Anna Kahrs",
  description: "A card sorting tool I designed and built for creating studies, collecting sorts, and exploring the patterns in responses.",
};

export default function UxLabPage() {
  return (
    <div className={`${dmSans.className} ${playfair.variable} ${styles.page}`}>
      <Nav />
      <main className={styles.main}>
        <Link href="/#ux-lab" className={styles.back}>↖ Back to Selected Work</Link>
        <header className={styles.header}>
          <p className={styles.eyebrow}>03 / UX Lab · Designed &amp; built</p>
          <h1>A research tool.<br /><em>From my own workbench.</em></h1>
          <p>I built UX Lab to run card sorting studies, from setting up the cards to exploring how people grouped them.</p>
          <TagList items={["Product design", "Development", "Research tools"]} label="UX Lab categories" />
        </header>
        <figure className={styles.mainShot}>
          <a href="/projects/ux-lab/sorting.jpg" aria-label="View the UX Lab participant workspace screenshot at full size">
            <Image src="/projects/ux-lab/sorting.jpg" alt="UX Lab sorting workspace. Participants can place travel-related cards into categories using dropdown controls or drag and drop." width={1392} height={1160} sizes="(max-width: 760px) 100vw, 1100px" priority />
          </a>
          <figcaption>The participant workspace, shown with a sample travel study. Select an image to view it at full size.</figcaption>
        </figure>
        <section className={styles.notes} aria-labelledby="approach-title">
          <div><p className={styles.eyebrow}>Why I made it</p><h2 id="approach-title">A practical tool<br /><em>for the work I do.</em></h2><p>Card sorting helps reveal how people expect information to fit together. I wanted a tool I could shape around that research workflow.</p></div>
          <div className={styles.features}>
            <article><span>01</span><div><h3>Set up the study.</h3><p>Add cards, choose an open, closed, or hybrid sort, and prepare the participant instructions.</p></div></article>
            <article><span>02</span><div><h3>Give people more than one way to sort.</h3><p>Participants can drag cards or use category dropdowns. Instructions, progress, and an optional guided tour support the activity.</p></div></article>
            <article><span>03</span><div><h3>See the patterns.</h3><p>Review placements, explore which cards people grouped together, and export the study data.</p></div></article>
          </div>
        </section>
        <section className={styles.analysis} aria-labelledby="analysis-title">
          <div><p className={styles.eyebrow}>The other side of the sort</p><h2 id="analysis-title">From individual choices<br /><em>to shared patterns.</em></h2><p>The researcher workspace brings response totals, category use, and sorting behavior together.</p></div>
          <figure>
            <a href="/projects/ux-lab/analysis.jpg" aria-label="View the UX Lab analysis screenshot at full size"><Image src="/projects/ux-lab/analysis.jpg" alt="UX Lab analysis overview showing response totals, sorting time, and category use for the sample travel study." width={1392} height={1080} sizes="(max-width: 760px) 100vw, 1100px" /></a>
            <figcaption>Sample study and demonstration responses. The numbers illustrate the tool, rather than measured project outcomes.</figcaption>
          </figure>
        </section>
        <Link href="/projects/staff-portal" className={styles.next}>Explore MyAccess / Project Connect ↗</Link>
      </main>
      <Footer />
    </div>
  );
}
