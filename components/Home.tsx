import { dmSans, playfair } from "@/utils/fonts";
import buttons from "./Button.module.css";
import styles from "./Home.module.css";



function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={styles.arrow}>
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <section id="home" aria-labelledby="hero-title" className={`${dmSans.className} ${styles.hero}`}>
      <div className={styles.surface}>

        <div className={styles.intro}>
          <h1 id="hero-title" className={styles.headline}>
            <span>Making<br />complicated things</span>
            <span className={`${playfair.className} ${styles.emphasis}`}>make sense.</span>
          </h1>

          <div className={styles.summary}>
            <p className={styles.description}>
              I’m Anna, a Lead UX Designer at UCSF.
            </p>
            <p className={styles.background}>
              I use research and design to make digital tools, services, and
              information easier to navigate.
            </p>
            <div className={styles.actions}>
              <a href="#projects" className={`${buttons.button} ${buttons.primary}`}>
                Explore My Work <Arrow />
              </a>
              <a href="/Anna_Kahrs_resume.pdf" className={`${buttons.button} ${buttons.secondary}`}>
                View Resume <Arrow diagonal />
              </a>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
