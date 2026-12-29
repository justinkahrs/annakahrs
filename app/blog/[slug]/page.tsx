import { getBlogPost, getBlogPosts } from "@/utils/blog";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { dmSans, playfair } from "@/utils/fonts";
import Link from "next/link";
import AIReviewFrame from "@/components/AIReviewFrame";
import TagList from "@/components/TagList";
import styles from "../Blog.module.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Image from "next/image";



type Props = {
  params: Promise<{ slug: string }>;
};

function normalizeExcerpt(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function stripDuplicateExcerpt(content: string, excerpt?: string) {
  if (!excerpt) {
    return content;
  }

  const normalizedExcerpt = normalizeExcerpt(excerpt);
  const lines = content.split("\n");
  const paragraphLines: string[] = [];
  let endIndex = 0;

  for (const [index, line] of lines.entries()) {
    if (!line.trim()) {
      if (paragraphLines.length > 0) {
        endIndex = index + 1;
        break;
      }
      continue;
    }

    if (line.trim().startsWith("#") || line.trim().startsWith("![")) {
      return content;
    }

    paragraphLines.push(line.trim());
    endIndex = index + 1;
  }

  if (normalizeExcerpt(paragraphLines.join(" ")) !== normalizedExcerpt) {
    return content;
  }

  return lines.slice(endIndex).join("\n").replace(/^\s+/, "");
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getBlogPost(slug), getBlogPosts()]);

  if (!post) {
    notFound();
  }

  const { metadata, content } = post;
  const articleContent = stripDuplicateExcerpt(content, metadata.excerpt);
  const currentIndex = posts.findIndex((item) => item.slug === slug);
  const nextPost = posts.length > 1 ? posts[(currentIndex + 1) % posts.length] : null;

  return (
    <div className={`${dmSans.className} ${playfair.variable} ${styles.page}`}>
      <Nav />
      <main className={styles.articleMain}>
        <nav aria-label="Writing navigation" className={styles.returnNav}><Link href="/blog" className={styles.returnLink}>↖ Back to All Writing</Link></nav>
        <header className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden bg-(--surface) text-zinc-900">
          <div className="grid grid-cols-1 lg:min-h-[76vh] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div className="flex items-center px-6 py-12 sm:px-8 lg:px-14 lg:py-16 xl:px-18">
              <div className="mx-auto w-full max-w-3xl">

                <TagList items={[metadata.category || "Design practice"]} label="Article categories" className={styles.articleCategories} />

                <h1 className={styles.articleTitle}>
                  {metadata.title}
                </h1>

                {metadata.excerpt && (
                  <p className={`${dmSans.className} mt-6 max-w-2xl text-[15px] leading-relaxed text-zinc-600 sm:mt-8 sm:text-lg`}>
                    {metadata.excerpt}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dotted border-zinc-900/20 pt-4 text-zinc-600 sm:mt-10 sm:py-2">
                  <time className={`${dmSans.className} text-[10px] uppercase tracking-widest sm:text-[11px]`}>
                    {new Date(metadata.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}
                  </time>
                  <span className="hidden h-px w-6 bg-zinc-900/20 sm:block" />
                  <span className={`${dmSans.className} text-[10px] uppercase tracking-widest sm:text-[11px]`}>
                    By Anna Kahrs
                  </span>
                </div>
              </div>
            </div>

            <div className="relative aspect-[5/4] min-h-[240px] border-t border-zinc-900/10 lg:aspect-auto lg:min-h-full lg:border-t-0 lg:border-l lg:border-zinc-900/10">
              {metadata.image ? (
                <Image
                  src={metadata.image}
                  alt={metadata.imageAlt ?? metadata.title}
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 bg-linear-to-br from-zinc-900 via-zinc-800 to-zinc-950" />
              )}
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-4xl px-6 pt-16">
          <div className="w-full">
            <div className={`prose prose-zinc max-w-4xl prose-lg ${dmSans.className} text-zinc-700 leading-relaxed [&>:first-child]:mt-0`}>
              <MDXRemote
                source={articleContent}
                components={{
                  AIReviewFrame,
                  h1: (props) => <h1 className={`${dmSans.className} text-4xl font-bold mb-8 mt-16 leading-tight text-zinc-900`} {...props} />,
                  h2: (props) => <h2 className={`${playfair.className} mb-6 mt-12 text-3xl font-medium leading-tight tracking-tight text-zinc-900`} {...props} />,
                  h3: (props) => <h3 className={`${dmSans.className} mb-4 mt-10 text-2xl font-normal leading-tight tracking-tight text-zinc-900`} {...props} />,
                  p: (props) => <p className="mb-8 text-[17px] leading-[1.7]" {...props} />,
                  ul: (props) => <ul className="mb-6 list-none space-y-2" {...props} />,
                  ol: (props) => <ol className="mb-6 list-none space-y-2" {...props} />,
                  li: (props) => (
                    <li className="flex gap-3">
                      <span className="h-2 w-2 min-w-2 mt-2.5 bg-(--highlight)" />
                      <span>{props.children}</span>
                    </li>
                  ),
                  strong: (props) => <strong className="font-semibold text-zinc-900" {...props} />,
                  em: (props) => <em className="italic" {...props} />,
                  hr: () => <hr className="my-16 border-t-[3px] border-dotted border-zinc-900/10" />,
                  blockquote: (props) => (
                    <blockquote className="my-12 rounded-r-2xl border-l-[6px] border-(--highlight) bg-zinc-900/5 px-10 py-8">
                      <div className={`${playfair.className} text-2xl text-zinc-800 leading-relaxed not-italic
                              [&_p]:text-2xl [&_p]:text-zinc-800 [&_p]:mb-0 [&_p]:not-italic
                              [&_a]:underline [&_a]:decoration-dotted [&_a]:decoration-zinc-900/30 [&_a]:hover:decoration-zinc-900 [&_a]:underline-offset-4`}>
                        {props.children}
                      </div>
                    </blockquote>
                  ),
                  pre: (props) => (
                    <pre className="my-12 overflow-x-auto rounded-xl bg-black px-8 py-8 text-sm text-zinc-50 ring-1 ring-white/10" {...props} />
                  ),
                  code: (props) => (
                    <code className="rounded bg-zinc-950 px-1.5 py-0.5 text-sm text-zinc-50" {...props} />
                  ),
                  img: ({ alt = "", ...props }) => (
                    <span className="my-16 flex flex-col items-center">
                      <img alt={alt} className="h-auto max-w-full rounded-2xl" {...props} />
                    </span>
                  ),
                  a: (props) => (
                    <a
                      className="underline decoration-dotted decoration-zinc-900/30 hover:decoration-zinc-900 underline-offset-4 transition-colors"
                      {...props}
                    />
                  )
                }}
              />
            </div>


          </div>
        </article>
        <nav aria-label="Continue reading" className={styles.articleFooter}>
          <div className={styles.footerNav}>
            <Link href="/blog" className={styles.returnLink}>↖ Back to All Writing</Link>
            {nextPost && <Link href={`/blog/${nextPost.slug}`} className={styles.nextPost}><span>Next story</span><strong>{nextPost.title} ↗</strong></Link>}
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
