"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Layers,
  Terminal,
  Wrench,
} from "lucide-react";
import { portfolioConfig, ProjectItem } from "@/config/portfolio";
import { Reveal } from "./MotionPrimitives";
import { GitHubIcon, MissionCoverArt } from "./ViceCityArt";

const accentMap = {
  pink: {
    border: "border-[#FF4F9A]",
    text: "text-[#FF4F9A]",
    bgSoft: "bg-[#FF4F9A]/10",
    dot: "bg-[#FF4F9A]",
  },
  cyan: {
    border: "border-[#35D4D0]",
    text: "text-[#35D4D0]",
    bgSoft: "bg-[#35D4D0]/10",
    dot: "bg-[#35D4D0]",
  },
  orange: {
    border: "border-[#FF8757]",
    text: "text-[#FF8757]",
    bgSoft: "bg-[#FF8757]/10",
    dot: "bg-[#FF8757]",
  },
  purple: {
    border: "border-[#8956D8]",
    text: "text-[#8956D8]",
    bgSoft: "bg-[#8956D8]/10",
    dot: "bg-[#8956D8]",
  },
};

export function ProjectsSection() {
  const { projects } = portfolioConfig;
  const [selectedId, setSelectedId] = useState<string>(projects.items[0].id);
  const prefersReduced = useReducedMotion();

  const activeProject: ProjectItem =
    projects.items.find((p) => p.id === selectedId) ?? projects.items[0];
  const accent = accentMap[activeProject.accentColor];

  return (
    <section
      id="projects"
      className="relative border-t border-[#241D36] bg-[#15121F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF4F9A]">
                {projects.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#FFF5ED] sm:text-5xl">
                {projects.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B8AEC8] sm:text-base">
              {projects.subheading}
            </p>
          </div>
        </Reveal>

        {/* Mission Selector Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.items.map((project) => {
            const isSelected = project.id === activeProject.id;
            const itemAccent = accentMap[project.accentColor];

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                className={`group relative flex flex-col justify-between border p-6 text-left transition-all duration-200 ${
                  isSelected
                    ? `${itemAccent.border} bg-[#1E182F]`
                    : "border-[#2A223D] bg-[#181425] hover:border-[#423661] hover:bg-[#1C172B]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.2em] ${
                      isSelected ? itemAccent.text : "text-[#8E82A6]"
                    }`}
                  >
                    {project.missionCode}
                  </span>
                  <span className="border border-[#2E2644] bg-[#15121F] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FFE09A]">
                    {project.status}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#FFF5ED] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#B8AEC8]">
                    {project.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#2A223D] pt-3 font-mono text-xs">
                  <span className="text-[#8E82A6]">
                    {project.technologies.slice(0, 4).join(" · ")}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isSelected ? itemAccent.text : "text-[#B8AEC8]"
                    }`}
                  >
                    {isSelected ? "ACTIVE BRIEF" : "SELECT"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Mission Dossier */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 border border-[#2C2442] bg-[#191427]"
          >
            {/* Large Visual Cover + Mission Header */}
            <div className="grid grid-cols-1 border-b border-[#2C2442] lg:grid-cols-12">
              <div className="relative min-h-[240px] border-b border-[#2C2442] sm:min-h-[300px] lg:col-span-6 lg:border-b-0 lg:border-r">
                <MissionCoverArt
                  projectId={activeProject.id}
                  accentColor={activeProject.accentColor}
                />
                <div className="absolute left-5 top-5 z-20 flex items-center gap-2 border border-[#2E2644] bg-[#15121F]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFF5ED]">
                  <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                  {activeProject.missionCode} {"//"} BRIEFING
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={`font-mono text-xs uppercase tracking-[0.2em] ${accent.text}`}>
                      {activeProject.status}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-extrabold text-[#FFF5ED] sm:text-4xl">
                    {activeProject.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#D7CFE6]">
                    {activeProject.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E82A6]">
                      TECHNOLOGY STACK
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#342B4D] bg-[#15121F] px-3 py-1 font-mono text-xs text-[#FFF5ED]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#2C2442] pt-6">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FFF5ED] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#15121F] transition-colors hover:bg-[#FFE09A]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub Repository
                  </a>

                  {activeProject.demoUrl ? (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#3E3359] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFF5ED] transition-colors hover:border-[#35D4D0] hover:text-[#35D4D0]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 border border-[#2C2442] bg-[#15121F] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#8E82A6]">
                      <Terminal className="h-3.5 w-3.5 text-[#35D4D0]" />
                      Demo Link Configurable in Config
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Architecture, Challenges, Implementation */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Architecture Overview */}
              <div className="border-b border-[#2C2442] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#35D4D0]">
                  <Layers className="h-4 w-4" />
                  Architecture Overview
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#CFC6DF]">
                  {activeProject.architectureOverview.summary}
                </p>

                <div className="mt-6 space-y-4">
                  {activeProject.architectureOverview.layers.map((layer, idx) => (
                    <div
                      key={layer.label}
                      className="border-l-2 border-[#35D4D0]/60 bg-[#15121F] p-4"
                    >
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FFF5ED]">
                        0{idx + 1}. {layer.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#B8AEC8]">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges & Implementation Details */}
              <div className="grid grid-cols-1 divide-y divide-[#2C2442] lg:col-span-7">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF8757]">
                    <Wrench className="h-4 w-4" />
                    Key Engineering Challenges
                  </div>
                  <ul className="mt-4 space-y-3">
                    {activeProject.challenges.map((challenge, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#CFC6DF]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF8757]" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF4F9A]">
                    <Cpu className="h-4 w-4" />
                    Implementation Details
                  </div>
                  <ul className="mt-4 space-y-3">
                    {activeProject.implementationDetails.map((detail, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#CFC6DF]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF4F9A]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Screenshots / Preview Slots */}
                <div className="p-6 sm:p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFE09A]">
                    Mission Previews &amp; Architecture Captures
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {activeProject.screenshots.map((shot) => (
                      <div
                        key={shot.title}
                        className="border border-[#2E2644] bg-[#15121F] p-4"
                      >
                        <div className="flex items-center justify-between border-b border-[#251E38] pb-2 font-mono text-[10px] uppercase tracking-widest text-[#35D4D0]">
                          <span>{shot.placeholderTag}</span>
                          <span>PREVIEW</span>
                        </div>
                        <p className="mt-3 font-display text-sm font-bold text-[#FFF5ED]">
                          {shot.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#9C90B3]">
                          {shot.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
