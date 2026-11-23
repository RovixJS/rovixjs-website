import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  TerminalIcon,
  PlayIcon,
  PauseIcon,
  RotateCcwIcon,
  CheckIcon,
  LayersIcon,
  ShieldIcon,
  GitBranchIcon,
  TypeScriptLogo,
  DrizzleLogo,
  PostgreSqlLogo,
  PnpmLogo,
  RovixMark,
  RovixLogo,
  ZodLogo,
  EnterKeyIcon,
  ZapIcon,
  BoxIcon,
  ChevronRightIcon,
} from "./Icons.js";

export const STEPS = [
  { id: 1, label: "Prompt", timeLabel: "scene-prompt" },
  { id: 2, label: "Initialize", timeLabel: "scene-init" },
  { id: 3, label: "Interactive Setup", timeLabel: "scene-config" },
  { id: 4, label: "Package Box", timeLabel: "scene-box" },
  { id: 5, label: "Emergence", timeLabel: "scene-emergence-settled" },
  { id: 6, label: "Scaffolded", timeLabel: "scene-scaffolded" },
];

export interface WizardQuestionDef {
  id: string;
  question: string;
  options: { label: string; desc?: string }[];
  initialIdx: number;
  finalIdx: number;
  answerText: string;
}

const WIZARD_QUESTIONS: WizardQuestionDef[] = [
  {
    id: "starter",
    question: "Select starter template:",
    options: [
      {
        label: "Database Starter",
        desc: "Integrated ORM, migrations & health probes",
      },
      { label: "Minimal API", desc: "Stateless lightweight HTTP service" },
    ],
    initialIdx: 0,
    finalIdx: 0,
    answerText: "Database Starter (Integrated ORM & health probes)",
  },
  {
    id: "database",
    question: "Select database engine:",
    options: [
      { label: "MySQL", desc: "Relational database adapter" },
      { label: "PostgreSQL", desc: "Connection pooling & health probes" },
      { label: "SQLite", desc: "Embedded file-based database" },
      {
        label: "MongoDB",
        desc: "Document ODM engine via @rovixjs/db-mongoose",
      },
    ],
    initialIdx: 0,
    finalIdx: 1,
    answerText: "PostgreSQL (Connection pooling & health probes)",
  },
  {
    id: "orm",
    question: "Select ORM / Query Builder:",
    options: [
      {
        label: "Drizzle ORM",
        desc: "@rovixjs/db-drizzle — type-safe & zero overhead",
      },
      { label: "Prisma ORM", desc: "@rovixjs/db-prisma adapter" },
      { label: "Mongoose", desc: "@rovixjs/db-mongoose ODM" },
      { label: "None", desc: "Raw SQL connections" },
    ],
    initialIdx: 0,
    finalIdx: 0,
    answerText: "Drizzle ORM (@rovixjs/db-drizzle — type-safe & zero overhead)",
  },
  {
    id: "validation",
    question: "Select validation library:",
    options: [
      { label: "Zod", desc: "Standard Schema V1 via @rovixjs/validation" },
      { label: "TypeBox", desc: "JSON Schema compiler validation" },
      { label: "Valibot", desc: "Modular lightweight schema library" },
    ],
    initialIdx: 0,
    finalIdx: 0,
    answerText: "Zod (Standard Schema V1 via @rovixjs/validation)",
  },
  {
    id: "security",
    question: "Configure security & defense:",
    options: [
      {
        label: "Defense-in-Depth",
        desc: "@rovixjs/security — CSP Nonces & Rate Limiting",
      },
      { label: "Basic", desc: "Standard security headers only" },
    ],
    initialIdx: 0,
    finalIdx: 0,
    answerText:
      "Defense-in-Depth (@rovixjs/security — CSP Nonces & Rate Limiting)",
  },
  {
    id: "pm",
    question: "Select package manager:",
    options: [
      {
        label: "pnpm",
        desc: "Fast, disk-efficient symlinked store (auto-detected)",
      },
      { label: "npm", desc: "Default Node.js package manager" },
      { label: "bun", desc: "Fast all-in-one JavaScript runtime" },
    ],
    initialIdx: 0,
    finalIdx: 0,
    answerText: "pnpm (Fast, disk-efficient symlinked store)",
  },
];

const SMART_CONFIG_MODULES = [
  {
    id: "core",
    title: "@rovixjs/core",
    badge: "Container DI",
    desc: "Pre-wired container injection & module lifecycle probes",
    tag: "Container Wired",
    icon: <RovixLogo className="w-4 h-4 text-[#D95D39]" />,
  },
  {
    id: "database",
    title: "PostgreSQL Pool",
    badge: "@rovixjs/database",
    desc: "Connection pooling, health probes & transactional staging",
    tag: "Pool Configured",
    icon: <PostgreSqlLogo className="w-4 h-4" />,
  },
  {
    id: "orm",
    title: "Drizzle ORM",
    badge: "drizzle.config.ts",
    desc: "Generated drizzle.config.ts & type-safe SQL schema mappings",
    tag: "Schema Generated",
    icon: <DrizzleLogo className="w-4 h-4" />,
  },
  {
    id: "validation",
    title: "Zod Schema V1",
    badge: "@rovixjs/validation",
    desc: "Standard Schema V1 route contracts for zero-overhead validation",
    tag: "Contracts Linked",
    icon: <ZodLogo className="w-4 h-4" />,
  },
  {
    id: "security",
    title: "@rovixjs/security",
    badge: "Defense-in-Depth",
    desc: "Automated cryptographic CSP nonces & TokenBucket rate limiter",
    tag: "Shield Armed",
    icon: <ShieldIcon className="w-4 h-4 text-[#D95D39]" />,
  },
  {
    id: "pm",
    title: "pnpm Workspace",
    badge: "pnpm-lock.yaml",
    desc: "Disk-efficient symlinked dependencies and instant cold boot",
    tag: "Symlinks Ready",
    icon: <PnpmLogo className="w-4 h-4" />,
  },
];

export interface EmergingPackageItem {
  id: string;
  name: string;
  version: string;
  role: string;
  icon: React.ReactNode;
  accent: string;
  destX: number;
  destY: number;
  destZ: number;
  rotX: number;
  rotY: number;
  mobX: number;
  mobY: number;
}

const EMERGING_PACKAGES: EmergingPackageItem[] = [
  {
    id: "typescript",
    name: "TypeScript",
    version: "v5.7.3",
    role: "Strict Typing & ESM NodeNext",
    icon: <TypeScriptLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#3178C6]/50 bg-[#1E2128]/95 text-[#3178C6]",
    destX: -340,
    destY: -155,
    destZ: 60,
    rotX: -8,
    rotY: 10,
    mobX: -92,
    mobY: -135,
  },
  {
    id: "core",
    name: "@rovixjs/core",
    version: "workspace",
    role: "Container DI & Lifecycle Engine",
    icon: <RovixMark className="w-6 h-6 shrink-0" />,
    accent: "border-[#D95D39]/50 bg-[#1E2128]/95 text-[#D95D39]",
    destX: 0,
    destY: -225,
    destZ: 25,
    rotX: -10,
    rotY: 0,
    mobX: 0,
    mobY: -185,
  },
  {
    id: "drizzle",
    name: "Drizzle ORM",
    version: "v0.38.0",
    role: "Type-Safe SQL & Migrations",
    icon: <DrizzleLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#C59B6D]/50 bg-[#1E2128]/95 text-[#C59B6D]",
    destX: 340,
    destY: -155,
    destZ: 60,
    rotX: -8,
    rotY: -10,
    mobX: 92,
    mobY: -135,
  },
  {
    id: "security",
    name: "@rovixjs/security",
    version: "workspace",
    role: "Dynamic CSP Nonces & Rate Limiter",
    icon: <RovixLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#D95D39]/50 bg-[#1E2128]/95 text-[#D95D39]",
    destX: -370,
    destY: 10,
    destZ: -25,
    rotX: 0,
    rotY: 16,
    mobX: -98,
    mobY: -10,
  },
  {
    id: "router",
    name: "@rovixjs/router",
    version: "workspace",
    role: "Dual Radix Microsecond Router",
    icon: <RovixLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#D95D39]/50 bg-[#1E2128]/95 text-[#D95D39]",
    destX: 370,
    destY: 10,
    destZ: 85,
    rotX: 0,
    rotY: -16,
    mobX: 98,
    mobY: -10,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    version: "v8.13.1",
    role: "Connection Pool & Health Probes",
    icon: <PostgreSqlLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#336791]/50 bg-[#1E2128]/95 text-[#588BAE]",
    destX: -310,
    destY: 170,
    destZ: 60,
    rotX: 8,
    rotY: 8,
    mobX: -92,
    mobY: 120,
  },
  {
    id: "zod",
    name: "Zod",
    version: "v3.24.1",
    role: "Standard Schema V1 Validation Engine",
    icon: <ZodLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#3068B7]/50 bg-[#1E2128]/95 text-[#60A5FA]",
    destX: 310,
    destY: 170,
    destZ: 60,
    rotX: 8,
    rotY: -8,
    mobX: 92,
    mobY: 120,
  },
  {
    id: "pnpm",
    name: "pnpm",
    version: "v9.15.0",
    role: "Fast Symlinked Dependency Manager",
    icon: <PnpmLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#F69220]/40 bg-[#1E2128]/95 text-[#F69220]",
    destX: 0,
    destY: 225,
    destZ: 80,
    rotX: 10,
    rotY: 0,
    mobX: 0,
    mobY: 165,
  },
];

interface ScaffoldFileItem {
  name: string;
  isDir?: boolean;
  indent: number;
  type?: "ts" | "json" | "config" | "dir";
  desc: string;
}

const SCAFFOLD_PROJECT_TREE: ScaffoldFileItem[] = [
  {
    name: "my-app/",
    isDir: true,
    indent: 0,
    type: "dir",
    desc: "Project root workspace",
  },
  {
    name: "src/",
    isDir: true,
    indent: 1,
    type: "dir",
    desc: "Pure TypeScript application source",
  },
  {
    name: "features/users/",
    isDir: true,
    indent: 2,
    type: "dir",
    desc: "Domain-driven feature module",
  },
  {
    name: "users.controller.ts",
    indent: 3,
    type: "ts",
    desc: "Dual-radix route handlers & DI injection",
  },
  {
    name: "users.service.ts",
    indent: 3,
    type: "ts",
    desc: "Business logic & Drizzle PostgreSQL queries",
  },
  {
    name: "users.schema.ts",
    indent: 3,
    type: "ts",
    desc: "Zod Standard Schema V1 validation contracts",
  },
  {
    name: "app.ts",
    indent: 2,
    type: "ts",
    desc: "Rovix container setup & feature registration",
  },
  {
    name: "server.ts",
    indent: 2,
    type: "ts",
    desc: "HTTP server bootstrap, health probes & lifecycle",
  },
  {
    name: "config.ts",
    indent: 2,
    type: "ts",
    desc: "Type-safe environment configuration",
  },
  {
    name: "drizzle/",
    isDir: true,
    indent: 1,
    type: "dir",
    desc: "Database migrations & relational schemas",
  },
  {
    name: "schema.ts",
    indent: 2,
    type: "ts",
    desc: "PostgreSQL table schema definitions",
  },
  {
    name: "drizzle.config.ts",
    indent: 1,
    type: "config",
    desc: "Drizzle ORM & PostgreSQL migration config",
  },
  {
    name: "package.json",
    indent: 1,
    type: "json",
    desc: "Pure ESM NodeNext dependencies",
  },
  {
    name: "tsconfig.json",
    indent: 1,
    type: "config",
    desc: "Strict ESM NodeNext TypeScript compiler options",
  },
];

const INDENT_CLASSES = ["pl-1", "pl-4", "pl-7", "pl-10", "pl-12"];

export function CliAnimation() {
  const [activeStepId, setActiveStepId] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // References for GSAP timeline control
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalConsoleRef = useRef<HTMLDivElement>(null);
  const typedCommandRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const enterKeyRef = useRef<HTMLSpanElement>(null);
  const startupSectionRef = useRef<HTMLDivElement>(null);
  const wizardContainerRef = useRef<HTMLDivElement>(null);

  // Question element refs
  const questionWrappersRef = useRef<(HTMLDivElement | null)[]>([]);
  const questionOptionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const questionAnswersRef = useRef<(HTMLDivElement | null)[]>([]);
  const cursorPointersRef = useRef<(HTMLSpanElement | null)[][]>([]);
  const smartConfigCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // 3D Emergence Stage refs
  const emergenceStageRef = useRef<HTMLDivElement>(null);
  const boxSceneRef = useRef<HTMLDivElement>(null);
  const boxLidRef = useRef<HTMLDivElement>(null);
  const boxInteriorRef = useRef<HTMLDivElement>(null);
  const boxBeamRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<(HTMLDivElement | null)[]>([]);
  const emergingBadgesRef = useRef<(HTMLDivElement | null)[]>([]);

  // Final Project Reveal stage refs
  const revealSectionRef = useRef<HTMLDivElement>(null);
  const treeItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const revealCardsRef = useRef<HTMLDivElement>(null);

  const masterTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const commandText = "npx rovix my-app";

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  // Build the master cinematic animation timeline
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = window.innerWidth < 640;
    const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      // Reduced motion fallback
      if (prefersReducedMotion) {
        if (typedCommandRef.current)
          typedCommandRef.current.textContent = commandText;
        if (startupSectionRef.current)
          gsap.set(startupSectionRef.current, { opacity: 1, display: "block" });
        if (wizardContainerRef.current)
          gsap.set(wizardContainerRef.current, {
            opacity: 1,
            display: "block",
          });
        questionAnswersRef.current.forEach((ans) => {
          if (ans) gsap.set(ans, { opacity: 1, display: "flex" });
        });
        questionOptionsRef.current.forEach((opts) => {
          if (opts) gsap.set(opts, { display: "none" });
        });
        smartConfigCardsRef.current.forEach((card) => {
          if (card)
            gsap.set(card, {
              opacity: 1,
              borderColor: "rgba(16, 185, 129, 0.4)",
            });
        });
        if (emergenceStageRef.current)
          gsap.set(emergenceStageRef.current, { opacity: 1, display: "flex" });
        if (boxSceneRef.current)
          gsap.set(boxSceneRef.current, {
            opacity: 1,
            scale: isMobile ? 0.75 : 1,
            rotateX: -20,
            rotateY: 32,
          });
        if (boxLidRef.current) gsap.set(boxLidRef.current, { rotateX: -125 });
        if (boxInteriorRef.current)
          gsap.set(boxInteriorRef.current, { opacity: 1 });
        if (boxBeamRef.current) gsap.set(boxBeamRef.current, { opacity: 0.85 });
        emergingBadgesRef.current.forEach((badge, idx) => {
          if (!badge) return;
          const pkg = EMERGING_PACKAGES[idx];
          const targetX = isMobile
            ? pkg.mobX
            : isTablet
              ? pkg.destX * 0.72
              : pkg.destX;
          const targetY = isMobile
            ? pkg.mobY
            : isTablet
              ? pkg.destY * 0.75
              : pkg.destY;
          gsap.set(badge, {
            opacity: 1,
            x: targetX,
            y: targetY,
            z: pkg.destZ,
            scale: 1,
            rotationX: pkg.rotX,
            rotationY: pkg.rotY,
          });
        });
        if (revealSectionRef.current)
          gsap.set(revealSectionRef.current, { opacity: 1, display: "block" });
        setActiveStepId(6);
        return;
      }

      // Master Timeline Configuration
      const masterTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 3.5,
      });
      masterTimelineRef.current = masterTl;

      // ==========================================
      // SCENE 1: TERMINAL INTRODUCTION & COMMAND TYPING
      // ==========================================
      masterTl.addLabel("scene-prompt");
      masterTl.call(() => {
        setActiveStepId(1);
        if (terminalConsoleRef.current)
          gsap.set(terminalConsoleRef.current, {
            display: "block",
            opacity: 1,
          });
        if (emergenceStageRef.current)
          gsap.set(emergenceStageRef.current, { display: "none", opacity: 0 });
        if (revealSectionRef.current)
          gsap.set(revealSectionRef.current, { display: "none", opacity: 0 });
      });

      // Reset initial state
      gsap.set(typedCommandRef.current, { textContent: "" });
      gsap.set(cursorRef.current, { opacity: 1 });
      gsap.set(enterKeyRef.current, { opacity: 0 });
      gsap.set(startupSectionRef.current, { opacity: 0, display: "none" });
      gsap.set(wizardContainerRef.current, { opacity: 0, display: "none" });
      gsap.set(emergenceStageRef.current, { opacity: 0, display: "none" });
      gsap.set(revealSectionRef.current, { opacity: 0, display: "none" });

      // Reset smart config cards
      smartConfigCardsRef.current.forEach((card) => {
        if (card)
          gsap.set(card, {
            opacity: 0.35,
            borderColor: "rgba(38, 42, 51, 0.8)",
          });
      });

      // Realistic progressive character typing: `npx rovix my-app`
      for (let i = 1; i <= commandText.length; i++) {
        const partial = commandText.slice(0, i);
        masterTl.to(
          {},
          {
            duration: 0.045,
            onStart: () => {
              if (typedCommandRef.current) {
                typedCommandRef.current.textContent = partial;
              }
            },
          },
        );
      }

      // Visual Return / Enter key press indicator
      masterTl.to(enterKeyRef.current, { opacity: 1, duration: 0.15 });
      masterTl.to(enterKeyRef.current, {
        opacity: 0,
        duration: 0.2,
        delay: 0.25,
      });

      // ==========================================
      // SCENE 2: CLI INITIALIZATION & DIAGNOSTICS
      // ==========================================
      masterTl.addLabel("scene-init");
      masterTl.call(() => {
        setActiveStepId(2);
        if (terminalConsoleRef.current)
          gsap.set(terminalConsoleRef.current, {
            display: "block",
            opacity: 1,
          });
        if (emergenceStageRef.current)
          gsap.set(emergenceStageRef.current, { display: "none", opacity: 0 });
        if (revealSectionRef.current)
          gsap.set(revealSectionRef.current, { display: "none", opacity: 0 });
      });

      masterTl.to(startupSectionRef.current, {
        display: "block",
        opacity: 1,
        duration: 0.35,
        ease: "power2.out",
      });

      // Pause to let developer read diagnostic checkmarks
      masterTl.to({}, { duration: 0.5 });

      // ==========================================
      // SCENE 3: INTERACTIVE CLI SETUP & SMART PACKAGE SELECTION
      // ==========================================
      masterTl.addLabel("scene-config");
      masterTl.call(() => {
        setActiveStepId(3);
        if (terminalConsoleRef.current)
          gsap.set(terminalConsoleRef.current, {
            display: "block",
            opacity: 1,
          });
        if (emergenceStageRef.current)
          gsap.set(emergenceStageRef.current, { display: "none", opacity: 0 });
        if (revealSectionRef.current)
          gsap.set(revealSectionRef.current, { display: "none", opacity: 0 });
      });

      masterTl.to(wizardContainerRef.current, {
        display: "block",
        opacity: 1,
        duration: 0.35,
        ease: "power2.out",
      });

      // Step through questions and reactively highlight RovixJS intelligent configuration
      WIZARD_QUESTIONS.forEach((q, qIdx) => {
        const optionsEl = questionOptionsRef.current[qIdx];
        const answerEl = questionAnswersRef.current[qIdx];
        const configCard = smartConfigCardsRef.current[qIdx];

        if (!optionsEl || !answerEl) return;

        // If question requires moving cursor pointer
        if (q.initialIdx !== q.finalIdx) {
          const fromPointer = cursorPointersRef.current[qIdx]?.[q.initialIdx];
          const toPointer = cursorPointersRef.current[qIdx]?.[q.finalIdx];

          masterTl.to({}, { duration: 0.22 });
          if (fromPointer && toPointer) {
            masterTl.to(fromPointer, { opacity: 0, duration: 0.1 });
            masterTl.to(toPointer, { opacity: 1, duration: 0.1 }, "<");
          }
        }

        masterTl.to({}, { duration: 0.18 });

        // Confirm answer transition
        masterTl.to(optionsEl, {
          display: "none",
          duration: 0.12,
        });
        masterTl.to(answerEl, {
          display: "flex",
          opacity: 1,
          duration: 0.18,
        });

        // Visually activate corresponding Smart Configuration card
        if (configCard) {
          masterTl.to(
            configCard,
            {
              opacity: 1,
              borderColor: "rgba(16, 185, 129, 0.45)",
              backgroundColor: "rgba(30, 33, 40, 0.98)",
              duration: 0.25,
              ease: "power2.out",
            },
            "<",
          );
        }
      });

      // Pause to let developer view the full configured package manifest
      masterTl.to({}, { duration: 0.85 });

      // Transition out of Terminal Console View
      masterTl.to(terminalConsoleRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: "power2.inOut",
        onComplete: () => {
          if (terminalConsoleRef.current)
            gsap.set(terminalConsoleRef.current, { display: "none" });
        },
      });

      // ==========================================
      // SCENE 4: 3D PACKAGE ASSEMBLY BOX
      // ==========================================
      masterTl.addLabel("scene-box");
      masterTl.call(() => {
        setActiveStepId(4);
        if (terminalConsoleRef.current)
          gsap.set(terminalConsoleRef.current, { display: "none", opacity: 0 });
        if (emergenceStageRef.current)
          gsap.set(emergenceStageRef.current, { display: "flex", opacity: 1 });
        if (revealSectionRef.current)
          gsap.set(revealSectionRef.current, { display: "none", opacity: 0 });
      });

      masterTl.to(emergenceStageRef.current, {
        display: "flex",
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      });

      // 1. The 3D box enters center stage
      masterTl.to(boxSceneRef.current, {
        opacity: 1,
        scale: isMobile ? 0.75 : 1,
        rotateX: -20,
        rotateY: 32,
        duration: 0.85,
        ease: "power2.out",
      });

      // 2. The box lid hinges open backwards in 3D
      masterTl.to(boxLidRef.current, {
        rotateX: -125,
        duration: 0.95,
        ease: "power2.inOut",
      });

      // 3. Interior glowing cavity bursts open
      masterTl.to(
        boxInteriorRef.current,
        {
          opacity: 1,
          scale: 1.15,
          duration: 0.45,
          ease: "power2.out",
        },
        "<0.25",
      );

      masterTl.to(
        boxBeamRef.current,
        {
          opacity: 0.85,
          duration: 0.55,
          ease: "power2.out",
        },
        "<",
      );

      // 4. Particle embers erupt upward from the core
      masterTl.to(
        particlesRef.current,
        {
          opacity: 0.9,
          y: -75,
          scale: 1.3,
          stagger: 0.07,
          duration: 0.95,
          ease: "power1.out",
        },
        "<0.1",
      );

      // ==========================================
      // SCENE 5: PACKAGE ASSEMBLY EMERGENCE
      // ==========================================
      masterTl.addLabel("scene-emergence-settled");
      masterTl.call(() => {
        setActiveStepId(5);
        if (terminalConsoleRef.current)
          gsap.set(terminalConsoleRef.current, { display: "none", opacity: 0 });
        if (emergenceStageRef.current)
          gsap.set(emergenceStageRef.current, { display: "flex", opacity: 1 });
        if (revealSectionRef.current)
          gsap.set(revealSectionRef.current, { display: "none", opacity: 0 });
      });

      // Package logos smoothly emerge from deep inside the open box
      EMERGING_PACKAGES.forEach((pkg, idx) => {
        const badge = emergingBadgesRef.current[idx];
        if (!badge) return;

        const targetX = isMobile
          ? pkg.mobX
          : isTablet
            ? pkg.destX * 0.72
            : pkg.destX;
        const targetY = isMobile
          ? pkg.mobY
          : isTablet
            ? pkg.destY * 0.75
            : pkg.destY;

        const emergenceTl = gsap.timeline();

        emergenceTl.fromTo(
          badge,
          {
            opacity: 0,
            x: 0,
            y: 30,
            z: -10,
            scale: 0.18,
            rotationX: 0,
            rotationY: 0,
          },
          {
            opacity: 1,
            x: 0,
            y: -95,
            z: 35,
            scale: 0.65,
            duration: 0.36,
            ease: "power2.out",
          },
        );

        emergenceTl.to(badge, {
          x: targetX,
          y: targetY,
          z: pkg.destZ,
          scale: 1,
          rotationX: pkg.rotX,
          rotationY: pkg.rotY,
          duration: 0.82,
          ease: "back.out(1.25)",
        });

        masterTl.add(emergenceTl, `<${idx === 0 ? "0.08" : "0.1"}`);
      });

      // Floating orbital constellation around the open container
      masterTl.to(emergingBadgesRef.current, {
        y: "+=8",
        z: "+=12",
        rotationZ: "+=1.5",
        duration: 2.6,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut",
        stagger: {
          each: 0.1,
          from: "random",
        },
      });

      // Pause to appreciate the assembled modules
      masterTl.to({}, { duration: 0.9 });

      // ==========================================
      // SCENE 6: FINAL PROJECT REVEAL (COMPLETED PROJECT STRUCTURE)
      // ==========================================
      masterTl.addLabel("scene-scaffolded");
      masterTl.call(() => {
        setActiveStepId(6);
        if (terminalConsoleRef.current)
          gsap.set(terminalConsoleRef.current, { display: "none", opacity: 0 });
        if (emergenceStageRef.current)
          gsap.set(emergenceStageRef.current, { display: "none", opacity: 0 });
        if (revealSectionRef.current)
          gsap.set(revealSectionRef.current, { display: "block", opacity: 1 });
      });

      // Fade out emergence stage
      masterTl.to(emergenceStageRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.45,
        ease: "power2.inOut",
        onComplete: () => {
          if (emergenceStageRef.current)
            gsap.set(emergenceStageRef.current, { display: "none" });
        },
      });

      // Reveal completed project structure
      masterTl.to(revealSectionRef.current, {
        display: "block",
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
      });

      // Stagger cascade of file tree elements
      masterTl.fromTo(
        treeItemsRef.current,
        { opacity: 0, x: -12 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.035,
          duration: 0.35,
          ease: "power2.out",
        },
        "<0.1",
      );

      // Cascade actionable status card
      masterTl.fromTo(
        revealCardsRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        },
        "<0.2",
      );

      // Pause before repeating
      masterTl.to({}, { duration: 4.2 });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  // Handle Play/Pause
  const togglePlayPause = () => {
    if (!masterTimelineRef.current) return;
    if (isPlaying) {
      masterTimelineRef.current.pause();
      setIsPlaying(false);
    } else {
      masterTimelineRef.current.play();
      setIsPlaying(true);
    }
  };

  // Handle Replay
  const handleReplay = () => {
    if (!masterTimelineRef.current) return;
    masterTimelineRef.current.restart();
    setIsPlaying(true);
    setActiveStepId(1);
  };

  // Handle direct step jumping
  const handleStepJump = (step: (typeof STEPS)[number]) => {
    if (!masterTimelineRef.current) return;
    setActiveStepId(step.id);

    // Enforce instant layer visibility
    if (step.id <= 3) {
      if (terminalConsoleRef.current)
        gsap.set(terminalConsoleRef.current, { display: "block", opacity: 1 });
      if (emergenceStageRef.current)
        gsap.set(emergenceStageRef.current, { display: "none", opacity: 0 });
      if (revealSectionRef.current)
        gsap.set(revealSectionRef.current, { display: "none", opacity: 0 });
    } else if (step.id === 4 || step.id === 5) {
      if (terminalConsoleRef.current)
        gsap.set(terminalConsoleRef.current, { display: "none", opacity: 0 });
      if (emergenceStageRef.current)
        gsap.set(emergenceStageRef.current, { display: "flex", opacity: 1 });
      if (revealSectionRef.current)
        gsap.set(revealSectionRef.current, { display: "none", opacity: 0 });
    } else if (step.id === 6) {
      if (terminalConsoleRef.current)
        gsap.set(terminalConsoleRef.current, { display: "none", opacity: 0 });
      if (emergenceStageRef.current)
        gsap.set(emergenceStageRef.current, { display: "none", opacity: 0 });
      if (revealSectionRef.current)
        gsap.set(revealSectionRef.current, { display: "block", opacity: 1 });
      if (treeItemsRef.current)
        gsap.set(treeItemsRef.current, { opacity: 1, x: 0 });
      if (revealCardsRef.current)
        gsap.set(revealCardsRef.current, { opacity: 1, y: 0 });
    }

    masterTimelineRef.current.seek(step.timeLabel);
  };

  return (
    <div
      id="cli-animation"
      ref={containerRef}
      className="w-full max-w-6xl mx-auto my-10 rounded-2xl border border-[#EAE7E1] dark:border-[#3B3F49] bg-[#181A1F] shadow-card overflow-hidden font-mono text-base ring-1 ring-[#262A33]"
    >
      {/* Cinematic Terminal Chrome Header */}
      <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-[#1E2128] border-b border-[#262A33] gap-4 select-none">
        <div className="flex items-center gap-3.5">
          <div className="flex gap-2 mr-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#EF4444] inline-block shadow-sm" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#F59E0B] inline-block shadow-sm" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#10B981] inline-block shadow-sm" />
          </div>
          <TerminalIcon className="w-5 h-5 text-[#D95D39]" />
          <span className="text-sm sm:text-base text-[#F5F2ED] font-medium hidden sm:inline">
            developer@workspace: ~/projects/my-app — zsh
          </span>
          <span className="text-sm sm:text-base text-[#F5F2ED] font-medium sm:hidden">
            create-rovixjs preview
          </span>
        </div>

        {/* Step Navigation Tabs & Controls */}
        <div className="flex items-center gap-2 max-w-full overflow-x-auto no-scrollbar">
          <div className="flex items-center bg-[#181A1F] rounded-xl p-1 border border-[#262A33] text-sm whitespace-nowrap overflow-x-auto no-scrollbar">
            {STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepJump(step)}
                className={`px-3 py-1 rounded-lg transition-all font-medium text-xs sm:text-sm whitespace-nowrap ${
                  activeStepId === step.id
                    ? "bg-[#D95D39] text-white font-semibold shadow-soft"
                    : "text-[#A6A8B0] hover:text-[#F5F2ED]"
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={togglePlayPause}
              title={isPlaying ? "Pause animation" : "Resume animation"}
              className="p-2 rounded-xl bg-[#262A33] hover:bg-[#30343E] text-[#A6A8B0] hover:text-[#F5F2ED] transition-colors border border-[#3B3F49]"
            >
              {isPlaying ? (
                <PauseIcon className="w-4 h-4" />
              ) : (
                <PlayIcon className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              title="Replay from start"
              className="p-2 rounded-xl bg-[#262A33] hover:bg-[#30343E] text-[#A6A8B0] hover:text-[#F5F2ED] transition-colors border border-[#3B3F49]"
            >
              <RotateCcwIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Cinematic Viewport Body */}
      <div className="relative h-[680px] sm:h-[720px] bg-[#181A1F] text-[#F5F2ED] overflow-hidden select-none bg-grid-dark">
        {/* ========================================================= */}
        {/* LAYER 1: TERMINAL CONSOLE VIEW (Scenes 1, 2, 3)           */}
        {/* ========================================================= */}
        <div
          ref={terminalConsoleRef}
          className="absolute inset-0 p-5 sm:p-7 overflow-y-auto space-y-5"
        >
          {/* SCENE 1: Prompt & Command Typing (`npx rovix my-app`) */}
          <div className="flex items-center gap-3 text-sm sm:text-base flex-wrap bg-[#1E2128]/70 p-3.5 rounded-xl border border-[#262A33]">
            <span className="text-[#D95D39] font-bold">
              developer@workspace
            </span>
            <span className="text-[#777D88]">:</span>
            <span className="text-[#A6A8B0] font-bold">~/projects</span>
            <span className="text-[#777D88] font-bold">$</span>
            <span className="text-[#F5F2ED] font-semibold tracking-wide">
              <span ref={typedCommandRef}>{commandText}</span>
              <span
                ref={cursorRef}
                className="w-2.5 h-5 bg-[#D95D39] animate-pulse inline-block ml-1 align-middle"
              />
            </span>
            <span
              ref={enterKeyRef}
              className="opacity-0 px-2 py-0.5 rounded bg-[#262A33] border border-[#D95D39]/40 text-[#E47755] text-xs sm:text-sm inline-flex items-center gap-1 ml-auto transition-opacity"
            >
              <EnterKeyIcon className="w-4 h-4" />
              <span>Enter</span>
            </span>
          </div>

          {/* SCENE 2: CLI Diagnostics Output */}
          <div
            ref={startupSectionRef}
            className="space-y-2.5 pl-3.5 border-l-2 border-[#D95D39]/60 py-1"
          >
            <div className="flex items-center gap-2 text-[#D95D39] font-bold text-sm sm:text-base">
              <RovixLogo className="w-5 h-5 inline-block shrink-0" />
              <span>RovixJS</span>
              <span className="text-[#A6A8B0] font-normal">
                — Official Project Initializer (workspace preview)
              </span>
            </div>
            <div className="space-y-1.5 text-sm sm:text-base text-[#A6A8B0]">
              <div className="text-[#777D88]">
                Target destination:{" "}
                <span className="text-[#F5F2ED] font-semibold">./my-app</span>
              </div>
              <div className="flex items-center gap-2 text-[#F5F2ED]">
                <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Validated Node.js runtime environment (Node.js v24 detected)
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#F5F2ED]">
                <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Native ECMAScript Module (ESM NodeNext) resolution confirmed
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#F5F2ED]">
                <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transactional filesystem staging session prepared</span>
              </div>
            </div>
          </div>

          {/* SCENE 3: Interactive CLI Setup & Intelligent Package Selection */}
          <div
            ref={wizardContainerRef}
            className="space-y-3 pt-3 border-t border-[#262A33]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left Column: Interactive Wizard Questions */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between text-sm sm:text-base text-[#D95D39] font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="text-[#D95D39] font-bold">?</span>
                    <span>Interactive Configuration Wizard:</span>
                  </div>
                  <span className="text-xs text-[#777D88] font-normal hidden sm:inline">
                    ↑↓ navigate • ↵ select
                  </span>
                </div>

                <div className="space-y-2.5">
                  {WIZARD_QUESTIONS.map((q, qIdx) => (
                    <div
                      key={q.id}
                      ref={(el) => {
                        questionWrappersRef.current[qIdx] = el;
                      }}
                      className="p-3 rounded-xl bg-[#1E2128]/90 border border-[#262A33] space-y-1.5"
                    >
                      {/* Confirmed Answer Summary */}
                      <div
                        ref={(el) => {
                          questionAnswersRef.current[qIdx] = el;
                        }}
                        className="hidden items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-2 text-[#F5F2ED]">
                          <CheckIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="text-[#A6A8B0] font-medium">
                            {q.question}
                          </span>
                        </div>
                        <span className="text-[#D95D39] font-bold font-mono text-xs sm:text-sm text-right">
                          {q.answerText}
                        </span>
                      </div>

                      {/* Active Selection Options */}
                      <div
                        ref={(el) => {
                          questionOptionsRef.current[qIdx] = el;
                        }}
                        className="space-y-1 pl-4"
                      >
                        <div className="text-xs sm:text-sm text-[#A6A8B0] font-medium mb-1">
                          {q.question}
                        </div>
                        {q.options.map((opt, optIdx) => {
                          const isInitial = optIdx === q.initialIdx;
                          return (
                            <div
                              key={optIdx}
                              className="flex items-center gap-2 text-xs sm:text-sm text-[#A6A8B0]"
                            >
                              <span
                                ref={(el) => {
                                  if (!cursorPointersRef.current[qIdx]) {
                                    cursorPointersRef.current[qIdx] = [];
                                  }
                                  cursorPointersRef.current[qIdx]![optIdx] = el;
                                }}
                                className={`w-3.5 text-[#D95D39] font-bold ${
                                  isInitial ? "opacity-100" : "opacity-0"
                                }`}
                              >
                                ❯
                              </span>
                              <span className="text-[#D95D39] text-xs">
                                {isInitial ? "●" : "○"}
                              </span>
                              <span className="font-semibold text-[#F5F2ED]">
                                {opt.label}
                              </span>
                              {opt.desc && (
                                <span className="text-[#777D88] hidden sm:inline text-xs truncate">
                                  — {opt.desc}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Intelligent Configuration Engine (Live Manifest Inspector) */}
              <div className="lg:col-span-5 flex flex-col space-y-3">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#A6A8B0]">
                  <div className="flex items-center gap-2 text-[#D95D39]">
                    <ZapIcon className="w-4 h-4 text-[#D95D39]" />
                    <span>Intelligent Configurator</span>
                  </div>
                  <span className="text-[#777D88] text-xs">
                    Live Architecture
                  </span>
                </div>

                <div className="flex-1 space-y-2 p-3 rounded-xl bg-[#15171B]/95 border border-[#262A33]">
                  {SMART_CONFIG_MODULES.map((item, idx) => (
                    <div
                      key={item.id}
                      ref={(el) => {
                        smartConfigCardsRef.current[idx] = el;
                      }}
                      className="p-2.5 rounded-lg border border-[#262A33] bg-[#1E2128]/50 flex items-start gap-2.5 transition-all duration-300"
                    >
                      <div className="mt-0.5 shrink-0">{item.icon}</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-xs sm:text-sm text-[#F5F2ED] truncate">
                            {item.title}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#181A1F] text-emerald-400 border border-emerald-500/30 shrink-0 font-medium">
                            {item.tag}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#A6A8B0] line-clamp-1 mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LAYER 2: 3D PACKAGE ASSEMBLY BOX & EMERGENCE (Scenes 4, 5)*/}
        {/* ========================================================= */}
        <div
          ref={emergenceStageRef}
          className="absolute inset-0 flex items-center justify-center opacity-0 overflow-hidden"
        >
          <div className="perspective-stage w-full h-full flex items-center justify-center relative">
            {/* The 3D Box Scene */}
            <div ref={boxSceneRef} className="box-scene-3d preserve-3d">
              {/* Front Face */}
              <div className="box-face-3d box-front-3d">
                <div className="flex flex-col items-center justify-center select-none space-y-1">
                  <RovixLogo className="w-12 h-12 drop-shadow-md" />
                  <span className="font-bold text-base text-white tracking-wider font-mono">
                    ROVIX
                  </span>
                  <span className="text-xs text-[#D95D39] font-mono font-semibold">
                    preview
                  </span>
                </div>
              </div>

              {/* Back Face */}
              <div className="box-face-3d box-back-3d">
                <span className="text-sm text-[#A6A8B0] font-mono font-medium">
                  NodeNext
                </span>
                <span className="text-sm text-[#D95D39] font-mono mt-1">
                  LTS Runtime
                </span>
              </div>

              {/* Right Face */}
              <div className="box-face-3d box-right-3d">
                <span className="text-xs text-[#D95D39] font-mono font-bold tracking-wider">
                  DISPATCH
                </span>
                <span className="text-sm text-[#A6A8B0] font-mono">2.0 µs</span>
              </div>

              {/* Left Face */}
              <div className="box-face-3d box-left-3d">
                <span className="text-xs text-[#777D88] font-mono font-bold tracking-wider">
                  CONTAINER
                </span>
                <span className="text-sm text-[#D95D39] font-mono">
                  DI System
                </span>
              </div>

              {/* Bottom Face */}
              <div className="box-face-3d box-bottom-3d" />

              {/* 3D Floor Shadow */}
              <div className="box-shadow-3d" />

              {/* 3D Animated Top Lid */}
              <div ref={boxLidRef} className="box-lid-3d">
                <div className="h-full w-full flex flex-col items-center justify-center select-none space-y-1">
                  <RovixLogo className="w-9 h-9 drop-shadow-md" />
                  <span className="text-xs text-[#A6A8B0] font-mono uppercase tracking-wider">
                    RovixJS
                  </span>
                </div>
              </div>

              {/* Interior Glowing Cavity */}
              <div ref={boxInteriorRef} className="box-interior-3d" />

              {/* Light Beam Emitter */}
              <div ref={boxBeamRef} className="box-beam-3d" />

              {/* Floating Energy Particles */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    particlesRef.current[i] = el;
                  }}
                  className={`particle-ember-3d particle-ember-${i}`}
                />
              ))}

              {/* PHYSICAL EMERGENCE: Selected Package Logos emerge from inside the open box */}
              {EMERGING_PACKAGES.map((pkg, idx) => (
                <div
                  key={pkg.id}
                  ref={(el) => {
                    emergingBadgesRef.current[idx] = el;
                  }}
                  className="emerging-badge-3d"
                >
                  <div
                    className={`flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl border ${pkg.accent} shadow-2xl backdrop-blur-xl transition-transform hover:scale-105`}
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#181A1F] border border-[#3B3F49] flex items-center justify-center shrink-0 shadow-sm">
                      {pkg.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#F5F2ED] text-sm sm:text-base whitespace-nowrap">
                          {pkg.name}
                        </span>
                        <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#181A1F] text-[#D95D39] border border-[#D95D39]/30 shrink-0 hidden sm:inline-block">
                          {pkg.version}
                        </span>
                      </div>
                      <div className="text-xs text-[#A6A8B0] mt-0.5 font-normal leading-tight">
                        {pkg.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LAYER 3: SCENE 6: FINAL PROJECT REVEAL (FILE TREE & STATUS)*/}
        {/* ========================================================= */}
        <div
          ref={revealSectionRef}
          className="absolute inset-0 p-5 sm:p-7 overflow-y-auto space-y-5 hidden opacity-0"
        >
          {/* Top Header Badge */}
          <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#262A33]">
            <div className="flex items-center gap-2.5">
              <CheckIcon className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-bold text-sm sm:text-base">
                Project created successfully! (14 files created in ./my-app)
              </span>
            </div>
            <span className="text-xs font-mono text-[#D95D39] px-2.5 py-1 rounded bg-[#D95D39]/10 border border-[#D95D39]/30 font-semibold">
              Ready-to-Use Modular Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Complete Scaffolded Project Structure */}
            <div className="lg:col-span-7 bg-[#121418] rounded-xl border border-[#262A33] p-4 font-mono space-y-2 shadow-inner">
              <div className="flex items-center justify-between text-xs text-[#777D88] pb-2 border-b border-[#262A33]">
                <div className="flex items-center gap-2">
                  <BoxIcon className="w-4 h-4 text-[#D95D39]" />
                  <span className="text-[#F5F2ED] font-semibold">
                    my-app — Project Structure
                  </span>
                </div>
                <span>ESM NodeNext</span>
              </div>

              <div className="space-y-1 text-xs sm:text-sm py-1">
                {SCAFFOLD_PROJECT_TREE.map((item, idx) => (
                  <div
                    key={idx}
                    ref={(el) => {
                      treeItemsRef.current[idx] = el;
                    }}
                    className={`flex items-center justify-between py-0.5 hover:bg-white/[0.02] rounded px-1 group ${
                      INDENT_CLASSES[item.indent] || "pl-1"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      {item.isDir ? (
                        <span className="text-amber-400 text-xs">📁</span>
                      ) : item.type === "ts" ? (
                        <span className="text-[#3178C6] text-xs font-bold">
                          TS
                        </span>
                      ) : (
                        <span className="text-[#A6A8B0] text-xs font-mono">
                          📄
                        </span>
                      )}
                      <span
                        className={`truncate font-mono ${
                          item.isDir
                            ? "text-[#F5F2ED] font-semibold"
                            : item.type === "ts"
                              ? "text-[#E6E8ED]"
                              : "text-[#A6A8B0]"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#777D88] truncate ml-3 hidden sm:inline group-hover:text-[#A6A8B0] transition-colors">
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Architectural Highlights & Actionable Next Commands */}
            <div
              ref={revealCardsRef}
              className="lg:col-span-5 flex flex-col space-y-4"
            >
              {/* Ready-to-Use Application Highlights */}
              <div className="p-4 rounded-xl bg-[#1E2128]/95 border border-[#262A33] space-y-2.5">
                <div className="text-xs sm:text-sm font-bold text-[#F5F2ED] flex items-center gap-2">
                  <ZapIcon className="w-4 h-4 text-[#D95D39]" />
                  <span>Configured & Ready-to-Use</span>
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-[#A6A8B0]">
                  <div className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Container DI &amp; microsecond router pre-wired</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      PostgreSQL connection pool &amp; Drizzle ORM integrated
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Standard Schema V1 validation pipeline linked</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      Cryptographic CSP Nonces &amp; Rate Limiter armed
                    </span>
                  </div>
                </div>
              </div>

              {/* Actionable Next Commands Terminal Box */}
              <div className="p-4 rounded-xl bg-[#121418] border border-[#D95D39]/40 space-y-2.5 shadow-lg">
                <div className="text-xs text-[#777D88] uppercase tracking-wider font-semibold">
                  Actionable Next Commands
                </div>
                <div className="space-y-1.5 font-mono text-xs sm:text-sm">
                  <div className="text-[#F5F2ED]">
                    <span className="text-[#777D88]">$ </span>
                    <span className="text-[#D95D39] font-bold">
                      cd my-app && pnpm dev
                    </span>
                  </div>
                  <div className="text-[#777D88] text-[11px] pl-3 border-l border-[#262A33]">
                    ▲ RovixJS server listening on http://localhost:3000
                  </div>
                  <div className="text-[#A6A8B0] pt-1">
                    <span className="text-[#777D88]">$ </span>
                    <span className="text-[#F5F2ED] font-semibold">
                      pnpm run db:generate && pnpm run db:migrate
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Modular Package Registry Grid (Required for browser assertions and full architectural audit) */}
      <div className="p-5 bg-[#1E2128] border-t border-[#262A33] space-y-3">
        <div className="flex items-center justify-between text-sm sm:text-base flex-wrap gap-2">
          <div className="flex items-center gap-2 text-[#D95D39] font-semibold">
            <LayersIcon className="w-5 h-5 text-[#D95D39]" />
            <span>Verified Core Package Modules in Project Workspace:</span>
          </div>
          <span className="text-[#777D88] font-mono text-xs sm:text-sm">
            Pure ESM NodeNext
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm sm:text-base">
          <div className="p-3 rounded-xl bg-[#262A33]/80 border border-[#3B3F49] flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-bold font-mono">
                @rovixjs/core
              </div>
              <div className="text-[#A6A8B0]">Lifecycle &amp; Container DI</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#262A33]/80 border border-[#3B3F49] flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-bold font-mono">
                @rovixjs/http
              </div>
              <div className="text-[#A6A8B0]">RFC 9110 HTTP Engine</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#262A33]/80 border border-[#3B3F49] flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-bold font-mono">
                @rovixjs/router
              </div>
              <div className="text-[#A6A8B0]">
                Dual Radix Microsecond Router
              </div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#262A33]/80 border border-[#3B3F49] flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-bold font-mono">
                @rovixjs/security
              </div>
              <div className="text-[#A6A8B0]">
                Dynamic CSP Nonces &amp; Rate Limiting
              </div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#262A33]/80 border border-[#3B3F49] flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-bold font-mono">
                @rovixjs/database
              </div>
              <div className="text-[#A6A8B0]">
                Connection Registry &amp; Health Probes
              </div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#262A33]/80 border border-[#3B3F49] flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-[#D95D39] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-bold font-mono">
                @rovixjs/db-drizzle
              </div>
              <div className="text-[#A6A8B0]">Drizzle PostgreSQL Adapter</div>
            </div>
          </div>
        </div>

        {/* Scaffolded Directory & Actionable Next Commands */}
        <div className="pt-3 border-t border-[#262A33] flex items-center justify-between text-xs sm:text-sm font-mono text-[#A6A8B0] flex-wrap gap-2">
          <span>
            server.ts &bull; app.ts &bull; config.ts &bull; drizzle.config.ts
            &bull; features/
          </span>
          <span className="text-[#D95D39] font-semibold">
            pnpm run db:generate &amp;&amp; pnpm run db:migrate
          </span>
        </div>
      </div>

      {/* Footer Info & Instructions */}
      <div className="px-6 py-3 bg-[#181A1F] border-t border-[#262A33] flex items-center justify-between text-xs text-[#777D88] flex-wrap gap-2">
        <span>
          Official RovixJS CLI Generator &bull; Interactive Scaffolding
          Walkthrough
        </span>
        <span>Click any stage tab or use controls to jump or replay</span>
      </div>
    </div>
  );
}
