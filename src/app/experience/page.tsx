import Experience from "@/app/components/experience";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata({
  title: "Experience & Education",
  description:
    "Explore Wibi Laksono Wijaya’s software engineering experience, internship, leadership roles, education, and technical skills.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <main className="mx-auto min-h-screen max-w-[70rem] px-6 pb-16 pt-28 sm:px-10 sm:pt-36">
      <header className="mx-auto mb-8 max-w-5xl">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] opacity-60">Background</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Experience & Education</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 opacity-70 sm:text-lg">A selection of the roles, learning experiences, and skills that have shaped my work.</p>
      </header>
      <Experience />
    </main>
  );
}
