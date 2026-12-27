"use client";

import React, { useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Reveal } from "./MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "./ViceCityArt";

export function ContactSection() {
  const { profile, contact } = portfolioConfig;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in some contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#2B2240] py-24 sm:py-32"
      style={{
        background:
          "linear-gradient(135deg, rgba(137,86,216,0.22) 0%, rgba(255,79,154,0.22) 48%, rgba(255,135,87,0.24) 100%), #15121F",
      }}
    >
      {/* Subtle Sunset Glow Orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-[-80px] h-96 w-96 rounded-full opacity-35 blur-3xl"
        style={{
          background: "radial-gradient(circle, #FFE09A 0%, #FF4F9A 55%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FFE09A]">
            {contact.eyebrow}
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-[1.95rem] font-extrabold uppercase leading-[0.98] text-[#FFF5ED] sm:text-5xl lg:text-6xl">
            {contact.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E7DEF5] sm:text-lg">
            {contact.description}
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email */}
            <div className="flex flex-col justify-between border border-[#FFF5ED]/15 bg-[#15121F]/80 p-5">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF8757]">
                  <Mail className="h-4 w-4" />
                  Email
                </span>
                <p className="mt-3 break-words font-mono text-xs text-[#FFF5ED] sm:text-[13px]">
                  {profile.email}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-xs uppercase tracking-wider text-[#FFE09A] hover:underline"
                >
                  Send Mail
                </a>
                <span className="text-[#594E73]">/</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#35D4D0] hover:underline"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub */}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-[#FFF5ED]/15 bg-[#15121F]/80 p-5 transition-colors hover:border-[#FF4F9A]"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF4F9A]">
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </span>
                <p className="mt-3 font-display text-xl font-bold text-[#FFF5ED]">
                  Code &amp; Repos
                </p>
              </div>
              <span className="mt-5 font-mono text-xs uppercase tracking-wider text-[#B8AEC8] group-hover:text-[#FF4F9A]">
                Open Profile →
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-[#FFF5ED]/15 bg-[#15121F]/80 p-5 transition-colors hover:border-[#35D4D0]"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#35D4D0]">
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </span>
                <p className="mt-3 font-display text-xl font-bold text-[#FFF5ED]">
                  Connect Directly
                </p>
              </div>
              <span className="mt-5 font-mono text-xs uppercase tracking-wider text-[#B8AEC8] group-hover:text-[#35D4D0]">
                Open Profile →
              </span>
            </a>

            {/* Resume */}
            <a
              href={profile.resumeUrl}
              download="Arasan-DevOps-Resume.pdf"
              className="group flex flex-col justify-between border border-[#FFE09A]/35 bg-[#FFE09A] p-5 text-[#15121F] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest">
                  <Download className="h-4 w-4" />
                  Resume
                </span>
                <p className="mt-3 font-display text-xl font-extrabold">
                  Download PDF
                </p>
              </div>
              <span className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider">
                Get Copy →
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
