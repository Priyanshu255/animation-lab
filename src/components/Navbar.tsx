import { useEffect, useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 border-b border-white/10
        ${
          scrolled
            ? "bg-[#0e100f]/80 backdrop-blur border-b border-white/5"
            : "bg-transparent"
        }
      `}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a href="/" className="flex flex-col leading-tight">
          <span className="text-white text-sm font-medium">
            Animation Experiments
          </span>
          <span className="text-xs text-white/50">by Priyanshu Pandit</span>
        </a>

        {/* Portfolio Button (Mobile + Desktop) */}
        <a
          href="https://priyanshupandit.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="
            rounded-full
            border border-[#0ae448]/40
            px-4 py-1.5
            text-sm font-medium
            text-[#abff84]
            transition-all
            hover:bg-[#0ae448]
            hover:text-[#0e100f]
            flex items-center gap-2
          "
        >
          Portfolio <FaExternalLinkAlt />
        </a>
      </nav>
    </header>
  );
}
