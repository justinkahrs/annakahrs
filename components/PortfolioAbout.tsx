import Image from "next/image";
import CredentialIcon from "./CredentialIcon";
import Link from "next/link";
import styles from "./Portfolio.module.css";

export default function PortfolioAbout() {
  return (
    <>
      <section id="about" aria-labelledby="about-title" className={styles.aboutSection}>
        <div className={styles.aboutCopy}>
          <p className={styles.eyebrow}>A little about me</p>
          <h2 id="about-title">A designer with<br /><em>a maker’s brain.</em></h2>
          <p>I like figuring out how things fit together. Sometimes it’s crochet. Sometimes it’s <a href="https://goodapollogoods.com/" className={styles.inlineLink}>millinery</a>. Sometimes it’s a house project that I very much overthink.</p>
          <p>I lead UX at UCSF, bringing research, information architecture, and service design to complicated digital spaces. Outside work: gardening, making things, and hunting down thrift store gold.</p>
          <div className={styles.makerLinks}>
            <Link href="/contact" className={styles.textLink}>Let’s Talk ↗</Link>
          </div>
        </div>
      </section>
      <section id="experience" aria-labelledby="background-title" className={styles.backgroundSection}>
        <div>
          <p className={styles.eyebrow}>Background</p>
          <h2 id="background-title">The short version.</h2>
          <ul className={styles.careerList}>
            <li><span>Lead UX Designer · UCSF IT</span><span>2023–present</span></li>
            <li><span>Service Designer · UCSF Library</span><span>2018–2023</span></li>
            <li><span>Information Architect UX Intern · IU Studios</span><span>2017–2018</span></li>
          </ul>
          <a href="/Anna_Kahrs_resume.pdf" className={styles.textLink}>View My Resume ↗</a>
        </div>
        <div className={styles.recognition}>
          <p className={styles.eyebrow}>A few credentials</p>
          <div className={styles.credential}><Image src="/nng-uxc-badge.png" alt="" width={48} height={48} className={styles.credentialLogo} /><p><strong>NN/g UX Certification</strong><span>Research specialty</span></p></div>
          <a href="https://uctechnews.ucop.edu/news-the-industry-documents-library-team-wins-the-silver-design-award-at-the-2025-uc-tech-awards/" className={styles.credential}><CredentialIcon /><p><strong>2025 UC Tech Silver Design Award</strong><span>Team recognition · Industry Documents Library</span></p></a>
          <a href="https://www.case.org/awards/circle-excellence/2022/ucsf-magazine-website" className={styles.credential}><CredentialIcon /><p><strong>2022 CASE Gold Award</strong><span>Team recognition · UCSF Magazine</span></p></a>
        </div>
      </section>
      <aside className={styles.writingSection} aria-label="Writing">
        <span className={styles.eyebrow}>Work in Practice</span>
        <p>Notes on design, research,<br /><em>and figuring things out.</em></p>
        <Link href="/blog" className={styles.textLink}>Read My Writing ↗</Link>
      </aside>
    </>
  );
}
