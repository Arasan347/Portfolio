"use client";

import React from "react";
import { portfolioConfig } from "@/config/portfolio";
import { Reveal } from "./MotionPrimitives";

export function SkillsSection() {
  const { skills } = portfolioConfig;

  return (
    <section
      id="skills"
      className="relative border-t border-[#241D36] bg-[#13101C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#2A223D] pb-10 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#35D4D0]">
                {skills.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#FFF5ED] sm:text-5xl">
                {skills.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B8AEC8] sm:text-base">
              {skills.subheading}
            </p>
          </div>
        </Reveal>

        {/* Editorial Architectural Grid — no generic progress bars */}
        <div className="mt-12 grid grid-cols-1 border-l border-t border-[#2A223D] sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((group, idx) => (
            <Reveal
              key={group.category}
              delay={0.04 * idx}
              className="group relative flex flex-col justify-between border-b border-r border-[#2A223D] bg-[#15121F] p-6 transition-colors duration-300 hover:bg-[#1B1629] sm:p-7"
            >
              {/* Top Accent Bar */}
              <div
                className="mb-6 h-[2px] w-10 transition-all duration-300 group-hover:w-16"
                style={{ backgroundColor: group.accent }}
              />

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#FFF5ED]">
                    {group.category}
                  </h3>
                  <span
                    className="font-mono text-xs font-medium"
                    style={{ color: group.accent }}
                  >
                    {group.index}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#2E2644] bg-[#1B1729] px-2.5 py-1 font-mono text-xs text-[#E4DCF0] transition-colors duration-200 group-hover:border-[#3E335A]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
