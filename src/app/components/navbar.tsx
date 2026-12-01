"use client";
import { BookOpen, BriefcaseBusiness, FolderKanban, Home, Moon, Sun, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const prefersDark =
      storedTheme === "dark" ||
      (!storedTheme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setIsDark(prefersDark);
    document.documentElement.setAttribute(
      "data-theme",
      prefersDark ? "dark" : "light"
    );
  }, []);

  const toggleMode = () => {
    const newTheme = isDark ? "light" : "dark";
    setIsDark(!isDark);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <nav aria-label="Main navigation" className="fixed top-0 left-0 w-full h-20 z-50 flex justify-center p-4">
      <div className="flex items-center gap-2 rounded-4xl bg-black/60 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:gap-4 sm:px-6">
        <Link href="/" className="border-r-2 border-gray-400 pr-3 text-[10px] font-bold sm:pr-4 sm:text-sm">
          Wibi Laksono Wijaya
        </Link>

        {/* Home Link */}
        <Link
            href="/"
            className="group flex items-center justify-center text-sm transition-transform hover:scale-105 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="Home"
            title="Home"
        >
            <Home size={20} />
            <span className="ml-2 overflow-hidden max-w-0 group-hover:max-w-[100px] opacity-0 group-hover:opacity-100 transition-all duration-300 text-xs">
                Home
            </span>
        </Link>

        <Link
          href="/about"
          className="group flex items-center justify-center text-sm transition-transform hover:scale-105 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="About"
          title="About"
        >
          <UserRound size={18} />
          <span className="ml-2 overflow-hidden text-xs opacity-0 transition-all duration-300 group-hover:max-w-[100px] group-hover:opacity-100 max-w-0">About</span>
        </Link>

        <Link
          href="/experience"
          className="group flex items-center justify-center text-sm transition-transform hover:scale-105 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="Experience and education"
          title="Experience & education"
        >
          <BriefcaseBusiness size={18} />
          <span className="ml-2 max-w-0 overflow-hidden text-xs opacity-0 transition-all duration-300 group-hover:max-w-[150px] group-hover:opacity-100">Experience</span>
        </Link>

        <Link
          href="/projects"
          className="group flex items-center justify-center text-sm transition-transform hover:scale-105 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="Projects"
          title="Projects"
        >
          <FolderKanban size={18} />
          <span className="ml-2 max-w-0 overflow-hidden text-xs opacity-0 transition-all duration-300 group-hover:max-w-[100px] group-hover:opacity-100">Projects</span>
        </Link>

        {/* Blog Link */}
        <Link
          href="/blog-list"
          className="text-sm flex items-center justify-center hover:scale-105 transition-transform group"
          aria-label="Blog"
          title="Blog"
        >
          <BookOpen size={20} />
          <span className="ml-2 overflow-hidden max-w-0 group-hover:max-w-[100px] opacity-0 group-hover:opacity-100 transition-all duration-300 text-xs">
            Blog
          </span>
        </Link>

        {/* Theme Toggle */}
        <button
          onClick={toggleMode}
          className="text-sm flex items-center justify-center hover:scale-105 transition-transform group"
          aria-label="Toggle Theme"
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          <span className="ml-2 overflow-hidden max-w-0 group-hover:max-w-[100px] opacity-0 group-hover:opacity-100 transition-all duration-300 text-xs">
            {isDark ? "Dark mode" : "Light mode"}
          </span>
        </button>
      </div>
    </nav>
  );
}
