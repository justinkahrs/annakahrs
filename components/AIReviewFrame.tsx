import styles from "./AIReviewFrame.module.css";

const questions = [
  ["Problem", "Does this address a need we have evidence for?"],
  ["Structure", "Does the organization make sense to the people using it?"],
  ["Behavior", "Can people finish, recover, and use it accessibly?"],
  ["Evidence", "What do we need to test before moving forward?"],
];

export default function AIReviewFrame() {
  return (
    <figure className={styles.figure} aria-labelledby="review-frame-caption">
      <div className={styles.heading}><span>Something built</span><span aria-hidden="true">↓</span><strong>Something worth questioning</strong></div>
      <dl className={styles.questions}>
        {questions.map(([label, question], index) => <div key={label}><dt><span aria-hidden="true">0{index + 1}</span>{label}</dt><dd>{question}</dd></div>)}
      </dl>
      <figcaption id="review-frame-caption">Four questions I want between a convincing prototype and a decision to build.</figcaption>
    </figure>
  );
}
