"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { GitHubIcon, LinkedInIcon, MiamiSunsetBackdrop } from "./ViceCityArt";

export function HeroSection() {
  const { profile, hero } = portfolioConfig;
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-end overflow-hidden pb-16 pt-28 sm:items-center sm:pb-24 sm:pt-32"
    >
      <MiamiSunsetBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left Asymmetric Editorial Column */}
          <div className="lg:col-span-8">
            {/* Identity & Subtle Availability Indicator */}
            <motion.div
              {...fadeUp(0.05)}
              className="mb-7 flex flex-wrap items-center gap-4 text-xs font-mono uppercase tracking-[0.2em] text-[#B8AEC8]"
            >
              <span className="inline-flex items-center gap-2 border border-[#2E2545] bg-[#15121F]/80 px-3 py-1.5 text-[#FFF5ED]">
                <span className="text-[#FF4F9A]">{profile.name}</span>
                <span className="text-[#6E6485]">/</span>
                <span className="inline-flex items-center gap-1 text-[#B8AEC8]">
                  <MapPin className="h-3.5 w-3.5 text-[#35D4D0]" />
                  {profile.location}
                </span>
              </span>

              {profile.availability.active && (
                <span className="inline-flex items-center gap-2 border border-[#2E2545]/80 bg-[#15121F]/80 px-3 py-1.5 text-[#35D4D0] backdrop-blur-sm">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35D4D0] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#35D4D0]" />
                  </span>
                  <span className="tracking-[0.12em]">{profile.availability.label}</span>
                </span>
              )}
            </motion.div>

            {/* Main Expressive Typography */}
            <motion.h1
              {...fadeUp(0.14)}
              className="font-display text-[1.85rem] font-extrabold uppercase leading-[0.98] tracking-tight text-[#FFF5ED] sm:text-5xl md:text-6xl lg:text-[4.5rem]"
            >
              BUILDING THE FUTURE,{" "}
              <span className="bg-gradient-to-r from-[#FFE09A] via-[#FF8757] to-[#FF4F9A] bg-clip-text text-transparent">
                ONE DEPLOYMENT AT A TIME.
              </span>
            </motion.h1>

            {/* Supporting Stack Line */}
            <motion.p
              {...fadeUp(0.22)}
              className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#35D4D0] sm:text-sm"
            >
              {hero.supportingText}
            </motion.p>

            {/* Short Intro */}
            <motion.p
              {...fadeUp(0.3)}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#D7CFE6] sm:text-lg"
            >
              {hero.intro}
            </motion.p>

            {/* CTA & Social Bar */}
            <motion.div
              {...fadeUp(0.38)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-[#FF4F9A] to-[#FF8757] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#15121F] transition-transform duration-200 hover:-translate-y-0.5"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={profile.resumeUrl}
                download="Arasan-DevOps-Resume.pdf"
                className="inline-flex items-center gap-2.5 border border-[#3E3359] bg-[#15121F]/80 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#FFF5ED] transition-colors duration-200 hover:border-[#35D4D0] hover:text-[#35D4D0]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <div className="ml-1 flex items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Arasan on GitHub"
                  className="flex h-11 w-11 items-center justify-center border border-[#2E2545] bg-[#15121F]/75 text-[#B8AEC8] transition-colors hover:border-[#FF4F9A] hover:text-[#FF4F9A]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Arasan on LinkedIn"
                  className="flex h-11 w-11 items-center justify-center border border-[#2E2545] bg-[#15121F]/75 text-[#B8AEC8] transition-colors hover:border-[#35D4D0] hover:text-[#35D4D0]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Telemetry Plaque */}
          <motion.div
            {...fadeUp(0.42)}
            className="hidden lg:col-span-4 lg:flex lg:justify-end"
          >
            <div className="w-full max-w-[290px] border-l-2 border-[#FF4F9A] bg-[#15121F]/80 p-5 backdrop-blur-sm">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF8757]">
                STATION // VICE_DEVOPS
              </p>
              <p className="mt-2 font-display text-xl font-bold text-[#FFF5ED]">
                {profile.name}
              </p>
              <p className="mt-1 text-sm text-[#B8AEC8]">
                Cloud Infrastructure, Automation &amp; Agentic Operations
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#2E2545] pt-3 font-mono text-[11px] text-[#35D4D0]">
                <span>INDIA</span>
                <span>LAT 13.08 // E</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
