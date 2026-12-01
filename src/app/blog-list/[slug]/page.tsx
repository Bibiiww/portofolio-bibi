import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import { articles, type ArticleBlock } from "../articles";
import { profileImage, siteName, siteUrl } from "@/app/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article
    ? {
        title: article.title,
        description: article.excerpt,
        alternates: { canonical: `${siteUrl}/blog-list/${article.slug}` },
        openGraph: {
          title: article.title,
          description: article.excerpt,
          url: `${siteUrl}/blog-list/${article.slug}`,
          siteName,
          type: "article",
          publishedTime: `${article.date}T00:00:00.000Z`,
          authors: [siteName],
          tags: article.tags,
          images: [{ url: new URL(article.cover, siteUrl).toString(), alt: article.coverAlt }],
        },
        twitter: {
          card: "summary_large_image",
          title: article.title,
          description: article.excerpt,
          images: [new URL(article.cover, siteUrl).toString()],
        },
      }
    : { title: "Article not found", robots: { index: false, follow: true } };
}

function ArticleContent({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="text-base leading-8 opacity-80 sm:text-lg sm:leading-9">{block.text}</p>;
    case "heading":
      return <h2 className="pt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{block.text}</h2>;
    case "image":
      return <figure className="my-3"><img src={block.src} alt={block.alt} style={{ objectPosition: block.position ?? "center" }} className="max-h-[32rem] w-full rounded-2xl object-cover" /><figcaption className="mt-3 text-center text-sm opacity-55">{block.caption}</figcaption></figure>;
    case "quote":
      return <blockquote className="border-l-2 border-purple-800 py-2 pl-6 text-xl italic leading-8 opacity-80 dark:border-purple-500">“{block.text}”{block.author && <cite className="mt-3 block text-sm not-italic opacity-60">— {block.author}</cite>}</blockquote>;
    case "diagram":
      return <figure className="my-3 rounded-2xl border border-black/10 bg-black/[0.02] p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-7"><figcaption className="mb-5 text-sm font-semibold">{block.title}</figcaption><div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">{block.steps.map((step, index) => <div key={step} className="flex flex-1 items-center gap-3 sm:contents"><div className="flex min-h-14 flex-1 items-center justify-center rounded-xl bg-purple-500/10 px-4 py-3 text-center text-sm font-medium text-purple-800 dark:text-purple-500">{step}</div>{index < block.steps.length - 1 && <span aria-hidden="true" className="self-center text-purple-700 dark:text-purple-500 sm:px-1">{/** arrow */}<span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>}</div>)}</div></figure>;
    case "table":
      return <div className="my-3 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10"><table className="w-full min-w-[32rem] border-collapse text-left text-sm"><thead className="bg-purple-500/10"><tr>{block.headers.map((header) => <th key={header} className="px-4 py-3 font-semibold">{header}</th>)}</tr></thead><tbody>{block.rows.map((row, index) => <tr key={index} className="border-t border-black/10 dark:border-white/10">{row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3 leading-6 opacity-75">{cell}</td>)}</tr>)}</tbody></table></div>;
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) {
    return <main className="mx-auto min-h-screen max-w-3xl px-6 pt-36"><h1 className="text-3xl font-bold">Article not found</h1><Link className="mt-6 inline-flex items-center gap-2 text-purple-700 dark:text-purple-500" href="/blog-list"><ArrowLeft size={16} /> Back to the blog</Link></main>;
  }

  const recommendations = articles
    .filter((item) => item.slug !== article.slug)
    .map((item) => ({ ...item, sharedTags: item.tags.filter((tag) => article.tags.includes(tag)).length }))
    .sort((a, b) => b.sharedTags - a.sharedTags)
    .slice(0, 2);
  const date = new Date(`${article.date}T00:00:00`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
  const structuredArticle = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: new URL(article.cover, siteUrl).toString(),
    datePublished: article.date,
    inLanguage: "en",
    keywords: article.tags.join(", "),
    author: { "@type": "Person", name: siteName, url: siteUrl },
    publisher: { "@type": "Person", name: siteName, image: profileImage },
    mainEntityOfPage: `${siteUrl}/blog-list/${article.slug}`,
  };

  return (
    <main className="mx-auto min-h-screen max-w-[70rem] px-6 pb-20 pt-28 sm:px-10 sm:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredArticle).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-3xl">
        <Link href="/blog-list" className="inline-flex items-center gap-2 text-sm opacity-60 transition hover:opacity-100"><ArrowLeft size={16} /> All articles</Link>
        <header className="mt-9">
          <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-700 dark:text-purple-500">{article.category}</span>
          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-5 text-lg leading-8 opacity-70">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm opacity-55"><time dateTime={article.date}>{date}</time><span>·</span><span className="inline-flex items-center gap-1"><Clock3 size={14} />{article.readTime}</span></div>
          <div className="mt-5 flex flex-wrap gap-2">{article.tags.map((tag) => <span key={tag} className="rounded-full border border-black/10 px-3 py-1 text-xs opacity-65 dark:border-white/10">#{tag.replaceAll(" ", "-")}</span>)}</div>
        </header>
        <div role="img" aria-label={article.coverAlt} className="mt-9 h-56 rounded-3xl bg-cover bg-center sm:h-96" style={{ backgroundImage: `url("${article.cover}")` }} />
        <div className="mt-10 space-y-7">{article.blocks.map((block, index) => <ArticleContent key={`${block.type}-${index}`} block={block} />)}</div>
      </article>

      {recommendations.length > 0 && <aside className="mx-auto mt-20 max-w-5xl border-t border-black/10 pt-10 dark:border-white/10"><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-medium text-purple-700 dark:text-purple-300">Keep reading</p><h2 className="mt-2 text-2xl font-semibold">You might also like</h2></div><Link href="/blog-list" className="hidden items-center gap-1 text-sm opacity-60 hover:opacity-100 sm:inline-flex">All articles <ArrowUpRight size={15} /></Link></div><div className="mt-6 grid gap-5 sm:grid-cols-2">{recommendations.map((item) => <Link key={item.slug} href={`/blog-list/${item.slug}`} className="group rounded-2xl border border-black/10 p-6 transition hover:border-purple-400/60 hover:shadow-lg dark:border-white/10"><div className="flex flex-wrap gap-2">{item.tags.filter((tag) => article.tags.includes(tag)).map((tag) => <span key={tag} className="text-xs text-purple-700 dark:text-purple-300">#{tag.replaceAll(" ", "-")}</span>)}</div><h3 className="mt-3 text-lg font-semibold group-hover:text-purple-700 dark:group-hover:text-purple-300">{item.title}</h3><p className="mt-2 text-sm leading-6 opacity-65">{item.excerpt}</p><span className="mt-4 inline-flex items-center gap-1 text-sm">Read article <ArrowUpRight size={15} /></span></Link>)}</div></aside>}
    </main>
  );
}
