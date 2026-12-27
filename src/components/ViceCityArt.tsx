"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function FilmGrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="vice-grain pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-overlay"
    />
  );
}

export function MiamiSunsetBackdrop() {
  const { scrollY } = useScroll();
  const sunY = useTransform(scrollY, [0, 700], [0, 70]);
  const palmsY = useTransform(scrollY, [0, 700], [0, -35]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Pink-orange-purple atmospheric sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 78% 36%, rgba(255, 79, 154, 0.28) 0%, rgba(137, 86, 216, 0.22) 38%, rgba(21, 18, 31, 0.96) 78%), linear-gradient(180deg, #15121F 0%, #241638 45%, #15121F 100%)",
        }}
      />

      {/* Subtle horizon grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(53, 212, 208, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 79, 154, 0.22) 1px, transparent 1px)",
          backgroundSize: "56px 28px",
          maskImage: "linear-gradient(to top, black 10%, transparent 95%)",
          WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 95%)",
          transform: "perspective(500px) rotateX(48deg)",
          transformOrigin: "bottom",
        }}
      />

      {/* Parallax Sunset Disc */}
      <motion.div
        style={{ y: sunY }}
        className="absolute right-[-8%] top-[10%] h-[360px] w-[360px] sm:right-[4%] sm:top-[12%] sm:h-[460px] sm:w-[460px] lg:right-[8%] lg:h-[540px] lg:w-[540px]"
      >
        <svg
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full opacity-85"
        >
          <defs>
            <linearGradient id="viceSunGrad" x1="200" y1="20" x2="200" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE09A" />
              <stop offset="45%" stopColor="#FF8757" />
              <stop offset="85%" stopColor="#FF4F9A" />
              <stop offset="100%" stopColor="#8956D8" />
            </linearGradient>
            <mask id="sunSlices">
              <rect width="400" height="400" fill="white" />
              <rect x="0" y="218" width="400" height="8" fill="black" />
              <rect x="0" y="242" width="400" height="12" fill="black" />
              <rect x="0" y="272" width="400" height="16" fill="black" />
              <rect x="0" y="306" width="400" height="22" fill="black" />
              <rect x="0" y="346" width="400" height="30" fill="black" />
            </mask>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="url(#viceSunGrad)"
            mask="url(#sunSlices)"
          />
        </svg>
      </motion.div>

      {/* Distant coastal skyline silhouette */}
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-x-0 bottom-0 w-full text-[#110E1A] opacity-90"
        preserveAspectRatio="none"
      >
        <path
          d="M0 220V172H72V148H120V172H180V132H214V112H252V172H310V154H372V172H450V140H488V172H610V158H672V172H790V128H824V96H860V128H894V172H950V142H995V106H1038V142H1082V172H1136V116H1186V86H1220V116H1264V172H1320V136H1370V172H1440V220H0Z"
          fill="currentColor"
        />
        <line
          x1="0"
          y1="173"
          x2="1440"
          y2="173"
          stroke="#35D4D0"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
      </svg>

      {/* Parallax Palm Silhouettes (Right Side) */}
      <motion.div
        style={{ y: palmsY }}
        className="absolute bottom-0 right-[-40px] w-[320px] sm:right-0 sm:w-[440px] lg:w-[540px]"
      >
        <PalmClusterSVG />
      </motion.div>

      {/* Bottom fade into midnight background */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#15121F] via-[#15121F]/80 to-transparent" />
    </div>
  );
}

export function PalmClusterSVG({ className = "w-full h-auto text-[#0E0B16]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Tall Right Palm */}
      <path
        d="M368 460C368 360 388 268 416 186C420 174 426 176 423 188C398 272 384 360 384 460H368Z"
        fill="currentColor"
      />
      {/* Fronds for Tall Palm */}
      <path
        d="M418 182C374 142 322 146 276 176C320 162 368 164 410 190L418 182Z"
        fill="currentColor"
      />
      <path
        d="M420 182C396 122 346 98 294 106C342 114 384 138 412 186L420 182Z"
        fill="currentColor"
      />
      <path
        d="M422 180C444 122 486 102 520 110C486 122 454 144 428 186L422 180Z"
        fill="currentColor"
      />
      <path
        d="M422 184C462 152 496 158 520 184C490 174 456 174 424 192L422 184Z"
        fill="currentColor"
      />
      <path
        d="M414 188C382 204 348 228 326 262C356 238 386 216 416 196L414 188Z"
        fill="currentColor"
      />
      <path
        d="M422 188C452 208 482 234 502 272C474 244 446 218 418 196L422 188Z"
        fill="currentColor"
      />

      {/* Secondary Left Leaning Palm */}
      <path
        d="M250 460C256 382 246 308 214 238C210 228 202 232 206 242C234 312 240 384 234 460H250Z"
        fill="currentColor"
      />
      <path
        d="M210 236C164 210 116 218 76 246C116 232 162 230 204 244L210 236Z"
        fill="currentColor"
      />
      <path
        d="M212 234C186 184 142 166 96 176C140 182 178 202 206 240L212 234Z"
        fill="currentColor"
      />
      <path
        d="M214 234C244 188 286 178 324 194C286 194 250 208 220 240L214 234Z"
        fill="currentColor"
      />
      <path
        d="M214 240C254 234 292 248 318 278C284 260 250 250 216 248L214 240Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MissionCoverArt({
  projectId,
  accentColor,
}: {
  projectId: string;
  accentColor: "pink" | "cyan" | "orange" | "purple";
}) {
  const isNexus = projectId === "nexusops-ai";
  const primary =
    accentColor === "pink"
      ? "#FF4F9A"
      : accentColor === "cyan"
        ? "#35D4D0"
        : accentColor === "orange"
          ? "#FF8757"
          : "#8956D8";
  const secondary = isNexus ? "#8956D8" : "#FF8757";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#110E1A]">
      {/* Atmospheric gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isNexus
            ? "radial-gradient(circle at 75% 30%, rgba(255,79,154,0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(137,86,216,0.24), transparent 50%), #110E1A"
            : "radial-gradient(circle at 75% 30%, rgba(53,212,208,0.25), transparent 55%), radial-gradient(circle at 20% 80%, rgba(255,135,87,0.22), transparent 50%), #110E1A",
        }}
      />

      {/* Technical Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, ${primary}22 1px, transparent 1px), linear-gradient(to bottom, ${primary}22 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Vector Architecture Illustration */}
      {isNexus ? (
        <svg
          viewBox="0 0 600 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 h-full w-full"
        >
          {/* Sunset Ring */}
          <circle cx="430" cy="145" r="88" stroke={primary} strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="430" cy="145" r="56" fill={primary} fillOpacity="0.08" stroke={primary} strokeOpacity="0.55" strokeWidth="1.5" />

          {/* Agentic Nodes & Telemetry Paths */}
          <path d="M120 160H250L315 110H430" stroke={primary} strokeWidth="2" strokeOpacity="0.7" />
          <path d="M120 160L250 220H350L430 145" stroke={secondary} strokeWidth="2" strokeOpacity="0.7" />
          <path d="M250 160V220" stroke="#35D4D0" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Node Boxes */}
          <rect x="64" y="136" width="84" height="48" rx="4" fill="#1C172B" stroke="#35D4D0" strokeWidth="1.5" />
          <text x="106" y="158" textAnchor="middle" fill="#FFF5ED" fontSize="10" fontFamily="monospace">PROMETHEUS</text>
          <text x="106" y="172" textAnchor="middle" fill="#35D4D0" fontSize="8" fontFamily="monospace">SIGNALS</text>

          <rect x="210" y="136" width="84" height="48" rx="4" fill="#1C172B" stroke={primary} strokeWidth="1.5" />
          <text x="252" y="158" textAnchor="middle" fill="#FFF5ED" fontSize="10" fontFamily="monospace">LLM AGENT</text>
          <text x="252" y="172" textAnchor="middle" fill={primary} fontSize="8" fontFamily="monospace">REASONING</text>

          <rect x="210" y="200" width="84" height="42" rx="4" fill="#1C172B" stroke={secondary} strokeWidth="1.5" />
          <text x="252" y="224" textAnchor="middle" fill="#FFF5ED" fontSize="10" fontFamily="monospace">GRAFANA</text>

          <circle cx="430" cy="145" r="24" fill="#15121F" stroke="#FFE09A" strokeWidth="2" />
          <text x="430" y="149" textAnchor="middle" fill="#FFE09A" fontSize="11" fontFamily="monospace" fontWeight="bold">K8s</text>

          {/* Subtle Palm Accent */}
          <path d="M540 320C540 272 548 232 560 198" stroke="#FFF5ED" strokeOpacity="0.14" strokeWidth="4" strokeLinecap="round" />
          <path d="M560 198C536 184 514 190 498 206" stroke="#FFF5ED" strokeOpacity="0.14" strokeWidth="3" strokeLinecap="round" />
          <path d="M560 198C576 178 590 180 600 192" stroke="#FFF5ED" strokeOpacity="0.14" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 600 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 h-full w-full"
        >
          {/* Horizon Arc */}
          <path d="M60 250C180 190 420 190 540 250" stroke={secondary} strokeOpacity="0.3" strokeWidth="1.5" />
          {/* Portal -> CI -> GitOps -> K8s */}
          <path d="M128 155H225" stroke={primary} strokeWidth="2" />
          <path d="M315 155H385" stroke={secondary} strokeWidth="2" />
          <path d="M475 155H520" stroke="#FFE09A" strokeWidth="2" />

          <rect x="48" y="125" width="96" height="60" rx="4" fill="#1C172B" stroke={primary} strokeWidth="1.5" />
          <text x="96" y="152" textAnchor="middle" fill="#FFF5ED" fontSize="10" fontFamily="monospace">BACKSTAGE</text>
          <text x="96" y="168" textAnchor="middle" fill={primary} fontSize="8" fontFamily="monospace">SELF-SERVICE</text>

          <rect x="215" y="110" width="104" height="40" rx="4" fill="#1C172B" stroke="#8956D8" strokeWidth="1.5" />
          <text x="267" y="134" textAnchor="middle" fill="#FFF5ED" fontSize="10" fontFamily="monospace">TERRAFORM</text>

          <rect x="215" y="162" width="104" height="40" rx="4" fill="#1C172B" stroke="#FF4F9A" strokeWidth="1.5" />
          <text x="267" y="186" textAnchor="middle" fill="#FFF5ED" fontSize="10" fontFamily="monospace">GH ACTIONS</text>

          <rect x="380" y="125" width="96" height="60" rx="4" fill="#1C172B" stroke={secondary} strokeWidth="1.5" />
          <text x="428" y="152" textAnchor="middle" fill="#FFF5ED" fontSize="10" fontFamily="monospace">ARGO CD</text>
          <text x="428" y="168" textAnchor="middle" fill={secondary} fontSize="8" fontFamily="monospace">GITOPS SYNC</text>

          <circle cx="536" cy="155" r="24" fill="#15121F" stroke="#35D4D0" strokeWidth="2" />
          <text x="536" y="159" textAnchor="middle" fill="#35D4D0" fontSize="10" fontFamily="monospace" fontWeight="bold">EKS</text>
        </svg>
      )}
    </div>
  );
}
