import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Wibi Laksono Wijaya, a computer science student at Universitas Gadjah Mada who builds software and digital products.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 pb-20 pt-28 sm:px-10 sm:pt-36">
      <section className="grid items-center gap-10 md:grid-cols-[1fr_15rem] md:gap-16">
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] opacity-60">About</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Hi, I’m Wibi.</h1>
          <p className="mt-6 text-lg leading-8 opacity-80">
            I’m a computer science student at Universitas Gadjah Mada and a software developer who enjoys turning ideas into useful digital products. My interests include backend engineering, full-stack development, and system design.
          </p>
          <p className="mt-4 leading-7 opacity-70">
            I like working across the product-building process: understanding a problem, shaping the system, implementing a solution, and learning from how people use it. I’m especially curious about dependable services, microservices, and the tools that help teams understand their systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/experience" className="inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-sm font-medium transition hover:border-purple-600 hover:text-purple-700 dark:hover:border-purple-400 dark:hover:text-purple-300">View my experience <ArrowUpRight size={16} /></Link>
            <Link href="/projects" className="inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-sm font-medium transition hover:border-purple-600 hover:text-purple-700 dark:hover:border-purple-400 dark:hover:text-purple-300">Explore projects <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <Image src="/bibi.png" alt="Portrait of Wibi Laksono Wijaya" width={432} height={432} priority className="mx-auto aspect-square w-56 rounded-full object-cover shadow-xl md:w-full" />
      </section>
    </main>
  );
}
