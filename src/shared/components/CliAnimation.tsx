import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  TerminalIcon,
  PlayIcon,
  PauseIcon,
  RotateCcwIcon,
  CheckIcon,
  BoxIcon,
  LayersIcon,
  ShieldIcon,
  DatabaseIcon,
  ZapIcon,
  GitBranchIcon,
  NetworkIcon,
  CpuIcon,
  SparklesIcon,
  TypeScriptLogo,
  DrizzleLogo,
  PostgreSqlLogo,
  PnpmLogo,
  RovixMark,
  RovixLogo,
  ZodLogo,
  EnterKeyIcon,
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
      { label: "Database Starter", desc: "Integrated ORM, migrations & health probes" },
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
      { label: "MongoDB", desc: "Document ODM engine via @rovixjs/db-mongoose" },
    ],
    initialIdx: 0,
    finalIdx: 1,
    answerText: "PostgreSQL (Connection pooling & health probes)",
  },
  {
    id: "orm",
    question: "Select ORM / Query Builder:",
    options: [
      { label: "Drizzle ORM", desc: "@rovixjs/db-drizzle — type-safe & zero overhead" },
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
      { label: "Defense-in-Depth", desc: "@rovixjs/security — CSP Nonces & Rate Limiting" },
      { label: "Basic", desc: "Standard security headers only" },
    ],
    initialIdx: 0,
    finalIdx: 0,
    answerText: "Defense-in-Depth (@rovixjs/security — CSP Nonces & Rate Limiting)",
  },
  {
    id: "pm",
    question: "Select package manager:",
    options: [
      { label: "pnpm", desc: "Fast, disk-efficient symlinked store (auto-detected)" },
      { label: "npm", desc: "Default Node.js package manager" },
      { label: "bun", desc: "Fast all-in-one JavaScript runtime" },
    ],
    initialIdx: 0,
    finalIdx: 0,
    answerText: "pnpm (Fast, disk-efficient symlinked store)",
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
    accent: "border-[#3178C6]/50 bg-[#0F172A]/95 text-[#3178C6]",
    destX: -320,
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
    version: "v1.0.0",
    role: "Container DI & Lifecycle Engine",
    icon: <RovixMark className="w-6 h-6 shrink-0" />,
    accent: "border-blue-500/50 bg-[#0F172A]/95 text-blue-400",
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
    role: "Type-Safe SQL Schema & Migrations",
    icon: <DrizzleLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#C5F74F]/40 bg-[#0F172A]/95 text-[#C5F74F]",
    destX: 320,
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
    version: "v1.0.0",
    role: "Dynamic CSP Nonces & Rate Limiter",
    icon: <ShieldIcon className="w-6 h-6 text-blue-400 shrink-0" />,
    accent: "border-blue-500/50 bg-[#0F172A]/95 text-blue-400",
    destX: -360,
    destY: 5,
    destZ: -25,
    rotX: 0,
    rotY: 16,
    mobX: -98,
    mobY: -10,
  },
  {
    id: "router",
    name: "@rovixjs/router",
    version: "v1.0.0",
    role: "Dual Radix-Tree Microsecond Router",
    icon: <GitBranchIcon className="w-6 h-6 text-blue-400 shrink-0" />,
    accent: "border-blue-500/50 bg-[#0F172A]/95 text-blue-400",
    destX: 360,
    destY: 5,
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
    role: "Connection Pool & Readiness Probes",
    icon: <PostgreSqlLogo className="w-6 h-6 shrink-0" />,
    accent: "border-[#336791]/50 bg-[#0F172A]/95 text-[#588BAE]",
    destX: -300,
    destY: 165,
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
    accent: "border-[#3068B7]/50 bg-[#0F172A]/95 text-[#60A5FA]",
    destX: 300,
    destY: 165,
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
    accent: "border-[#F69220]/40 bg-[#0F172A]/95 text-[#F69220]",
    destX: 0,
    destY: 220,
    destZ: 80,
    rotX: 10,
    rotY: 0,
    mobX: 0,
    mobY: 165,
  },
];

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

  // Installation refs
  const installSectionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const installLockMsgRef = useRef<HTMLDivElement>(null);
  const packageGridRef = useRef<HTMLDivElement>(null);

  // 3D Emergence Stage refs
  const emergenceStageRef = useRef<HTMLDivElement>(null);
  const boxSceneRef = useRef<HTMLDivElement>(null);
  const boxLidRef = useRef<HTMLDivElement>(null);
  const boxInteriorRef = useRef<HTMLDivElement>(null);
  const boxBeamRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<(HTMLDivElement | null)[]>([]);
  const emergingBadgesRef = useRef<(HTMLDivElement | null)[]>([]);

  // Scaffolded ready refs
  const readySectionRef = useRef<HTMLDivElement>(null);

  const masterTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const commandText = "npx create rovix my-app";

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
        if (typedCommandRef.current) typedCommandRef.current.textContent = commandText;
        if (startupSectionRef.current) gsap.set(startupSectionRef.current, { opacity: 1, display: "block" });
        if (wizardContainerRef.current) gsap.set(wizardContainerRef.current, { opacity: 1, display: "block" });
        questionAnswersRef.current.forEach((ans) => {
          if (ans) gsap.set(ans, { opacity: 1, display: "flex" });
        });
        questionOptionsRef.current.forEach((opts) => {
          if (opts) gsap.set(opts, { display: "none" });
        });
        if (installSectionRef.current) gsap.set(installSectionRef.current, { opacity: 1, display: "block" });
        if (progressBarRef.current) gsap.set(progressBarRef.current, { width: "100%" });
        if (installLockMsgRef.current) gsap.set(installLockMsgRef.current, { opacity: 1 });
        if (packageGridRef.current) gsap.set(packageGridRef.current, { opacity: 1, display: "grid" });
        if (emergenceStageRef.current) gsap.set(emergenceStageRef.current, { opacity: 1, display: "flex" });
        if (boxSceneRef.current) gsap.set(boxSceneRef.current, { opacity: 1, scale: isMobile ? 0.75 : 1, rotateX: -22, rotateY: 34 });
        if (boxLidRef.current) gsap.set(boxLidRef.current, { rotateX: -125 });
        if (boxInteriorRef.current) gsap.set(boxInteriorRef.current, { opacity: 1 });
        if (boxBeamRef.current) gsap.set(boxBeamRef.current, { opacity: 0.85 });
        emergingBadgesRef.current.forEach((badge, idx) => {
          if (!badge) return;
          const pkg = EMERGING_PACKAGES[idx];
          const targetX = isMobile ? pkg.mobX : isTablet ? pkg.destX * 0.72 : pkg.destX;
          const targetY = isMobile ? pkg.mobY : isTablet ? pkg.destY * 0.75 : pkg.destY;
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
        if (readySectionRef.current) gsap.set(readySectionRef.current, { opacity: 1, display: "block" });
        setActiveStepId(6);
        return;
      }

      // Initial clean setup
      if (typedCommandRef.current) typedCommandRef.current.textContent = "";
      if (terminalConsoleRef.current) gsap.set(terminalConsoleRef.current, { opacity: 1, display: "block" });
      if (startupSectionRef.current) gsap.set(startupSectionRef.current, { opacity: 0, height: 0, display: "none" });
      if (wizardContainerRef.current) gsap.set(wizardContainerRef.current, { opacity: 0, height: 0, display: "none" });
      questionWrappersRef.current.forEach((wrapper) => {
        if (wrapper) gsap.set(wrapper, { opacity: 0, height: 0, display: "none" });
      });
      questionOptionsRef.current.forEach((opts) => {
        if (opts) gsap.set(opts, { opacity: 0, height: 0, display: "none" });
      });
      questionAnswersRef.current.forEach((ans) => {
        if (ans) gsap.set(ans, { opacity: 0, height: 0, display: "none" });
      });
      if (installSectionRef.current) gsap.set(installSectionRef.current, { opacity: 0, height: 0, display: "none" });
      if (progressBarRef.current) gsap.set(progressBarRef.current, { width: "0%" });
      if (installLockMsgRef.current) gsap.set(installLockMsgRef.current, { opacity: 0 });
      if (packageGridRef.current) gsap.set(packageGridRef.current, { opacity: 0 });
      if (emergenceStageRef.current) gsap.set(emergenceStageRef.current, { opacity: 0, display: "none" });
      if (boxSceneRef.current) gsap.set(boxSceneRef.current, { opacity: 0, scale: isMobile ? 0.45 : 0.5, rotateX: 0, rotateY: 45 });
      if (boxLidRef.current) gsap.set(boxLidRef.current, { rotateX: 90 });
      if (boxInteriorRef.current) gsap.set(boxInteriorRef.current, { opacity: 0 });
      if (boxBeamRef.current) gsap.set(boxBeamRef.current, { opacity: 0 });
      particlesRef.current.forEach((p) => {
        if (p) gsap.set(p, { opacity: 0, y: 15, scale: 0.4 });
      });
      emergingBadgesRef.current.forEach((badge) => {
        if (badge) gsap.set(badge, { opacity: 0, x: 0, y: 35, z: -10, scale: 0.18, rotationX: 0, rotationY: 0 });
      });
      if (readySectionRef.current) gsap.set(readySectionRef.current, { opacity: 0, height: 0, display: "none" });

      // Build Master Timeline
      const masterTl = gsap.timeline({
        paused: !isPlaying,
        repeat: -1,
        repeatDelay: 3.8,
      });

      masterTimelineRef.current = masterTl;

      // ==========================================
      // SCENE 1: REALISTIC TERMINAL TYPING
      // ==========================================
      masterTl.addLabel("scene-prompt");
      masterTl.call(() => setActiveStepId(1));

      masterTl.set(terminalConsoleRef.current, { opacity: 1, display: "block" });
      masterTl.set(emergenceStageRef.current, { opacity: 0, display: "none" });

      // Character-by-character natural typing
      const typingObj = { count: 0 };
      masterTl.to(typingObj, {
        count: commandText.length,
        duration: 1.7,
        ease: "none",
        onUpdate: () => {
          const chars = Math.round(typingObj.count);
          if (typedCommandRef.current) {
            typedCommandRef.current.textContent = commandText.slice(0, chars);
          }
        },
      });

      // Brief natural pause before Enter
      masterTl.to({}, { duration: 0.45 });

      // Simulate Enter key press
      masterTl.to(enterKeyRef.current, {
        opacity: 1,
        duration: 0.12,
        yoyo: true,
        repeat: 1,
      });

      // Reveal CLI initialization startup output
      masterTl.addLabel("scene-init");
      masterTl.call(() => setActiveStepId(2));

      masterTl.to(startupSectionRef.current, {
        display: "block",
        height: "auto",
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      });

      masterTl.to({}, { duration: 0.65 });

      // ==========================================
      // SCENE 2: INTERACTIVE CLI WIZARD SIMULATION
      // ==========================================
      masterTl.addLabel("scene-config");
      masterTl.call(() => setActiveStepId(3));

      // Reveal Wizard Container
      masterTl.to(wizardContainerRef.current, {
        display: "block",
        height: "auto",
        opacity: 1,
        duration: 0.35,
        ease: "power2.out",
      });

      // Step through questions sequentially
      WIZARD_QUESTIONS.forEach((q, qIdx) => {
        const wrapper = questionWrappersRef.current[qIdx];
        const optionsEl = questionOptionsRef.current[qIdx];
        const answerEl = questionAnswersRef.current[qIdx];
        const cursorArray = cursorPointersRef.current[qIdx] || [];

        // 1. Unfold question
        masterTl.to(wrapper, {
          display: "block",
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        });

        masterTl.to(optionsEl, {
          display: "block",
          height: "auto",
          opacity: 1,
          duration: 0.28,
          ease: "power2.out",
        }, "<0.08");

        // Auto-scroll terminal container so active question is in view
        masterTl.call(() => {
          if (terminalConsoleRef.current && wrapper) {
            terminalConsoleRef.current.scrollTo({
              top: wrapper.offsetTop - 80,
              behavior: "smooth",
            });
          }
        });

        // 2. Animate selection cursor
        if (q.finalIdx !== q.initialIdx) {
          masterTl.to({}, { duration: 0.3 });
          masterTl.call(() => {
            if (cursorArray[q.initialIdx]) cursorArray[q.initialIdx]!.style.opacity = "0";
            if (cursorArray[q.finalIdx]) cursorArray[q.finalIdx]!.style.opacity = "1";
          });
          masterTl.to({}, { duration: 0.35 });
        } else {
          masterTl.to({}, { duration: 0.45 });
        }

        // 3. Confirm selection (collapse options, show checkmark)
        masterTl.to(optionsEl, {
          height: 0,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            if (optionsEl) optionsEl.style.display = "none";
          },
        });

        masterTl.to(answerEl, {
          display: "flex",
          height: "auto",
          opacity: 1,
          duration: 0.25,
          ease: "power2.out",
        });

        masterTl.to({}, { duration: 0.18 });
      });

      // ==========================================
      // SCENE 3: SELECTED PACKAGES SUMMARY & INSTALLATION
      // ==========================================
      masterTl.addLabel("scene-box");
      masterTl.call(() => setActiveStepId(4));

      masterTl.to(installSectionRef.current, {
        display: "block",
        height: "auto",
        opacity: 1,
        duration: 0.35,
        ease: "power2.out",
      });

      // Auto-scroll to installation section
      masterTl.call(() => {
        if (terminalConsoleRef.current && installSectionRef.current) {
          terminalConsoleRef.current.scrollTo({
            top: installSectionRef.current.offsetTop - 60,
            behavior: "smooth",
          });
        }
      });

      // Fill progress bar
      masterTl.to(progressBarRef.current, {
        width: "100%",
        duration: 1.1,
        ease: "power1.inOut",
      });

      // Show lockfile message & package summary grid
      masterTl.to(installLockMsgRef.current, {
        opacity: 1,
        duration: 0.25,
      });

      masterTl.to(packageGridRef.current, {
        opacity: 1,
        duration: 0.35,
      }, "<");

      masterTl.to({}, { duration: 0.6 });

      // ==========================================
      // SCENE 4: CINEMATIC 3D PACKAGE EMERGENCE
      // ==========================================
      masterTl.addLabel("scene-emergence-start");
      masterTl.call(() => setActiveStepId(5));

      // Seamlessly transition from Terminal Console to 3D Emergence Stage
      masterTl.to(terminalConsoleRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: "power2.inOut",
        onComplete: () => {
          if (terminalConsoleRef.current) terminalConsoleRef.current.style.display = "none";
        },
      });

      masterTl.to(emergenceStageRef.current, {
        display: "flex",
        opacity: 1,
        duration: 0.45,
        ease: "power2.inOut",
      }, "<0.2");

      // 1. The 3D box enters center of scene
      masterTl.to(boxSceneRef.current, {
        opacity: 1,
        scale: isMobile ? 0.75 : 1,
        rotateX: -22,
        rotateY: 34,
        duration: 0.85,
        ease: "power2.out",
      });

      // 2. The box lid hinges open backwards in 3D
      masterTl.to(boxLidRef.current, {
        rotateX: -125,
        duration: 1.0,
        ease: "power2.inOut",
      });

      // 3. Interior emerald glowing cavity bursts open
      masterTl.to(boxInteriorRef.current, {
        opacity: 1,
        scale: 1.15,
        duration: 0.45,
        ease: "power2.out",
      }, "<0.25");

      masterTl.to(boxBeamRef.current, {
        opacity: 0.85,
        duration: 0.55,
        ease: "power2.out",
      }, "<");

      // 4. Particle embers erupt upward from the core
      masterTl.to(particlesRef.current, {
        opacity: 0.9,
        y: -75,
        scale: 1.3,
        stagger: 0.07,
        duration: 0.95,
        ease: "power1.out",
      }, "<0.1");

      // 5. PHYSICAL EMERGENCE: Selected technology logos visibly emerge FROM INSIDE THE BOX!
      EMERGING_PACKAGES.forEach((pkg, idx) => {
        const badge = emergingBadgesRef.current[idx];
        if (!badge) return;

        const targetX = isMobile ? pkg.mobX : isTablet ? pkg.destX * 0.72 : pkg.destX;
        const targetY = isMobile ? pkg.mobY : isTablet ? pkg.destY * 0.75 : pkg.destY;

        const emergenceTl = gsap.timeline();

        // Launch upwards from inside the open box volume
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
          }
        );

        // Arc outward in multi-directional 3D space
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

      // Label when emergence has settled into complete orbital constellation
      masterTl.addLabel("scene-emergence-settled");

      // 6. Floating orbital constellation around the open container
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

      // ==========================================
      // SCENE 5: FINAL BRANDING & PROJECT READY
      // ==========================================
      masterTl.addLabel("scene-scaffolded");
      masterTl.call(() => setActiveStepId(6));

      masterTl.to(readySectionRef.current, {
        display: "block",
        height: "auto",
        opacity: 1,
        duration: 0.55,
        ease: "power2.out",
      });

      // Pause before repeating
      masterTl.to({}, { duration: 3.5 });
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
  const handleStepJump = (step: typeof STEPS[number]) => {
    if (!masterTimelineRef.current) return;
    setActiveStepId(step.id);
    masterTimelineRef.current.seek(step.timeLabel);
  };

  return (
    <div
      id="cli-animation"
      ref={containerRef}
      className="w-full max-w-5xl mx-auto my-10 rounded-2xl border border-slate-800 dark:border-[#222933] bg-[#0F172A] dark:bg-[#060709] shadow-2xl overflow-hidden font-mono text-base ring-1 ring-slate-800/80 dark:ring-[#222933]"
    >
      {/* Cinematic Terminal Chrome Header */}
      <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-[#1E293B] dark:bg-[#0F1318] border-b border-slate-700/80 dark:border-[#222933] gap-4 select-none">
        <div className="flex items-center gap-3.5">
          <div className="flex gap-2 mr-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] inline-block shadow-sm" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] inline-block shadow-sm" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#27C93F] inline-block shadow-sm" />
          </div>
          <TerminalIcon className="w-5 h-5 text-blue-400" />
          <span className="text-base text-slate-100 font-medium hidden sm:inline">
            developer@workspace: ~/projects/my-app — zsh
          </span>
          <span className="text-base text-slate-100 font-medium sm:hidden">
            create-rovixjs v1.0.0
          </span>
        </div>

        {/* Step Navigation Tabs & Controls */}
        <div className="flex items-center gap-2 max-w-full overflow-x-auto no-scrollbar">
          <div className="flex items-center bg-[#0F172A] dark:bg-[#060709] rounded-xl p-1 border border-slate-700/80 dark:border-[#222933] text-base whitespace-nowrap overflow-x-auto no-scrollbar">
            {STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepJump(step)}
                className={`px-3 py-1 rounded-lg transition-all font-medium text-base whitespace-nowrap ${
                  activeStepId === step.id
                    ? "bg-blue-600 text-white font-semibold shadow-sm"
                    : "text-slate-400 hover:text-white"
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
              className="p-2 rounded-xl bg-slate-800 dark:bg-[#151B22] hover:bg-slate-700 dark:hover:bg-[#1C232C] text-slate-300 dark:text-[#B0B8C4] hover:text-white transition-colors border border-slate-700 dark:border-[#303A48]"
            >
              {isPlaying ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              title="Replay from start"
              className="p-2 rounded-xl bg-slate-800 dark:bg-[#151B22] hover:bg-slate-700 dark:hover:bg-[#1C232C] text-slate-300 dark:text-[#B0B8C4] hover:text-white transition-colors border border-slate-700 dark:border-[#303A48]"
            >
              <RotateCcwIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Cinematic Screen-Recording Viewport Body (Fixed Aspect Viewport) */}
      <div className="relative h-[640px] sm:h-[680px] bg-[#0B1120] text-[#F8FAFC] overflow-hidden select-none bg-grid-dark">
        {/* ========================================================= */}
        {/* LAYER 1: TERMINAL CONSOLE VIEW (Scenes 1, 2, 3)           */}
        {/* ========================================================= */}
        <div
          ref={terminalConsoleRef}
          className="absolute inset-0 p-6 sm:p-8 overflow-y-auto space-y-6"
        >
          {/* SCENE 1: Prompt & Character Typing */}
          <div className="flex items-center gap-3 text-base flex-wrap">
            <span className="text-blue-400 font-bold">developer@workspace</span>
            <span className="text-slate-500">:</span>
            <span className="text-slate-300 font-bold">~</span>
            <span className="text-slate-500 font-bold">$</span>
            <span className="text-white font-semibold tracking-wide">
              <span ref={typedCommandRef}>{commandText}</span>
              <span
                ref={cursorRef}
                className="w-2.5 h-5 bg-blue-400 animate-pulse inline-block ml-1 align-middle"
              />
            </span>
            <span
              ref={enterKeyRef}
              className="opacity-0 px-2 py-0.5 rounded bg-slate-800 border border-blue-500/40 text-blue-300 text-base inline-flex items-center gap-1 ml-2 transition-opacity"
            >
              <EnterKeyIcon className="w-4 h-4" />
              <span>Enter</span>
            </span>
          </div>

          {/* SCENE 1 CONTINUED: Startup Diagnostic Output */}
          <div
            ref={startupSectionRef}
            className="space-y-2.5 pl-3 border-l-2 border-blue-500/60 py-1"
          >
            <div className="flex items-center gap-2 text-blue-400 font-bold text-base">
              <RovixLogo className="w-5 h-5 inline-block" />
              <span>RovixJS</span>
              <span className="text-slate-300 font-normal">— Official Project Initializer (create-rovixjs v1.0.0)</span>
            </div>
            <div className="space-y-1.5 text-base text-slate-300">
              <div className="text-slate-400">
                Target destination: <span className="text-white font-semibold">./my-app</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Validated Node.js runtime environment (v20+ / v24 LTS detected)</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Native ECMAScript Module (ESM NodeNext) resolution confirmed</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <CheckIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Transactional filesystem staging session prepared</span>
              </div>
            </div>
          </div>

          {/* SCENE 2: Interactive CLI Setup Questions */}
          <div
            ref={wizardContainerRef}
            className="space-y-3.5 pt-3 border-t border-slate-800"
          >
            <div className="flex items-center gap-2 text-blue-400 font-semibold text-base">
              <span className="text-blue-400 font-bold">?</span>
              <span>Interactive Configuration Wizard (create-rovixjs):</span>
            </div>

            <div className="space-y-3 pl-2">
              {WIZARD_QUESTIONS.map((q, qIdx) => (
                <div
                  key={q.id}
                  ref={(el) => { questionWrappersRef.current[qIdx] = el; }}
                  className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2"
                >
                  {/* Confirmed Answer Summary */}
                  <div
                    ref={(el) => { questionAnswersRef.current[qIdx] = el; }}
                    className="hidden items-center justify-between gap-3 text-base"
                  >
                    <div className="flex items-center gap-2.5 text-white">
                      <CheckIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span className="text-slate-300 font-medium">{q.question}</span>
                    </div>
                    <span className="text-blue-400 font-bold font-mono text-base text-right">
                      {q.answerText}
                    </span>
                  </div>

                  {/* Active Selection Options */}
                  <div
                    ref={(el) => { questionOptionsRef.current[qIdx] = el; }}
                    className="space-y-1.5 pl-6"
                  >
                    <div className="text-base text-slate-300 font-medium mb-1.5">
                      {q.question}
                    </div>
                    {q.options.map((opt, optIdx) => {
                      const isInitial = optIdx === q.initialIdx;
                      return (
                        <div
                          key={optIdx}
                          className="flex items-center gap-2.5 text-base text-slate-300"
                        >
                          <span
                            ref={(el) => {
                              if (!cursorPointersRef.current[qIdx]) {
                                cursorPointersRef.current[qIdx] = [];
                              }
                              cursorPointersRef.current[qIdx]![optIdx] = el;
                            }}
                            className={`w-4 text-blue-400 font-bold ${
                              isInitial ? "opacity-100" : "opacity-0"
                            }`}
                          >
                            ❯
                          </span>
                          <span className="text-blue-400 text-base">
                            {isInitial ? "●" : "○"}
                          </span>
                          <span className="font-semibold text-white">{opt.label}</span>
                          {opt.desc && (
                            <span className="text-slate-400 hidden sm:inline text-base">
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

          {/* SCENE 3: Selected Packages Summary & Installation Progress */}
          <div
            ref={installSectionRef}
            className="space-y-4 pt-3 border-t border-slate-800"
          >
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2 text-blue-400 font-semibold">
                  <CheckIcon className="w-5 h-5 text-emerald-400" />
                  <span>Installing dependencies with pnpm:</span>
                </div>
                <span className="text-base text-slate-400 font-mono">14 packages</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-950 rounded-full h-3 border border-slate-800 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full w-0 bg-gradient-to-r from-blue-600 via-sky-400 to-blue-500 transition-all rounded-full"
                />
              </div>

              <div
                ref={installLockMsgRef}
                className="text-base text-emerald-400 font-mono pl-7 font-medium"
              >
                ✔ 14 packages resolved and locked in 1.42s
              </div>

              {/* Selected Packages Badges */}
              <div
                ref={packageGridRef}
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2"
              >
                {EMERGING_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700/80 flex items-center gap-2.5"
                  >
                    <div className="shrink-0">{pkg.icon}</div>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-bold text-white truncate">
                        {pkg.name}
                      </div>
                      <div className="text-base text-slate-400 font-mono truncate">
                        {pkg.version}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LAYER 2: 3D PACKAGE BOX & EMERGENCE STAGE (CENTERED)      */}
        {/* ========================================================= */}
        <div
          ref={emergenceStageRef}
          className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 overflow-visible"
        >
          {/* Header Info */}
          <div className="absolute top-3 left-6 right-6 flex items-center justify-between text-base flex-wrap gap-2 z-30">
            <div className="flex items-center gap-2 text-blue-400 font-semibold">
              <BoxIcon className="w-5 h-5 text-blue-400" />
              <span>Cinematic 3D Package Container:</span>
            </div>
            <span className="text-base text-slate-400 font-mono hidden sm:inline">
              Logos Launch from Inside Container &bull; 3D Multi-directional
            </span>
          </div>

          {/* 3D Perspective Stage Canvas */}
          <div className="perspective-stage relative w-full h-[490px] flex items-center justify-center">
            {/* 3D Box Container */}
            <div ref={boxSceneRef} className="box-scene-3d preserve-3d">
              {/* Front Face */}
              <div className="box-face-3d box-front-3d">
                <div className="text-center select-none space-y-1">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-slate-950/80 border border-blue-400/40 flex items-center justify-center p-1 shadow-sm">
                    <RovixLogo className="w-full h-full object-contain" />
                  </div>
                  <span className="text-xl font-extrabold text-white tracking-widest block font-sans">
                    ROVIX
                  </span>
                  <span className="text-base text-blue-400 font-mono block font-semibold">
                    v1.0.0
                  </span>
                  <span className="text-base text-slate-400 font-mono block px-2 py-0.5 rounded bg-slate-950/60 border border-slate-800">
                    ESM CORE
                  </span>
                </div>
              </div>

              {/* Back Face */}
              <div className="box-face-3d box-back-3d">
                <span className="text-base text-slate-300 font-mono font-medium">NodeNext</span>
                <span className="text-base text-blue-400 font-mono mt-1">LTS Runtime</span>
              </div>

              {/* Right Face */}
              <div className="box-face-3d box-right-3d">
                <span className="text-base text-blue-400 font-mono font-bold tracking-wider">
                  DISPATCH
                </span>
                <span className="text-base text-slate-300 font-mono">2.0 µs</span>
              </div>

              {/* Left Face */}
              <div className="box-face-3d box-left-3d">
                <span className="text-base text-slate-400 font-mono font-bold tracking-wider">
                  CONTAINER
                </span>
                <span className="text-base text-blue-400 font-mono">DI System</span>
              </div>

              {/* Bottom Face */}
              <div className="box-face-3d box-bottom-3d" />

              {/* 3D Floor Occlusion Shadow */}
              <div className="box-shadow-3d" />

              {/* 3D Animated Top Lid */}
              <div ref={boxLidRef} className="box-lid-3d">
                <div className="h-full w-full flex flex-col items-center justify-center select-none space-y-1">
                  <RovixLogo className="w-8 h-8 object-contain" />
                  <span className="text-base text-slate-300 font-mono uppercase tracking-wider">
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
                  ref={(el) => { particlesRef.current[i] = el; }}
                  className={`particle-ember-3d particle-ember-${i}`}
                />
              ))}

              {/* PHYSICAL EMERGENCE: Selected Package Logos physically emerge from INSIDE the open box */}
              {EMERGING_PACKAGES.map((pkg, idx) => (
                <div
                  key={pkg.id}
                  ref={(el) => { emergingBadgesRef.current[idx] = el; }}
                  className="emerging-badge-3d"
                >
                  <div
                    className={`flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl border ${pkg.accent} shadow-2xl backdrop-blur-xl transition-transform hover:scale-105`}
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-950 border border-slate-700/80 flex items-center justify-center shrink-0 shadow-sm">
                      {pkg.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-base whitespace-nowrap">
                          {pkg.name}
                        </span>
                        <span className="font-mono text-base px-1.5 py-0.5 rounded bg-slate-950 text-blue-400 border border-blue-500/30 shrink-0 hidden sm:inline-block">
                          {pkg.version}
                        </span>
                      </div>
                      <div className="text-base text-slate-300 truncate mt-0.5 font-normal">
                        {pkg.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* SCENE 5: FINAL BRANDING & SCAFFOLDED PROJECT READY        */}
          {/* ========================================================= */}
          <div
            ref={readySectionRef}
            className="absolute bottom-3 left-4 right-4 sm:left-6 sm:right-6 p-3.5 sm:p-4 rounded-xl bg-slate-900/95 border border-blue-500/40 backdrop-blur-md shadow-2xl z-30 space-y-1.5"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="text-emerald-400 font-bold text-base flex items-center gap-2">
                <CheckIcon className="w-5 h-5 text-emerald-400" />
                <span>Project created successfully! (14 files created in ./my-app)</span>
              </div>
              <div className="flex items-center gap-3 text-base font-mono text-white">
                <span className="text-slate-400">$</span>
                <span className="text-blue-400 font-semibold">cd my-app && pnpm dev</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Modular Package Registry Grid (Required for browser assertions and full architectural audit) */}
      <div className="p-5 bg-slate-900 border-t border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-base flex-wrap gap-2">
          <div className="flex items-center gap-2 text-blue-400 font-semibold">
            <LayersIcon className="w-5 h-5 text-blue-400" />
            <span>Verified Core Package Modules in Project Workspace:</span>
          </div>
          <span className="text-slate-400 font-mono text-base">Pure ESM NodeNext</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-base">
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-white font-bold font-mono">@rovixjs/core</div>
              <div className="text-slate-300">Lifecycle &amp; Container DI</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-white font-bold font-mono">@rovixjs/http</div>
              <div className="text-slate-300">RFC 9110 HTTP Engine</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-white font-bold font-mono">@rovixjs/router</div>
              <div className="text-slate-300">Dual Radix Microsecond Router</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-white font-bold font-mono">@rovixjs/security</div>
              <div className="text-slate-300">Dynamic CSP Nonces &amp; Rate Limiting</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-white font-bold font-mono">@rovixjs/database</div>
              <div className="text-slate-300">Connection Registry &amp; Health Probes</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
            <CheckIcon className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-white font-bold font-mono">@rovixjs/db-drizzle</div>
              <div className="text-slate-300">Drizzle PostgreSQL Adapter</div>
            </div>
          </div>
        </div>

        {/* Scaffolded Directory & Actionable Next Commands */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-base font-mono text-slate-400 flex-wrap gap-2">
          <span>server.ts &bull; app.ts &bull; config.ts &bull; drizzle.config.ts &bull; features/</span>
          <span className="text-blue-400 font-semibold">pnpm run db:generate &amp;&amp; pnpm run db:migrate</span>
        </div>
      </div>

      {/* Footer Info & Instructions */}
      <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-base text-slate-400 flex-wrap gap-2">
        <span>Cinematic Developer Terminal Screen-Recording</span>
        <span>Click any stage tab or use controls to jump or replay</span>
      </div>
    </div>
  );
}
