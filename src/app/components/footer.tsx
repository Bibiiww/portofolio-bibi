import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex items-center flex-col pt-20 pb-10 animate-fade-in">
      <h1 className=" font-bold text-lg md:text-2xl">Get In Touch</h1>

      <p className="text-center mt-4 max-w-xl text-sm md:text-base">
        I’m always open to discussing new projects, creative ideas, or
        opportunities to be part of your vision.
      </p>

      <nav aria-label="Footer navigation" className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <Link href="/about" className="transition-opacity hover:opacity-70">About</Link>
        <Link href="/experience" className="transition-opacity hover:opacity-70">Experience</Link>
        <Link href="/projects" className="transition-opacity hover:opacity-70">Projects</Link>
        <Link href="/blog-list" className="transition-opacity hover:opacity-70">Blog</Link>
      </nav>

      {/* Social Media Icons */}
      <div className="flex flex-row mt-10 gap-6 md:gap-8 lg:gap-10">
        <div className="relative group">
          <a
            href="https://www.instagram.com/ayabiiii_/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center bg-white hover:bg-gray-300 rounded-full p-2"
          >
            <Image
              src="/ig.png"
              alt="Instagram"
              width={48}
              height={48}
              className="w-[2rem] h-[2rem] md:w-[2.5rem] md:h-[2.5rem] lg:w-[2.5rem] lg:h-[2.5rem]"
            />
          </a>
          <span className="absolute left-1/2 -translate-x-1/2 mt-2 px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
            instagram
          </span>
        </div>
        <div className="relative group">
          <a
            href="https://www.linkedin.com/in/wibi-laksono-wijaya-b63404419"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center bg-white hover:bg-gray-300 rounded-full p-2"
          >
            <Image
              src="/linkedin.png"
              alt="LinkedIn"
              width={48}
              height={48}
              className="w-[2rem] h-[2rem] md:w-[2.5rem] md:h-[2.5rem] lg:w-[2.5rem] lg:h-[2.5rem]"
            />
          </a>
          <span className="absolute left-1/2 -translate-x-1/2 mt-2 px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
            Linkedin
          </span>
        </div>
        <div className="relative group">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=wijayawibilaksono@gmail.com&su=DISKUSI%20DARI%20WEB%20PORTOFOLIO"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center bg-white hover:bg-gray-300 rounded-full p-2"
          >
            <Image
              src="/email.png"
              alt="Email"
              width={48}
              height={48}
              className="w-[2rem] h-[2rem] md:w-[2.5rem] md:h-[2.5rem] lg:w-[2.5rem] lg:h-[2.5rem]"
            />
          </a>
          <span className="absolute left-1/2 -translate-x-1/2 mt-2 px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
            Email
          </span>
        </div>
        <div className="relative group">
          <a
            href="https://github.com/Bibiiww"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center bg-white hover:bg-gray-300 rounded-full p-2"
          >
            <Image
              src="/github.png"
              alt="GitHub"
              width={48}
              height={48}
              className="w-[2rem] h-[2rem] md:w-[2.5rem] md:h-[2.5rem] lg:w-[2.5rem] lg:h-[2.5rem]"
            />
          </a>
          <span className="absolute left-1/2 -translate-x-1/2 mt-2 px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
            Github
          </span>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-center text-xs md:text-sm mt-10">
        &copy; {new Date().getFullYear()} Wibi Laksono Wijaya. All rights
        reserved.
      </p>
      <p className="text-xs md:text-sm mt-1">
        Made with ❤️ using Next.js and Tailwind CSS.
      </p>
    </footer>
  );
}
