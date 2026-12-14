"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { SiFlutter } from "react-icons/si";
import Link from "next/link";
import { profile } from "@/data/portfolio";

const navLinks = [
  { name: "01.Home", href: "#hero" },
  { name: "02.About", href: "#about" },
  { name: "03.Apps", href: "#projects" },
  { name: "04.Arsenal", href: "#skills" },
  { name: "05.Missions", href: "#experience" },
  { name: "06.Comms", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[#05050a]/90 border-b border-[#fcee0a]/30 shadow-[0_4px_30px_rgba(0,240,255,0.12)]"
          : "bg-[#05050a]/60 backdrop-blur-md border-b border-white/10"
      }`}
    >
      {/* Top Neon Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#fcee0a] via-[#00f0ff] to-[#ff2a85]" />

      <div className="container mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center gap-3 lg:gap-6">
        <Link
          href="#hero"
          className="flex items-center gap-2 shrink-0 group"
        >
          <span className="p-2 bg-[#fcee0a] text-black cyber-chamfer-sm group-hover:bg-[#00f0ff] transition-colors">
            <SiFlutter size={18} />
          </span>
          <div className="leading-none">
            <span className="block text-base sm:text-lg lg:text-xl font-display font-black text-white tracking-wider uppercase">
              ASHIQ<span className="text-[#fcee0a]">.DEV</span>
            </span>
            <span className="block text-[9px] font-mono text-[#00f0ff] tracking-[0.18em] uppercase">
              フラッター // FLUTTER
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3 lg:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-slate-300 hover:text-[#fcee0a] transition-colors text-[11px] lg:text-sm font-mono font-semibold tracking-wide lg:tracking-wider uppercase group py-1 whitespace-nowrap"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#00f0ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left shadow-[0_0_8px_#00f0ff]" />
            </Link>
          ))}

          <a
            href={profile.resumePath}
            download="MD_Ashiq_Hossain_Flutter_Resume.pdf"
            className="ml-1 px-3 lg:px-4 py-2 bg-[#fcee0a] text-black hover:bg-[#00f0ff] font-display font-bold text-[11px] lg:text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cyber-chamfer-sm shrink-0 whitespace-nowrap"
          >
            <Download size={13} /> CV.PDF
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle Menu"
          className="md:hidden p-2 text-[#fcee0a] hover:text-[#00f0ff] border border-[#fcee0a]/30 cyber-chamfer-sm transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-[#080812]/95 backdrop-blur-xl border-b border-[#00f0ff]/30"
          >
            <div className="flex flex-col items-center py-6 space-y-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-200 hover:text-[#fcee0a] text-sm font-mono uppercase tracking-widest transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={profile.resumePath}
                download="MD_Ashiq_Hossain_Flutter_Resume.pdf"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2.5 bg-[#fcee0a] text-black font-display font-bold text-xs uppercase tracking-wider flex items-center gap-2 cyber-chamfer-sm"
              >
                <Download size={15} /> Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
