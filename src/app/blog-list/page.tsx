import Link from "next/link";
import { createPageMetadata } from "@/app/seo";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { articles } from "./articles";

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "Read notes from Wibi Laksono Wijaya on software engineering, backend systems, observability, projects, and learning.",
  path: "/blog-list",
});

export default function BlogList() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 pb-20 pt-28 sm:px-10 sm:pt-36">
      <header>
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-purple-700 dark:text-purple-300">Notes & stories</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 opacity-70 sm:text-lg">
          A place to share what I am learning, the stories behind my projects, and ideas worth keeping.
        </p>
      </header>

      <section aria-label="Articles" className="mt-10 grid gap-4 sm:mt-12 sm:gap-6">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog-list/${article.slug}`}
            className="group flex min-h-40 flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/50 transition duration-300 hover:-translate-y-1 hover:border-purple-500/70 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-purple-400/60 sm:min-h-56 sm:flex-row sm:rounded-3xl"
          >
            <div
              role="img"
              aria-label={article.coverAlt}
              className="aspect-[16/9] w-full shrink-0 self-stretch bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.02] sm:aspect-auto sm:w-[32%]"
              style={{ backgroundImage: `linear-gradient(180deg, transparent 45%, rgba(0,0,0,.2)), url("${article.cover}")` }}
            />
            <div className="flex min-w-0 flex-1 flex-col justify-center p-3 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] opacity-60 sm:gap-x-3 sm:text-xs">
                <time dateTime={article.date}>{new Date(`${article.date}T00:00:00`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}</time>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1"><Clock3 size={12} />{article.readTime}</span>
              </div>
              <span className="mt-2 w-fit rounded-full bg-purple-500/10 px-2 py-1 text-[10px] font-medium text-purple-700 dark:text-purple-300 sm:mt-3 sm:px-3 sm:text-xs">{article.category}</span>
              <h2 className="mt-2 line-clamp-3 text-base font-semibold leading-snug tracking-tight sm:mt-3 sm:line-clamp-2 sm:text-2xl">{article.title}</h2>
              <p className="mt-1 line-clamp-2 text-xs leading-5 opacity-70 sm:mt-2 sm:text-base sm:leading-6">{article.excerpt}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:mt-5">
                <div className="flex min-w-0 flex-wrap gap-x-2">
                  {article.tags.slice(0, 2).map((tag) => <span key={tag} className="text-[10px] opacity-55 sm:text-xs">#{tag.replaceAll(" ", "-")}</span>)}
                  {article.tags.length > 2 && <span className="text-[10px] opacity-55 sm:text-xs">+{article.tags.length - 2}</span>}
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-purple-700 transition group-hover:gap-2 dark:text-purple-300 sm:text-sm">Read article <ArrowUpRight size={14} /></span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
