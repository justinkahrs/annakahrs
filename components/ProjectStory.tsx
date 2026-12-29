import type { ReactNode } from "react";
import Link from "next/link";
import { dmSans, playfair } from "@/utils/fonts";
import Nav from "./Nav";
import TagList from "./TagList";
import Footer from "./Footer";
import styles from "./ProjectStory.module.css";

type Decision = { insight: string; decision: string; reason: string };
type ProjectStoryProps = {
  number: string;
  title: string;
  category: string;
  categories: readonly string[];
  headline: ReactNode;
  summary: string;
  role: string;
  scope: string;
  visual: ReactNode;
  metrics: { value: string; label: string }[];
  metricNote: string;
  problem: string;
  contribution: string;
  decisions: Decision[];
  outcomeTitle: string;
  outcome: string;
  reflection: string;
  next: { href: string; title: string };
};


export default function ProjectStory(props: ProjectStoryProps) {
  return (
    <div className={`${dmSans.className} ${playfair.variable} ${styles.page}`}>
      <Nav />
      <main className={styles.main}>
        <Link href="/#projects" className={styles.back}>↖ Back to Selected Work</Link>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>{props.number} / {props.category}</p>
          <p className={styles.projectName}>{props.title}</p>
          <h1>{props.headline}</h1>
          <p className={styles.summary}>{props.summary}</p>
          <TagList items={props.categories} label="Project categories" />
          <dl className={styles.meta}><div><dt>My role</dt><dd>{props.role}</dd></div><div><dt>Focus</dt><dd>{props.scope}</dd></div></dl>
        </header>
        <div className={styles.visual}>{props.visual}</div>
        <section className={styles.evidence} aria-label="Project evidence">
          <dl className={styles.metrics}>{props.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
          <p className={styles.note}>{props.metricNote}</p>
        </section>
        <div className={styles.context}>
          <section aria-labelledby="problem-title"><p className={styles.eyebrow}>The challenge</p><h2 id="problem-title">Where it got tangled.</h2><p>{props.problem}</p></section>
          <section aria-labelledby="contribution-title"><p className={styles.eyebrow}>My contribution</p><h2 id="contribution-title">Where I came in.</h2><p>{props.contribution}</p></section>
        </div>
        <section className={styles.decisions} aria-labelledby="decisions-title">
          <p className={styles.eyebrow}>Research into decisions</p>
          <h2 id="decisions-title">What shaped the work.</h2>
          <div className={styles.decisionList}>{props.decisions.map((decision, index) => (
            <article key={decision.decision} className={styles.decision}>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <div><p className={styles.insight}>{decision.insight}</p><h3>{decision.decision}</h3></div>
              <p>{decision.reason}</p>
            </article>
          ))}</div>
        </section>
        <section className={styles.outcome} aria-labelledby="outcome-title">
          <p className={styles.eyebrow}>What came out of it</p>
          <h2 id="outcome-title">{props.outcomeTitle}</h2>
          <p>{props.outcome}</p>
          <div className={styles.reflection}><span>What I’d explore next</span><p>{props.reflection}</p></div>
        </section>
        <Link href={props.next.href} className={styles.next}><span>Next story</span><strong>{props.next.title} ↗</strong></Link>
      </main>
      <Footer />
    </div>
  );
}
