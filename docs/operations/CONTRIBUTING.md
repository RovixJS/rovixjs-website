# Contributing to RovixJS Documentation

**Audience:** Technical writers, framework contributors, and community members  
**Purpose:** Standards and processes for writing and maintaining RovixJS documentation  

---

## 1. Documentation Philosophy & Standards

The RovixJS documentation adheres to five non-negotiable principles:
1. **Technical Truth Over Marketing**: Never claim a feature exists simply because it is on the roadmap. Document verified reality.
2. **Pedagogical Clarity**: Explain *what* a feature is, *why* it exists, *how* it works internally, and provide complete, runnable code examples.
3. **The Zero-Decorator Identity**: RovixJS has its own identity. Never import or reference NestJS decorators (`@Injectable()`, `@Controller()`). Teach branded tokens and constructor injection.
4. **Pure ECMAScript Standards**: All code examples must use pure ESM (`import`/`export`), `NodeNext` `.js` import extensions, and valid TypeScript types.
5. **Zero-Silent-Skip Verification Policy**: Every code block must be classified and verified by the automated documentation test harness.

---

## 2. The 12-Section Article Standard

When authoring a major documentation article, follow this structure:

1. **Header & Badges**: Page title, target audience, reading time, prerequisites, verification status.
2. **Overview**: Clear definition of the feature.
3. **Why It Exists**: Real-world backend problems solved.
4. **How It Works Internally**: Architectural diagrams or lifecycle flows.
5. **Core Concepts & Terminology**: Plain-language definitions before deep technical usage.
6. **Getting Started**: Minimal working code example.
7. **Complete Practical Examples**: Production-ready code blocks.
8. **Configuration & Options**: Detailed tables of parameters and defaults.
9. **Advanced Capabilities**: Complex or edge-case usage.
10. **Best Practices**: Recommended engineering patterns.
11. **Common Mistakes & Troubleshooting**: Pitfalls and error resolutions.
12. **Related Documentation**: Cross-links to upstream and downstream guides.

---

## 3. The Code Verification Suite (`verify:docs`)

RovixJS runs an automated documentation verification suite (`test/test-docs-examples.mjs`) ensuring that code snippets compile and execute against the real framework runtime:

```bash
# In the rovixjs-website directory:
npm run verify:docs
```

### Verification Classifications:
- **Executable Fixtures**: Complete apps tested against real HTTP sockets.
- **Compile-Only TypeScript**: Type-checked via `tsc --noEmit`.
- **CLI & Declarative Plans**: Validated against JSON schemas.
- **Non-Executable Catalog**: Shell commands, YAML manifests, Dockerfiles, and Nginx configurations.

---

## 4. Submitting Changes

1. Fork the repository.
2. Make your documentation improvements in `docs/` or `src/shared/docs-data.ts`.
3. Run `npm run verify:docs` to ensure 100% test pass rate.
4. Submit a Pull Request with a clear description of the documentation updates.
