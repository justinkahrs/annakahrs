import { dmSans } from "@/utils/fonts";
import styles from "./TagList.module.css";

type TagListProps = {
  items: readonly string[];
  label?: string;
  className?: string;
};

export default function TagList({ items, label = "Categories", className = "" }: TagListProps) {
  return (
    <ul aria-label={label} className={`${dmSans.className} ${styles.tags} ${className}`}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
