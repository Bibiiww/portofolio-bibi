import Projects from "@/app/components/projects";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata({
  title: "Selected Projects",
  description:
    "Browse software projects by Wibi Laksono Wijaya, including web and mobile applications, backend systems, and experiments with modern technologies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[70rem] px-6 pb-16 pt-28 sm:px-10 sm:pt-36">
      <header className="mx-auto mb-8 max-w-5xl">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] opacity-60">Portfolio</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
      </header>
      <Projects />
    </main>
  );
}
