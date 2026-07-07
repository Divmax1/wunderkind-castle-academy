"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#programmes", label: "Programmes" },
  { href: "#why-us", label: "Why Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg shadow-blue-100/50 py-2"
          : "bg-white/95 backdrop-blur-sm py-3"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 shrink-0">
            <Image
              src="/logo.jpg"
              alt="Wunderkind Castle Academy Logo"
              fill
              className="object-contain rounded-full"
              priority
            />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-800 text-[#2D2A8C] uppercase tracking-wide leading-none">
              Wunderkind Castle
            </p>
            <p className="text-xs font-700 text-[#27B8F4] uppercase tracking-wide leading-none">
              Academy
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="px-4 py-2 text-sm font-500 text-gray-700 rounded-full hover:text-[#2D2A8C] hover:bg-blue-50 transition-all duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#contact"
              className="ml-2 px-5 py-2.5 bg-[#2D2A8C] text-white text-sm font-600 rounded-full hover:bg-[#27B8F4] transition-all duration-200 shadow-md shadow-blue-200"
            >
              Apply Now
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          id="navbar-menu-toggle"
          aria-label="Toggle navigation menu"
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block w-6 h-0.5 bg-[#2D2A8C] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#2D2A8C] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#2D2A8C] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-gray-100 px-4 pb-4 pt-2 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="px-4 py-3 text-sm font-500 text-gray-700 rounded-xl hover:text-[#2D2A8C] hover:bg-blue-50 transition-all"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={handleNavClick}
            className="mt-2 px-5 py-3 bg-[#2D2A8C] text-white text-sm font-600 rounded-xl text-center hover:bg-[#27B8F4] transition-all"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
