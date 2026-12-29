import { getBlogPosts } from "@/utils/blog";
import { dmSans, playfair } from "@/utils/fonts";
import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TagList from "@/components/TagList";
import styles from "./Blog.module.css";

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <div className={`${dmSans.className} ${playfair.variable} ${styles.page}`}>
      <Nav />
      <main className={styles.index}>
        <header className={styles.indexHeader}>
          <h1 className={styles.indexTitle}>Work in <em>Practice</em></h1>
          <p className={styles.introduction}>Notes on design, research, and figuring things out.</p>
        </header>
        <div className={styles.grid}>
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
              <div className={styles.artwork}>
                {post.image && <Image src={post.image} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" alt={post.imageAlt ?? ""} />}
              </div>
              <div className={styles.cardMeta}>
                <TagList items={[post.category || "Design practice"]} label="Article categories" />
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
              </div>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
              <span className={styles.readLink}>Read the Story ↗</span>
            </Link>
          ))}
        </div>
        {posts.length === 0 && <p className={styles.introduction}>Getting things ready. Check back soon.</p>}
      </main>
      <Footer />
    </div>
  );
}
