"use client";

import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Reveal } from "./MotionPrimitives";

const certAccentStyles = {
  pink: "border-t-[#FF4F9A] text-[#FF4F9A]",
  orange: "border-t-[#FF8757] text-[#FF8757]",
  cyan: "border-t-[#35D4D0] text-[#35D4D0]",
  yellow: "border-t-[#FFE09A] text-[#FFE09A]",
};

export function CertificationsSection() {
  const { certifications } = portfolioConfig;

  return (
    <section
      id="certifications"
      className="relative border-t border-[#241D36] bg-[#15121F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#8956D8]">
                {certifications.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#FFF5ED] sm:text-5xl">
                {certifications.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B8AEC8] sm:text-base">
              {certifications.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.items.map((cert, idx) => {
            const accent = certAccentStyles[cert.accentColor];
            const [borderColor, textColor] = accent.split(" ");

            return (
              <Reveal key={cert.id} delay={0.08 * idx}>
                <article
                  className={`flex h-full flex-col justify-between border border-[#2A223D] border-t-2 ${borderColor} bg-[#191427] p-6 transition-colors duration-200 hover:bg-[#1E182F] sm:p-8`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`font-mono text-xs uppercase tracking-[0.18em] ${textColor}`}
                      >
                        {cert.category}
                      </span>
                      <span className="border border-[#2E2644] bg-[#15121F] px-2.5 py-1 font-mono text-[11px] text-[#B8AEC8]">
                        {cert.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-[#FFF5ED]">
                      {cert.title}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[#8E82A6]">
                      {cert.issuer}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#CFC6DF]">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#27203A] pt-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8E82A6]">
                      <Award className={`h-4 w-4 ${textColor}`} />
                      Credential Record
                    </span>

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider ${textColor} hover:underline`}
                      >
                        View Credential
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E6485]">
                        Link / Image Slot Ready
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
