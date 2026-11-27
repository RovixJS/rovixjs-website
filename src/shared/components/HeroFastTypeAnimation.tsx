import React, { useState, useEffect, useRef } from "react";
import { CopyButton } from "./CopyButton.js";
import { highlightCode, type SupportedLanguage } from "../syntax-highlighter.js";
import {
  TypeScriptLogo,
  ZodLogo,
  LayersIcon,
  ZapIcon,
  RotateCcwIcon,
  DrizzleLogo,
  TerminalIcon,
  DatabaseIcon,
} from "./Icons.js";

interface SnippetDef {
  id: "server" | "schema" | "di" | "crud" | "cli";
  filename: string;
  language?: SupportedLanguage;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  code: string;
  terminalOutput: {
    command: string;
    logs: string[];
    benchmarkResult: {
      method: string;
      route: string;
      status: number;
      latency: string;
    };
  };
}

const SNIPPETS: SnippetDef[] = [
  {
    id: "server",
    filename: "server.ts",
    language: "typescript",
    icon: TypeScriptLogo,
    tag: "Dual Radix Router",
    code: `import { createNodeHttpServer } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";

const router = createRouter((r) => {
  // O(1) hash map lookup for static endpoints
  r.get("/api/health", async () => ({
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "healthy", runtime: "Node.js 24 LTS" }),
  }));

  // Precompiled parametric route trie
  r.get("/api/users/:id", async (ctx) => ({
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      id: ctx.params.id,
      name: "Alex Vance",
      role: "engineer",
      framework: "RovixJS",
    }),
  }));
});

const server = createNodeHttpServer({ handler: router.handle, port: 3000 });
await server.listen();`,
    terminalOutput: {
      command: "npx tsx src/server.ts",
      logs: [
        "✓ ESM NodeNext runtime initialized",
        "✓ Dual Radix hash index loaded (O(1) resolution)",
        "⚡ Listening on http://127.0.0.1:3000",
      ],
      benchmarkResult: {
        method: "GET",
        route: "/api/users/42",
        status: 200,
        latency: "4.81 ms HTTP mean",
      },
    },
  },
  {
    id: "crud",
    filename: "users.service.ts",
    language: "typescript",
    icon: DrizzleLogo,
    tag: "Drizzle ORM CRUD",
    code: `import { getDrizzleToken } from "@rovixjs/db-drizzle";
import { users } from "./schema.js";
import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export class UserService {
  // Pure constructor DI: zero decorators, zero reflection, erasableSyntaxOnly safe
  static readonly inject = [getDrizzleToken()] as const;
  readonly #db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.#db = db;
  }

  // 1. Create User
  async create(name: string, email: string) {
    const [user] = await this.#db.insert(users).values({ name, email }).returning();
    return user;
  }

  // 2. Read User by ID
  async findById(id: string) {
    const [user] = await this.#db.select().from(users).where(eq(users.id, id));
    return user ?? null;
  }

  // 3. Update User
  async update(id: string, name: string) {
    const [user] = await this.#db.update(users).set({ name }).where(eq(users.id, id)).returning();
    return user ?? null;
  }

  // 4. Delete User
  async delete(id: string) {
    await this.#db.delete(users).where(eq(users.id, id));
  }
}`,
    terminalOutput: {
      command: "curl -X POST http://127.0.0.1:3000/api/users",
      logs: [
        "✓ Drizzle PostgreSQL pool connection active",
        "✓ Insert transaction committed (UUID generated)",
      ],
      benchmarkResult: {
        method: "POST",
        route: "/api/users [201]",
        status: 201,
        latency: "1.8 ms end-to-end",
      },
    },
  },
  {
    id: "schema",
    filename: "routes.ts",
    language: "typescript",
    icon: ZodLogo,
    tag: "Zod Schema V1",
    code: `import { z } from "zod";
import { createValidationMiddleware, getValidatedData } from "@rovixjs/validation";

const UserSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  role: z.enum(["admin", "member"]),
});

// Compile-time inferred request validation
router.post(
  "/api/users",
  { middleware: [createValidationMiddleware({ body: UserSchema })] },
  async (ctx) => {
    const data = getValidatedData(ctx);
    return {
      statusCode: 201,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ success: true, user: data.body }),
    };
  },
);`,
    terminalOutput: {
      command: "pnpm test:schema",
      logs: [
        "✓ Validation middleware benchmark: 1.0µs mean",
        "✓ Zero-reflection type inference active",
      ],
      benchmarkResult: {
        method: "POST",
        route: "/api/users",
        status: 201,
        latency: "1.0 µs middleware mean",
      },
    },
  },
  {
    id: "di",
    filename: "di.ts",
    language: "typescript",
    icon: LayersIcon,
    tag: "Zero-Decorator DI",
    code: `import { createToken, defineProvider } from "@rovixjs/core";

export interface DatabaseService {
  query(sql: string, params?: unknown[]): Promise<unknown>;
}

export const DB_TOKEN = createToken<DatabaseService>("DB");

// Compile-time constructor DI: Zero reflect-metadata (@rovixjs-internal/* workspace 0.0.0)
export class UserService {
  static readonly inject = [DB_TOKEN] as const;
  readonly #db: DatabaseService;

  constructor(db: DatabaseService) {
    this.#db = db;
  }

  async getUser(id: string) {
    return this.#db.query("SELECT * FROM users WHERE id = ?", [id]);
  }
}

export const userProvider = defineProvider({
  provide: UserService,
  inject: [DB_TOKEN],
  factory: (db) => new UserService(db as DatabaseService),
});`,
    terminalOutput: {
      command: "rovix doctor --json",
      logs: [
        "✓ 0ms reflect-metadata overhead (0 polyfills)",
        "✓ Deterministic constructor dependency graph",
      ],
      benchmarkResult: {
        method: "RESOLVE",
        route: "Token<UserService>",
        status: 200,
        latency: "0.0 µs",
      },
    },
  },
  {
    id: "cli",
    filename: "rovix.sh",
    language: "bash",
    icon: TerminalIcon,
    tag: "CLI & Diagnostics",
    code: `# 1. Scaffold database starter locally (pre-release @rovixjs-internal/*)
node packages/create-rovixjs/bin/create-rovixjs.js billing-service --starter database --database drizzle --skip-install --yes

# 2. Dual-style code generators (Class & Functional)
pnpm exec rovix generate controller users --style class
pnpm exec rovix generate service users --style class
pnpm exec rovix generate repository users --style class

# 3. Environment & strict TypeScript diagnostics
pnpm exec rovix doctor`,
    terminalOutput: {
      command: "pnpm exec rovix doctor",
      logs: [
        "PASS [rovix.typescript] Strict tsconfig checks passed",
        "PASS [rovix.dependencies] Installed @rovixjs-internal/* dependencies look valid",
        "PASS [rovix.entrypoint] Found src/server.ts (isHealthy: true)",
      ],
      benchmarkResult: {
        method: "DOCTOR",
        route: "18 pass / 1 info / 0 err",
        status: 200,
        latency: "isHealthy: true",
      },
    },
  },
];

export function HeroFastTypeAnimation() {
  const [activeSnippetIdx, setActiveSnippetIdx] = useState(0);
  const [typedCharsCount, setTypedCharsCount] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [pingEffect, setPingEffect] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const snippet = SNIPPETS[activeSnippetIdx];
  const typingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const cycleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Fast-typing effect execution
  useEffect(() => {
    setTypedCharsCount(0);
    setIsTypingComplete(false);
    setShowTerminal(false);
    setPingEffect(false);

    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    if (cycleTimerRef.current) clearTimeout(cycleTimerRef.current);

    const fullCode = snippet.code;
    let currentIdx = 0;

    // Fast typing speed: 14ms per tick (2 characters per tick = blazing fast developer pace)
    typingTimerRef.current = setInterval(() => {
      if (isPaused) return;

      currentIdx += 2;
      if (currentIdx >= fullCode.length) {
        currentIdx = fullCode.length;
        if (typingTimerRef.current) clearInterval(typingTimerRef.current);
        setTypedCharsCount(fullCode.length);
        setIsTypingComplete(true);

        // Slide in live terminal execution output
        setTimeout(() => {
          setShowTerminal(true);
        }, 120);

        // Cycle to next snippet after 5.5s
        cycleTimerRef.current = setTimeout(() => {
          if (!isPaused) {
            setActiveSnippetIdx((prev) => (prev + 1) % SNIPPETS.length);
          }
        }, 5500);
      } else {
        setTypedCharsCount(currentIdx);
      }
    }, 14);

    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      if (cycleTimerRef.current) clearTimeout(cycleTimerRef.current);
    };
  }, [activeSnippetIdx, isPaused]);

  const handleTabSwitch = (idx: number) => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    if (cycleTimerRef.current) clearTimeout(cycleTimerRef.current);
    setActiveSnippetIdx(idx);
  };

  const handleReplay = () => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    if (cycleTimerRef.current) clearTimeout(cycleTimerRef.current);
    setActiveSnippetIdx((curr) => curr);
    setTypedCharsCount(0);
    setIsTypingComplete(false);
    setShowTerminal(false);
  };

  const handleManualPing = () => {
    setPingEffect(true);
    setTimeout(() => {
      setPingEffect(false);
    }, 450);
  };

  const displayedCode = snippet.code.slice(0, typedCharsCount);
  const highlightedLines = highlightCode(displayedCode, snippet.language || "typescript");

  return (
    <div className="relative group w-full">
      {/* Radiant Glow Behind Window */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-[#D95D39]/30 via-[#C59B6D]/20 to-[#E47755]/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />

      {/* Main Studio Frame */}
      <div className="w-full rounded-2xl sm:rounded-3xl bg-[#14161A]/95 backdrop-blur-xl border border-[#2D313A] shadow-2xl overflow-hidden ring-1 ring-white/10 transition-all duration-300 flex flex-col">
        {/* Window Chrome Header Bar */}
        <div className="px-4 sm:px-5 py-3 bg-[#181B22] border-b border-[#262A33] flex items-center justify-between gap-3 select-none">
          {/* Traffic light window dots & Tabs */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex items-center gap-1.5 shrink-0"
              aria-hidden="true"
            >
              <span className="w-3 h-3 rounded-full bg-[#EF4444] inline-block shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#F59E0B] inline-block shadow-xs" />
              <span className="w-3 h-3 rounded-full bg-[#10B981] inline-block shadow-xs" />
            </div>

            {/* Clickable tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {SNIPPETS.map((snip, idx) => {
                const IconComponent = snip.icon;
                const isActive = activeSnippetIdx === idx;
                return (
                  <button
                    key={snip.id}
                    type="button"
                    onClick={() => handleTabSwitch(idx)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#262A33] text-[#F5F2ED] border border-[#3B3F49] shadow-xs font-semibold"
                        : "text-[#858A93] hover:text-[#F5F2ED] hover:bg-[#1E2128]"
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{snip.filename}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Header Status Pill & Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#262A33] border border-[#3B3F49] text-[11px] font-mono text-[#D95D39] font-semibold">
              <ZapIcon className="w-3 h-3 text-[#D95D39]" />
              <span>{snippet.tag}</span>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              title="Replay fast typing animation"
              className="p-1.5 rounded-lg bg-[#20232B] hover:bg-[#2A2E39] text-[#A6A8B0] hover:text-[#F5F2ED] transition-colors border border-[#2D313A] cursor-pointer"
            >
              <RotateCcwIcon className="w-3.5 h-3.5" />
            </button>

            <CopyButton text={snippet.code} />
          </div>
        </div>

        {/* Code Editor Body */}
        <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed h-[290px] overflow-y-auto no-scrollbar bg-[#111317]">
          <pre className="text-[#D6D8DE] font-mono leading-relaxed">
            {highlightedLines.map((line, lIdx) => (
              <div
                key={line.lineNumber}
                className="hover:bg-[#181B22]/60 transition-colors"
              >
                <span className="inline-block w-6 text-right select-none text-[#565B66] text-xs mr-3 font-mono opacity-60">
                  {line.lineNumber}
                </span>
                <span
                  dangerouslySetInnerHTML={{ __html: line.html }}
                  className="whitespace-pre"
                />
                {/* Blinking typing cursor on the last line while typing */}
                {lIdx === highlightedLines.length - 1 && (
                  <span
                    className={`inline-block w-2 h-4 -mb-0.5 ml-0.5 bg-[#D95D39] align-middle ${
                      isTypingComplete
                        ? "animate-pulse opacity-75"
                        : "animate-bounce"
                    }`}
                  />
                )}
              </div>
            ))}
          </pre>
        </div>

        {/* Dynamic Terminal Execution Drawer */}
        <div
          className={`border-t border-[#262A33] bg-[#16181D] transition-all duration-300 ${
            showTerminal
              ? "p-3.5 opacity-100"
              : "max-h-0 p-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-[#242831] mb-2">
            <div className="flex items-center gap-2 text-[#A6A8B0]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[#F5F2ED] font-semibold text-xs truncate">
                $ {snippet.terminalOutput.command}
              </span>
            </div>
            <button
              type="button"
              onClick={handleManualPing}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#D95D39] hover:bg-[#B84625] text-white text-[11px] font-bold shadow-soft transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
            >
              <ZapIcon
                className={`w-3 h-3 ${pingEffect ? "animate-spin text-amber-200" : ""}`}
              />
              <span>Run sample</span>
            </button>
          </div>

          {/* Output Logs & Live Benchmark Result */}
          <div className="space-y-1 font-mono text-xs">
            {snippet.terminalOutput.logs.map((log, i) => (
              <div
                key={i}
                className="text-[#858A93] flex items-center gap-2 text-[11px] sm:text-xs"
              >
                <span>{log}</span>
              </div>
            ))}
            <div
              className={`mt-1.5 p-2 rounded-lg bg-[#1D2027] border border-[#2E333D] flex items-center justify-between transition-all duration-200 ${
                pingEffect
                  ? "bg-[#3A2724] border-[#D95D39] ring-2 ring-[#D95D39]/40"
                  : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold font-mono text-xs">
                  {snippet.terminalOutput.benchmarkResult.method}
                </span>
                <span className="text-[#F5F2ED] font-mono text-xs">
                  {snippet.terminalOutput.benchmarkResult.route}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold font-mono">
                  {snippet.terminalOutput.benchmarkResult.status}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[#C59B6D] font-bold">
                  Latency
                </span>
                <span className="font-bold text-[#E47755] bg-[#3A2724] px-2 py-0.5 rounded border border-[#D95D39]/40 font-mono text-xs">
                  {snippet.terminalOutput.benchmarkResult.latency}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Status Bar */}
        <div className="px-4 py-2.5 bg-[#0E1013] border-t border-[#1E2128] flex items-center justify-between text-[11px] font-mono text-[#777D88]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              <span>100% ESM NodeNext</span>
            </span>
            <span className="hidden sm:inline text-[#565B66]">&bull;</span>
            <span className="hidden sm:inline text-[#A6A8B0]">
              Zero Cold-Start Overhead
            </span>
          </div>
          <span className="text-[#D95D39] font-medium">
            Compiled Radix Dispatch (4.81 ms HTTP)
          </span>
        </div>
      </div>
    </div>
  );
}
