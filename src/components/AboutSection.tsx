"use client";

import React from "react";
import { portfolioConfig } from "@/config/portfolio";
import { Reveal } from "./MotionPrimitives";

export function AboutSection() {
  const { about } = portfolioConfig;

  return (
    <section
      id="about"
      className="relative border-t border-[#241D36] bg-[#15121F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF8757]">
                {about.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#FFF5ED] sm:text-5xl">
                {about.heading}
              </h2>
            </Reveal>

            <div className="mt-8 space-y-6 text-base leading-relaxed text-[#CFC6DF] sm:text-lg">
              {about.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.08 * (idx + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Compact Editorial Timeline */}
          <div className="lg:col-span-5 lg:pt-10">
            <Reveal delay={0.18}>
              <div className="border border-[#2A223D] bg-[#1A1528] p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-[#2A223D] pb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#35D4D0]">
                    CHAPTERS
                  </span>
                  <span className="font-mono text-xs text-[#7D7294]">
                    BTECH → ACCENTURE
                  </span>
                </div>

                <ol className="relative space-y-8 border-l border-[#342A4B] pl-6">
                  {about.timeline.map((item, idx) => {
                    const dotColors = [
                      "bg-[#FFE09A]",
                      "bg-[#FF4F9A]",
                      "bg-[#35D4D0]",
                    ];
                    return (
                      <li key={item.label} className="relative">
                        <span
                          className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ${
                            dotColors[idx % dotColors.length]
                          }`}
                        />
                        <h3 className="font-display text-lg font-bold text-[#FFF5ED]">
                          {item.label}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#B8AEC8]">
                          {item.detail}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
