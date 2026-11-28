# CRUD Architecture Quick Patterns

**Section:** 14 — Tutorials & Patterns
**Full Deep-Dive Tracks:** [Functional Development (Track A)](../programming-styles/FUNCTIONAL_DEVELOPMENT.md) · [Class-Based Development (Track B)](../programming-styles/CLASS_BASED_DEVELOPMENT.md) · [Choosing Styles (Track C)](../programming-styles/CHOOSING_STYLES.md)

This page provides a quick side-by-side reference card for structuring CRUD endpoints in RovixJS. For complete step-by-step teaching tracks—including guards, validation, dependency injection, database patterns, and full test suites—follow the dedicated guides in **Programming Styles**.

---

## Functional vs. Class CRUD Wiring Summary

### 1. Functional Repository + Factory Route Group (`app.group`)

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { NotFoundError, createHttpErrorHandler } from "@rovixjs-internal/http";

export function createNotesApp() {
  const notes = new Map<string, { id: string; title: string }>();
  const app = createNodeHttpApplication({
    http: { handleRequestError: createHttpErrorHandler({ environment: "test" }) },
  });

  app.group("/api/notes", (routes) => {
    routes.get("/", (ctx) => ctx.json({ data: [...notes.values()] }));
    routes.get("/:id", (ctx) => {
      const id = ctx.getParam("id") ?? "";
      const item = notes.get(id);
      if (!item) throw new NotFoundError(`Note '${id}' not found.`);
      return ctx.json({ data: item });
    });
    routes.post("/", async (ctx) => {
      const body = await ctx.readJson<{ readonly title?: string }>();
      const id = crypto.randomUUID();
      const created = { id, title: body.title ?? "Untitled" };
      notes.set(id, created);
      return ctx.json({ data: created }, 201);
    });
  });

  return app;
}
```

### 2. Class-Based Controller + `defineController`

```ts
import { NotFoundError } from "@rovixjs-internal/http";
import {
  defineController,
  type ClassConstructor,
  type RouteContext,
} from "@rovixjs-internal/router";

export class NotesService {
  readonly #notes = new Map<string, { id: string; title: string }>();

  list() {
    return [...this.#notes.values()];
  }

  getById(id: string) {
    const note = this.#notes.get(id);
    if (!note) throw new NotFoundError(`Note '${id}' not found.`);
    return note;
  }

  create(title: string) {
    const created = { id: crypto.randomUUID(), title };
    this.#notes.set(created.id, created);
    return created;
  }
}

export class NotesController {
  static readonly inject = [NotesService] as const;
  readonly #service: NotesService;

  constructor(service: NotesService) {
    this.#service = service;
  }

  list(ctx: RouteContext) {
    return ctx.json({ data: this.#service.list() });
  }

  getOne(ctx: RouteContext) {
    return ctx.json({ data: this.#service.getById(ctx.getParam("id") ?? "") });
  }

  async create(ctx: RouteContext) {
    const body = await ctx.readJson<{ readonly title?: string }>();
    return ctx.json({ data: this.#service.create(body.title ?? "Untitled") }, 201);
  }
}

export const notesControllerDef = defineController({
  controller: NotesController as unknown as ClassConstructor,
  prefix: "/api/notes",
  routes: {
    "GET /": "list",
    "GET /:id": "getOne",
    "POST /": "create",
  },
});
```

---

## Key Rules to Remember Across Both Patterns

1. **Always handle DI controller mounting cleanly**: Register controllers using `app.controller(def)` or `feature.routes` rather than inside `app.group(...)`.
2. **Never trust unvalidated payloads**: Pair JSON reading with `@rovixjs-internal/validation` (`validateRequest` or `createValidationMiddleware`).
3. **Throw typed `HttpError`s**: Throw `NotFoundError` (404), `ConflictError` (409), or `ValidationError` (400) and let `createHttpErrorHandler` produce consistent RFC 7807 Problem Details.

---

## Continue Learning

- [Complete Functional Track (with Users CRUD + Tests)](../programming-styles/FUNCTIONAL_DEVELOPMENT.md)
- [Complete Class-Based Track (with Users CRUD + Tests)](../programming-styles/CLASS_BASED_DEVELOPMENT.md)
- [Complete Users CRUD Master Tutorial (Zero-Setup In-Memory + Vitest)](./CRUD_TUTORIAL.md)
