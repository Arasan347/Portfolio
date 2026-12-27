import React from "react";
import { portfolioConfig } from "@/config/portfolio";

export function Footer() {
  const { profile } = portfolioConfig;

  return (
    <footer className="border-t border-[#241D36] bg-[#110E1A] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-12">
        <div className="font-mono text-xs text-[#8E82A6]">
          <span className="text-[#FFF5ED]">{profile.name}</span> {"//"}{" "}
          <span>{profile.role}</span> {"//"} <span>{profile.location}</span>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-[#8E82A6]">
          <a href="#top" className="transition-colors hover:text-[#FFE09A]">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
