"use client";

import React from "react";
import { Building2, GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Reveal } from "./MotionPrimitives";

export function ExperienceSection() {
  const { experience } = portfolioConfig;

  return (
    <section
      id="experience"
      className="relative border-t border-[#241D36] bg-[#13101C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FFE09A]">
            {experience.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#FFF5ED] sm:text-5xl">
            {experience.heading}
          </h2>
        </Reveal>

        <div className="relative mt-14 space-y-10 border-l border-[#2E2545] pl-6 sm:pl-10">
          {experience.items.map((item, idx) => {
            const isCurrent = item.period.toLowerCase() === "current";
            const Icon = item.type === "Education" ? GraduationCap : Building2;

            return (
              <Reveal key={item.id} delay={0.1 * idx}>
                <div className="relative border border-[#2A223D] bg-[#161222] p-6 sm:p-8">
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[33px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#13101C] sm:-left-[49px] ${
                      isCurrent ? "bg-[#FF4F9A]" : "bg-[#35D4D0]"
                    }`}
                  />

                  <div className="flex flex-col justify-between gap-4 border-b border-[#251E37] pb-5 md:flex-row md:items-center">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 ${
                            isCurrent ? "text-[#FF4F9A]" : "text-[#35D4D0]"
                          }`}
                        />
                        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF8757]">
                          {item.organization}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[#FFF5ED]">
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span
                        className={`border px-3 py-1 uppercase tracking-wider ${
                          isCurrent
                            ? "border-[#FF4F9A]/50 bg-[#FF4F9A]/10 text-[#FF4F9A]"
                            : "border-[#2E2644] bg-[#15121F] text-[#B8AEC8]"
                        }`}
                      >
                        {item.period}
                      </span>
                      <span className="border border-[#2E2644] bg-[#15121F] px-3 py-1 text-[#B8AEC8]">
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#D7CFE6]">
                    {item.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-3 border border-[#241D36] bg-[#15121F]/70 p-3.5 text-sm leading-relaxed text-[#B8AEC8]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#35D4D0]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
