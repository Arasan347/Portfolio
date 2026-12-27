"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const navLinks = [
  { label: "Story", href: "#about" },
  { label: "Arsenal", href: "#skills" },
  { label: "Missions", href: "#projects" },
  { label: "Journey", href: "#experience" },
  { label: "Credentials", href: "#certifications" },
  { label: "Connect", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#2A223D] bg-[#15121F]/92 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
        <a
          href="#top"
          className="group flex items-center gap-3 font-display text-lg font-extrabold tracking-tight text-[#FFF5ED]"
        >
          <span className="flex h-8 w-8 items-center justify-center bg-gradient-to-br from-[#FF4F9A] to-[#FF8757] font-mono text-xs font-bold text-[#15121F]">
            A
          </span>
          <span className="uppercase tracking-[0.12em]">
            {portfolioConfig.profile.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#B8AEC8] transition-colors hover:text-[#FFE09A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-10 w-10 items-center justify-center border border-[#2E2545] bg-[#15121F]/80 text-[#FFF5ED] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-b border-[#2A223D] bg-[#15121F] px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-mono text-sm uppercase tracking-[0.18em] text-[#FFF5ED] hover:text-[#FF4F9A]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
