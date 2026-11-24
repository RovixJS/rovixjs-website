# RovixJS Testing Guide & Best Practices

**Framework:** RovixJS (`@rovixjs/core`, `@rovixjs/node`)  
**Recommended Test Runner:** Vitest (or Node.js native test runner)  
**Audience:** All backend developers writing automated tests  
**Verification:** Verified against monorepo test suite (39 test suites, 537 automated tests passing)  

---

## 1. Overview — Testing Philosophy in RovixJS

Because RovixJS rejects experimental decorators and runtime reflection in favor of **Zero-Decorator Constructor Dependency Injection**, testing applications is dramatically faster and simpler than in traditional frameworks:
- **Zero Reflection Mocking Shims**: No need for `Test.createTestingModule()` overhead or mocking complex decorator metadata.
- **Pure JavaScript Construction**: In unit tests, services can be instantiated directly via `new UserService(mockRepo)` without booting a container.
- **Ephemeral Port Integration**: Live HTTP server integration tests run on random ephemeral ports (`port: 0`), allowing hundreds of integration test suites to execute concurrently without port collision errors.
- **Pure ESM**: Runs natively in Vitest with zero transpilation slowdowns.

---

## 2. The 3 Testing Tiers

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             TESTING PYRAMID                                      │
├─────────────────────┬────────────────────────────┬───────────────────────────────┤
│ 1. Unit Tests       │ 2. Container Integration   │ 3. Full HTTP End-to-End (E2E) │
│ • Service logic     │ • Graph validation         │ • Real HTTP socket listener   │
│ • Zero container    │ • Token resolution         │ • Ephemeral ports (port: 0)   │
│ • Pure new Service()│ • Feature boundary check   │ • Real fetch() requests       │
│ • Fastest (<1ms)    │ • Overrides test doubles   │ • RFC 7807 verification       │
└─────────────────────┴────────────────────────────┴───────────────────────────────┘
```

---

## 3. Tier 1: Unit Testing (Fastest & Isolated)

Unit tests verify business logic without database connections or network sockets. Simply pass mock objects into the constructor:

```typescript
import { describe, it, expect, vi } from "vitest";
import { UserService } from "../src/features/users/service.js";
import type { IUserRepository } from "../src/features/users/repository.js";
import { NotFoundError, ConflictError } from "@rovixjs/http";

describe("UserService Unit Tests", () => {
  it("should create a user when email is not taken", async () => {
    // 1. Create mock repository
    const mockRepo: IUserRepository = {
      findAll: vi.fn().mockResolvedValue([]),
      findById: vi.fn(),
      create: vi.fn().mockImplementation((user) => Promise.resolve(user)),
      update: vi.fn(),
      delete: vi.fn(),
    };

    // 2. Instantiate service directly via constructor injection
    const service = new UserService(mockRepo);

    // 3. Execute method
    const result = await service.createUser("Alice", "alice@example.com");

    // 4. Assert
    expect(result.name).toBe("Alice");
    expect(result.email).toBe("alice@example.com");
    expect(mockRepo.create).toHaveBeenCalledOnce();
  });

  it("should throw ConflictError if email already exists", async () => {
    const mockRepo: IUserRepository = {
      findAll: vi.fn().mockResolvedValue([
        { id: "1", name: "Existing", email: "taken@example.com", createdAt: new Date() }
      ]),
      findById: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    };

    const service = new UserService(mockRepo);

    // Assert exception is thrown
    await expect(service.createUser("Bob", "taken@example.com"))
      .rejects.toThrow(ConflictError);
  });
});
```

---

## 4. Tier 2: Container Integration Testing (Overrides)

Integration tests verify that providers, features, and tokens resolve correctly within the DI container:

```typescript
import { describe, it, expect } from "vitest";
import { createApplication } from "@rovixjs/node";
import { usersFeature } from "../src/features/users/feature.js";
import { USER_REPOSITORY_TOKEN, USER_SERVICE_TOKEN } from "../src/features/users/tokens.js";
import type { UserService } from "../src/features/users/service.js";

describe("Users Feature DI Integration", () => {
  it("resolves UserService with mocked repository override", async () => {
    const mockRepo = {
      findAll: async () => [{ id: "mock_1", name: "Mock User", email: "mock@example.com" }],
    };

    // Instantiate application with provider override
    const app = createApplication({
      features: [usersFeature],
      overrides: [
        { token: USER_REPOSITORY_TOKEN, useValue: mockRepo },
      ],
    });

    await app.initialize();

    // Resolve UserService from container
    const userService = app.container.resolve<UserService>(USER_SERVICE_TOKEN);
    expect(userService).toBeDefined();

    const users = await userService.listUsers();
    expect(users).toHaveLength(1);
    expect(users[0]?.name).toBe("Mock User");

    await app.shutdown();
  });
});
```

---

## 5. Tier 3: Full HTTP End-to-End (E2E) Testing

E2E tests spin up the real Node.js HTTP server on an ephemeral port (`port: 0`), send real network requests via `fetch()`, and verify response headers and bodies:

```typescript
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createApplication } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";
import { usersFeature } from "../src/features/users/feature.js";

describe("Users HTTP API (End-to-End)", () => {
  let app: any;
  let baseUrl: string;

  beforeAll(async () => {
    const router = createRouter();

    // Setting port: 0 assigns an available random ephemeral port
    app = createApplication({
      server: { host: "127.0.0.1", port: 0 },
      router,
      features: [usersFeature],
    });

    await app.initialize();
    const address = await app.start();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    // Crucial: Cleanly drain connections and stop listening
    await app.shutdown();
  });

  it("GET /api/users returns 200 with list", async () => {
    const response = await fetch(`${baseUrl}/api/users`);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");

    const data = await response.json();
    expect(Array.isArray(data)).toBe(true);
  });

  it("POST /api/users with invalid body returns 400 Problem Details", async () => {
    const response = await fetch(`${baseUrl}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "" }), // Missing email, invalid name
    });

    expect(response.status).toBe(400);
    expect(response.headers.get("content-type")).toContain("application/problem+json");

    const problem = await response.json();
    expect(problem.title).toBe("Validation Failed");
    expect(problem.status).toBe(400);
    expect(problem.issues).toBeDefined();
  });
});
```

---

## 6. Testing Best Practices & Teardown Hygiene

1. **Always use Ephemeral Ports (`port: 0`)**: Never hardcode `port: 3000` in integration tests. Multiple test runners running in parallel will fail with `EADDRINUSE`.
2. **Always Execute `await app.shutdown()`**: Place `await app.shutdown()` in an `afterAll` or `afterEach` hook. This ensures background database pools and network sockets are closed, preventing Vitest hanging with open handles.
3. **Use In-Memory Databases for Tests**: Use SQLite `:memory:` or MongoDB Memory Server during test runs to keep tests fast (<100ms) and hermetic.

---

## 7. Next Steps

- Explore common runtime errors in [Troubleshooting & FAQs](./TROUBLESHOOTING.md).
- Review [Production Deployment Guidelines](./DEPLOYMENT.md).
