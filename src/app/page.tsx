import Experience from "@/app/components/experience";
import Footer from "@/app/components/footer";
import Hero from "@/app/components/hero";
import Projects from "@/app/components/projects";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata({
  title: "Wibi Laksono WIjaya Portfolio",
  description:
    "Wibi Laksono Wijaya is a computer science student at Universitas Gadjah Mada and software developer interested in backend systems, web development, and digital products.",
  path: "/",
});

export default function Home() {
  return (
    <main className="min-h-screen font-sans antialiased max-w-[70rem] mx-auto pt-10 sm:pt-20 sm:pb-10 px-6">
      <Hero />
      <Experience />
      <Projects />
      <Footer />
    </main>
  );
}
