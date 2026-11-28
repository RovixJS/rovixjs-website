// AUTO-GENERATED from docs/api-reference/API_CLI.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "api-cli",
  "title": "API Reference — CLI & Project Initializer",
  "section": "API Reference",
  "description": "Complete AST-verified symbol reference for @rovixjs-internal/cli and create-rovixjs (69 exports).",
  "keywords": [
    "api",
    "cli",
    "create-rovixjs",
    "compileProjectPlan",
    "parseCliArguments"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "packages-covered",
      "text": "Packages Covered",
      "level": 2
    },
    {
      "id": "@rovixjs-internalcli",
      "text": "`@rovixjs-internal/cli`",
      "level": 2
    },
    {
      "id": "clicommand",
      "text": "`CliCommand`",
      "level": 3
    },
    {
      "id": "doctorcategory",
      "text": "`DoctorCategory`",
      "level": 3
    },
    {
      "id": "doctordiagnostic",
      "text": "`DoctorDiagnostic`",
      "level": 3
    },
    {
      "id": "doctordiagnosticstatus",
      "text": "`DoctorDiagnosticStatus`",
      "level": 3
    },
    {
      "id": "doctorreport",
      "text": "`DoctorReport`",
      "level": 3
    },
    {
      "id": "findprojectroot",
      "text": "`findProjectRoot`",
      "level": 3
    },
    {
      "id": "generatecontroller",
      "text": "`generateController`",
      "level": 3
    },
    {
      "id": "generatedfile",
      "text": "`GeneratedFile`",
      "level": 3
    },
    {
      "id": "generatefeature",
      "text": "`generateFeature`",
      "level": 3
    },
    {
      "id": "generateguard",
      "text": "`generateGuard`",
      "level": 3
    },
    {
      "id": "generatemiddleware",
      "text": "`generateMiddleware`",
      "level": 3
    },
    {
      "id": "generateoptions",
      "text": "`GenerateOptions`",
      "level": 3
    },
    {
      "id": "generaterepository",
      "text": "`generateRepository`",
      "level": 3
    },
    {
      "id": "generateresult",
      "text": "`GenerateResult`",
      "level": 3
    },
    {
      "id": "generateroute",
      "text": "`generateRoute`",
      "level": 3
    },
    {
      "id": "generateservice",
      "text": "`generateService`",
      "level": 3
    },
    {
      "id": "generatevalidator",
      "text": "`generateValidator`",
      "level": 3
    },
    {
      "id": "generatormap",
      "text": "`generatorMap`",
      "level": 3
    },
    {
      "id": "generatortype",
      "text": "`GeneratorType`",
      "level": 3
    },
    {
      "id": "getcliversion",
      "text": "`getCliVersion`",
      "level": 3
    },
    {
      "id": "handledoctorcommand",
      "text": "`handleDoctorCommand`",
      "level": 3
    },
    {
      "id": "handlegeneratecommand",
      "text": "`handleGenerateCommand`",
      "level": 3
    },
    {
      "id": "printcliversion",
      "text": "`printCliVersion`",
      "level": 3
    },
    {
      "id": "printdoctorhelp",
      "text": "`printDoctorHelp`",
      "level": 3
    },
    {
      "id": "printgeneratehelp",
      "text": "`printGenerateHelp`",
      "level": 3
    },
    {
      "id": "printmainhelp",
      "text": "`printMainHelp`",
      "level": 3
    },
    {
      "id": "programmingstyle",
      "text": "`ProgrammingStyle`",
      "level": 3
    },
    {
      "id": "projectcontext",
      "text": "`ProjectContext`",
      "level": 3
    },
    {
      "id": "resolveprojectcontext",
      "text": "`resolveProjectContext`",
      "level": 3
    },
    {
      "id": "runcli-@rovixjs-internalcli",
      "text": "`runCli` (`@rovixjs-internal/cli`)",
      "level": 3
    },
    {
      "id": "rundoctor",
      "text": "`runDoctor`",
      "level": 3
    },
    {
      "id": "rungenerator",
      "text": "`runGenerator`",
      "level": 3
    },
    {
      "id": "create-rovixjs",
      "text": "`create-rovixjs`",
      "level": 2
    },
    {
      "id": "clioptions",
      "text": "`CliOptions`",
      "level": 3
    },
    {
      "id": "colors",
      "text": "`colors`",
      "level": 3
    },
    {
      "id": "compileprojectplan",
      "text": "`compileProjectPlan`",
      "level": 3
    },
    {
      "id": "composepackagejson",
      "text": "`composePackageJson`",
      "level": 3
    },
    {
      "id": "composetemplatefiles",
      "text": "`composeTemplateFiles`",
      "level": 3
    },
    {
      "id": "createstagingsession",
      "text": "`createStagingSession`",
      "level": 3
    },
    {
      "id": "databasetype",
      "text": "`DatabaseType`",
      "level": 3
    },
    {
      "id": "detectpackagemanager",
      "text": "`detectPackageManager`",
      "level": 3
    },
    {
      "id": "directoryevaluation",
      "text": "`DirectoryEvaluation`",
      "level": 3
    },
    {
      "id": "evaluatedestinationdirectory",
      "text": "`evaluateDestinationDirectory`",
      "level": 3
    },
    {
      "id": "generateproject",
      "text": "`generateProject`",
      "level": 3
    },
    {
      "id": "getpackagescope",
      "text": "`getPackageScope`",
      "level": 3
    },
    {
      "id": "gitresult",
      "text": "`GitResult`",
      "level": 3
    },
    {
      "id": "initializegitrepository",
      "text": "`initializeGitRepository`",
      "level": 3
    },
    {
      "id": "installresult",
      "text": "`InstallResult`",
      "level": 3
    },
    {
      "id": "packagemanager",
      "text": "`PackageManager`",
      "level": 3
    },
    {
      "id": "parsecliarguments",
      "text": "`parseCliArguments`",
      "level": 3
    },
    {
      "id": "printhelp",
      "text": "`printHelp`",
      "level": 3
    },
    {
      "id": "printplansummary",
      "text": "`printPlanSummary`",
      "level": 3
    },
    {
      "id": "printsuccesssummary",
      "text": "`printSuccessSummary`",
      "level": 3
    },
    {
      "id": "printwelcomebanner",
      "text": "`printWelcomeBanner`",
      "level": 3
    },
    {
      "id": "projectplan",
      "text": "`ProjectPlan`",
      "level": 3
    },
    {
      "id": "projectscaffoldresult",
      "text": "`ProjectScaffoldResult`",
      "level": 3
    },
    {
      "id": "rendertemplatestodirectory",
      "text": "`renderTemplatesToDirectory`",
      "level": 3
    },
    {
      "id": "resolveprojectpath",
      "text": "`resolveProjectPath`",
      "level": 3
    },
    {
      "id": "runcli-create-rovixjs",
      "text": "`runCli` (`create-rovixjs`)",
      "level": 3
    },
    {
      "id": "runinteractivewizard",
      "text": "`runInteractiveWizard`",
      "level": 3
    },
    {
      "id": "runpackagemanagerinstall",
      "text": "`runPackageManagerInstall`",
      "level": 3
    },
    {
      "id": "sqldialect",
      "text": "`SqlDialect`",
      "level": 3
    },
    {
      "id": "stagingsession",
      "text": "`StagingSession`",
      "level": 3
    },
    {
      "id": "startertype",
      "text": "`StarterType`",
      "level": 3
    },
    {
      "id": "templatefile",
      "text": "`TemplateFile`",
      "level": 3
    },
    {
      "id": "templategenerator",
      "text": "`TemplateGenerator`",
      "level": 3
    },
    {
      "id": "validateprojectname",
      "text": "`validateProjectName`",
      "level": 3
    },
    {
      "id": "validatesymlinkboundary",
      "text": "`validateSymlinkBoundary`",
      "level": 3
    },
    {
      "id": "validationresult",
      "text": "`ValidationResult`",
      "level": 3
    },
    {
      "id": "verifystagingintegrity",
      "text": "`verifyStagingIntegrity`",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "Packages Covered",
      "table": {
        "headers": [
          "Package",
          "Canonical",
          "Re-exports",
          "Total AST",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/cli`",
            "32",
            "0",
            "32",
            "Implemented",
            "Programmatic CLI runner, generator templates, and project doctor checkers."
          ],
          [
            "`create-rovixjs`",
            "37",
            "0",
            "37",
            "Implemented",
            "Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/cli`",
      "text": "Programmatic CLI runner, generator templates, and project doctor checkers. Total AST-verified exports: **32** (**32** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`CliCommand`](#clicommand)",
            "`type`",
            "Public",
            "Union type of supported top-level CLI command names: \"generate\", \"doctor\", \"help\", or \"version\"."
          ],
          [
            "[`DoctorCategory`](#doctorcategory)",
            "`type`",
            "Public",
            "Union type categorizing diagnostics emitted by `rovix doctor`: \"project\", \"dependencies\", \"configuration\", \"structure\", or \"runtime\"."
          ],
          [
            "[`DoctorDiagnostic`](#doctordiagnostic)",
            "`interface`",
            "Public",
            "Single audit finding returned by `rovix doctor` describing category, status, title, message, optional file path, and remediation."
          ],
          [
            "[`DoctorDiagnosticStatus`](#doctordiagnosticstatus)",
            "`type`",
            "Public",
            "Severity/outcome union for doctor diagnostics: \"pass\", \"warn\", \"error\", or \"info\"."
          ],
          [
            "[`DoctorReport`](#doctorreport)",
            "`interface`",
            "Public",
            "Aggregated diagnostic report returned by runDoctor() and emitted as JSON by `rovix doctor --json`."
          ],
          [
            "[`findProjectRoot`](#findprojectroot)",
            "`function`",
            "Internal / Plumbing",
            "Walks upward from startDir to locate the nearest directory containing a package.json file."
          ],
          [
            "[`generateController`](#generatecontroller)",
            "`function`",
            "Public",
            "Generates a typed RovixJS controller file in class style (default) or functional route-registration style."
          ],
          [
            "[`GeneratedFile`](#generatedfile)",
            "`interface`",
            "Public",
            "Represents a single generated file entry with its relative/target path and rendered string content."
          ],
          [
            "[`generateFeature`](#generatefeature)",
            "`function`",
            "Public",
            "Generates a RovixJS feature module file combining defineFeature() and a functional route registration helper."
          ],
          [
            "[`generateGuard`](#generateguard)",
            "`function`",
            "Public",
            "Generates a Bearer-token authorization guard middleware in functional style (default) or class style."
          ],
          [
            "[`generateMiddleware`](#generatemiddleware)",
            "`function`",
            "Public",
            "Generates transport-neutral HTTP middleware timing templates in functional style (default) or class style."
          ],
          [
            "[`GenerateOptions`](#generateoptions)",
            "`interface`",
            "Public",
            "Input options controlling generator type, identifier name, target root, programming style, package scope, dry-run, and overwrite behavior."
          ],
          [
            "[`generateRepository`](#generaterepository)",
            "`function`",
            "Public",
            "Generates a persistence-agnostic data access repository scaffold in class style (default) or functional factory style."
          ],
          [
            "[`GenerateResult`](#generateresult)",
            "`interface`",
            "Public",
            "Outcome summary returned by all CLI generators detailing success status, generated files, writtenFiles, skippedFiles, and optional error."
          ],
          [
            "[`generateRoute`](#generateroute)",
            "`function`",
            "Public",
            "Generates a route module with list, getById, and create stubs in functional style (default) or class style."
          ],
          [
            "[`generateService`](#generateservice)",
            "`function`",
            "Public",
            "Generates a domain service scaffold with findAll, findById, and create stubs in class style (default) or functional style."
          ],
          [
            "[`generateValidator`](#generatevalidator)",
            "`function`",
            "Public",
            "Generates a payload validation module in functional throwing style (default) or ValidationSchema class style."
          ],
          [
            "[`generatorMap`](#generatormap)",
            "`const`",
            "Internal / Plumbing",
            "Lookup table mapping each GeneratorType string to its corresponding generator function."
          ],
          [
            "[`GeneratorType`](#generatortype)",
            "`type`",
            "Public",
            "Union of the 8 supported generator types: controller, route, service, repository, middleware, guard, validator, or feature."
          ],
          [
            "[`getCliVersion`](#getcliversion)",
            "`function`",
            "Internal / Plumbing",
            "Reads the CLI package version string from the package.json manifest relative to the compiled module."
          ],
          [
            "[`handleDoctorCommand`](#handledoctorcommand)",
            "`function`",
            "Internal / Plumbing",
            "Executes the `rovix doctor` subcommand, parsing flags and printing either JSON or formatted human-readable diagnostics."
          ],
          [
            "[`handleGenerateCommand`](#handlegeneratecommand)",
            "`function`",
            "Internal / Plumbing",
            "Parses `rovix generate` (or `g`) arguments, resolves ProjectContext, invokes the matching generator, and logs results."
          ],
          [
            "[`printCliVersion`](#printcliversion)",
            "`function`",
            "Internal / Plumbing",
            "Prints the formatted `rovix v<version>` string to stdout."
          ],
          [
            "[`printDoctorHelp`](#printdoctorhelp)",
            "`function`",
            "Internal / Plumbing",
            "Prints usage, description, and available flags for the `rovix doctor` command to stdout."
          ],
          [
            "[`printGenerateHelp`](#printgeneratehelp)",
            "`function`",
            "Internal / Plumbing",
            "Prints usage, supported generator aliases, options, and examples for `rovix generate` to stdout."
          ],
          [
            "[`printMainHelp`](#printmainhelp)",
            "`function`",
            "Internal / Plumbing",
            "Prints top-level `rovix` CLI usage, commands, and global flags to stdout."
          ],
          [
            "[`ProgrammingStyle`](#programmingstyle)",
            "`type`",
            "Public",
            "Union selecting generated template style: \"functional\" or \"class\"."
          ],
          [
            "[`ProjectContext`](#projectcontext)",
            "`interface`",
            "Public",
            "Resolved metadata about a RovixJS project including root directory, parsed package.json, detected package scope, and TypeScript presence."
          ],
          [
            "[`resolveProjectContext`](#resolveprojectcontext)",
            "`function`",
            "Internal / Plumbing",
            "Discovers the project root, parses package.json, checks tsconfig.json, and infers @rovixjs vs @rovixjs-internal package scope."
          ],
          [
            "[`runCli`](#runcli-@rovixjs-internalcli)",
            "`function`",
            "Public",
            "Primary entrypoint for the rovix CLI that dispatches commands and flags to help, version, generate, or doctor handlers."
          ],
          [
            "[`runDoctor`](#rundoctor)",
            "`function`",
            "Public",
            "Runs read-only project diagnostics across project detection, dependencies, configuration, structure, and runtime compatibility."
          ],
          [
            "[`runGenerator`](#rungenerator)",
            "`function`",
            "Public",
            "Dispatches a GenerateOptions payload to the generator function registered in generatorMap for options.type."
          ]
        ]
      }
    },
    {
      "title": "`CliCommand`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CliCommand } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union type of supported top-level CLI command names: \"generate\", \"doctor\", \"help\", or \"version\".",
        "**Behavior & Lifecycle:** Enumerates canonical command names handled by runCli().",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-1",
        "language": "typescript",
        "filename": "api-cli-1.ts",
        "content": "export type CliCommand = \"generate\" | \"doctor\" | \"help\" | \"version\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`runCli`](#runcli-@rovixjs-internalcli)"
    },
    {
      "title": "`DoctorCategory`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DoctorCategory } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union type categorizing diagnostics emitted by `rovix doctor`: \"project\", \"dependencies\", \"configuration\", \"structure\", or \"runtime\".",
        "**Behavior & Lifecycle:** Assigned on every DoctorDiagnostic object returned by runDoctor().",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-2",
        "language": "typescript",
        "filename": "api-cli-2.ts",
        "content": "export type DoctorCategory = \"project\" | \"dependencies\" | \"configuration\" | \"structure\" | \"runtime\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DoctorDiagnostic`](#doctordiagnostic) · [`runDoctor`](#rundoctor)"
    },
    {
      "title": "`DoctorDiagnostic`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DoctorDiagnostic } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Single audit finding returned by `rovix doctor` describing category, status, title, message, optional file path, and remediation.",
        "**Behavior & Lifecycle:** Collected in DoctorReport.diagnostics and serialized directly by `rovix doctor --json`.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-3",
        "language": "typescript",
        "filename": "api-cli-3.ts",
        "content": "export interface DoctorDiagnostic {\n    readonly category: DoctorCategory;\n    readonly file?: string | undefined;\n    readonly message: string;\n    readonly remediation?: string | undefined;\n    readonly status: DoctorDiagnosticStatus;\n    readonly title: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`category`",
            "Required",
            "`DoctorCategory`",
            "Diagnostic group: project | dependencies | configuration | structure | runtime."
          ],
          [
            "`file`",
            "Optional",
            "`string | undefined`",
            "Optional path to package.json, tsconfig.json, or inspected source directory."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Detailed human-readable finding explanation."
          ],
          [
            "`remediation`",
            "Optional",
            "`string | undefined`",
            "Actionable guidance displayed when status is \"warn\" or \"error\"."
          ],
          [
            "`status`",
            "Required",
            "`DoctorDiagnosticStatus`",
            "Check outcome: pass | warn | error | info."
          ],
          [
            "`title`",
            "Required",
            "`string`",
            "Concise check heading printed by rovix doctor."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DoctorCategory`](#doctorcategory) · [`DoctorDiagnosticStatus`](#doctordiagnosticstatus) · [`DoctorReport`](#doctorreport) · [`runDoctor`](#rundoctor)"
    },
    {
      "title": "`DoctorDiagnosticStatus`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DoctorDiagnosticStatus } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Severity/outcome union for doctor diagnostics: \"pass\", \"warn\", \"error\", or \"info\".",
        "**Behavior & Lifecycle:** Determines badge formatting ([PASS]/[WARN]/[ERROR]/[INFO]) and DoctorReport counts; only \"error\" sets isHealthy to false.",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-4",
        "language": "typescript",
        "filename": "api-cli-4.ts",
        "content": "export type DoctorDiagnosticStatus = \"pass\" | \"warn\" | \"error\" | \"info\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DoctorDiagnostic`](#doctordiagnostic) · [`DoctorReport`](#doctorreport) · [`handleDoctorCommand`](#handledoctorcommand)"
    },
    {
      "title": "`DoctorReport`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DoctorReport } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Aggregated diagnostic report returned by runDoctor() and emitted as JSON by `rovix doctor --json`.",
        "**Behavior & Lifecycle:** Contains diagnostics[], passCount, warnCount, errorCount, infoCount, isHealthy (errorCount === 0), and projectRoot.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-5",
        "language": "typescript",
        "filename": "api-cli-5.ts",
        "content": "export interface DoctorReport {\n    readonly diagnostics: readonly DoctorDiagnostic[];\n    readonly errorCount: number;\n    readonly infoCount: number;\n    readonly isHealthy: boolean;\n    readonly passCount: number;\n    readonly projectRoot: string;\n    readonly warnCount: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`diagnostics`",
            "Required",
            "`readonly DoctorDiagnostic[]`",
            "Ordered array of all DoctorDiagnostic items across the 5 audit categories."
          ],
          [
            "`errorCount`",
            "Required",
            "`number`",
            "Total diagnostics with status \"error\"."
          ],
          [
            "`infoCount`",
            "Required",
            "`number`",
            "Total informational diagnostics."
          ],
          [
            "`isHealthy`",
            "Required",
            "`boolean`",
            "True iff errorCount === 0."
          ],
          [
            "`passCount`",
            "Required",
            "`number`",
            "Total passing diagnostic checks."
          ],
          [
            "`projectRoot`",
            "Required",
            "`string`",
            "Resolved project root directory audited by runDoctor()."
          ],
          [
            "`warnCount`",
            "Required",
            "`number`",
            "Total diagnostics with status \"warn\"."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DoctorDiagnostic`](#doctordiagnostic) · [`runDoctor`](#rundoctor) · [`handleDoctorCommand`](#handledoctorcommand)"
    },
    {
      "title": "`findProjectRoot`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { findProjectRoot } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Walks upward from startDir to locate the nearest directory containing a package.json file.",
        "**Behavior & Lifecycle:** Resolves startDir and iterates parent directories via path.dirname() until access(package.json) succeeds or parent === current.",
        "**Returns:** Promise resolving to the absolute path of the directory containing package.json, or undefined if the filesystem root is reached.",
        "**Errors & Edge Cases:** Does not throw when package.json is absent; returns undefined."
      ],
      "code": {
        "id": "api-cli-code-6",
        "language": "typescript",
        "filename": "api-cli-6.ts",
        "content": "export declare function findProjectRoot(startDir?: string): Promise<string | undefined>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`startDir`",
            "Optional",
            "`string`",
            "Starting directory path; defaults to process.cwd()."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`resolveProjectContext`](#resolveprojectcontext) · [`ProjectContext`](#projectcontext)"
    },
    {
      "title": "`generateController`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateController } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a typed RovixJS controller file in class style (default) or functional route-registration style.",
        "**Behavior & Lifecycle:** Validates options.name, outputs <kebab>.controller.ts in options.directory or src/features/<kebab>, using @rovixjs or @rovixjs-internal imports, and writes atomically per file unless skipped or dry-run.",
        "**Returns:** Promise resolving to a GenerateResult with generated content, writtenFiles, and skippedFiles.",
        "**Errors & Edge Cases:** Throws Error on invalid identifier names (empty, null bytes, path separators, \"..\", Windows reserved names) or directory traversal outside projectRoot; returns success: false on existing-file conflict without overwrite."
      ],
      "code": {
        "id": "api-cli-code-7",
        "language": "typescript",
        "filename": "api-cli-7.ts",
        "content": "export declare function generateController(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional style (default \"class\"), directory, packageScope, dryRun, and overwrite."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-8",
        "language": "typescript",
        "filename": "api-cli-8.ts",
        "content": "import { generateController } from \"@rovixjs-internal/cli\";\n\nconst out = await generateController({\n  name: \"users\",\n  type: \"controller\",\n  style: \"class\",\n  projectRoot: \"/tmp/app\",\n  dryRun: true,\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`generateRoute`](#generateroute) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`GeneratedFile`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { GeneratedFile } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Represents a single generated file entry with its relative/target path and rendered string content.",
        "**Behavior & Lifecycle:** Returned inside GenerateResult.files even during --dry-run.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-9",
        "language": "typescript",
        "filename": "api-cli-9.ts",
        "content": "export interface GeneratedFile {\n    readonly content: string;\n    readonly path: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`content`",
            "Required",
            "`string`",
            "Rendered UTF-8 TypeScript file contents."
          ],
          [
            "`path`",
            "Required",
            "`string`",
            "Relative destination file path inside target projectRoot."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generateFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateFeature } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a RovixJS feature module file combining defineFeature() and a functional route registration helper.",
        "**Behavior & Lifecycle:** Outputs <camel>Feature and register<Pascal>Routes into options.directory or src/features/<kebab>/<kebab>.feature.ts using erasableSyntaxOnly-compatible TypeScript.",
        "**Returns:** Promise resolving to a GenerateResult for <kebab>.feature.ts.",
        "**Errors & Edge Cases:** Throws Error on invalid name or path escape outside projectRoot; returns success: false when the target exists without overwrite."
      ],
      "code": {
        "id": "api-cli-code-10",
        "language": "typescript",
        "filename": "api-cli-10.ts",
        "content": "export declare function generateFeature(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional directory, packageScope, dryRun, and overwrite (style is ignored)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-11",
        "language": "typescript",
        "filename": "api-cli-11.ts",
        "content": "import { generateFeature } from \"@rovixjs-internal/cli\";\n\nconst out = await generateFeature({\n  name: \"billing\",\n  type: \"feature\",\n  style: \"functional\",\n  projectRoot: \"/tmp/app\",\n  dryRun: true,\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generateGuard`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateGuard } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a Bearer-token authorization guard middleware in functional style (default) or class style.",
        "**Behavior & Lifecycle:** Outputs into options.directory or src/guards/<kebab>.guard.ts importing UnauthorizedError from <scope>/http. Both functional and class templates use erasableSyntaxOnly-compatible explicit field declarations.",
        "**Returns:** Promise resolving to a GenerateResult for <kebab>.guard.ts.",
        "**Errors & Edge Cases:** Throws Error on invalid name or path escape outside projectRoot; returns success: false on existing-file conflict without overwrite."
      ],
      "code": {
        "id": "api-cli-code-12",
        "language": "typescript",
        "filename": "api-cli-12.ts",
        "content": "export declare function generateGuard(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional style (default \"functional\"), directory, packageScope, dryRun, and overwrite."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-13",
        "language": "typescript",
        "filename": "api-cli-13.ts",
        "content": "import { generateGuard } from \"@rovixjs-internal/cli\";\n\nconst preview = await generateGuard({\n  name: \"admin-auth\",\n  type: \"guard\",\n  style: \"class\",\n  projectRoot: \"/tmp/app\",\n  dryRun: true,\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`generateMiddleware`](#generatemiddleware) · [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generateMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateMiddleware } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates transport-neutral HTTP middleware timing templates in functional style (default) or class style.",
        "**Behavior & Lifecycle:** Outputs create<Pascal>Middleware() or <Pascal>Middleware into options.directory or src/middleware/<kebab>.middleware.ts using erasableSyntaxOnly-compatible TypeScript.",
        "**Returns:** Promise resolving to a GenerateResult for <kebab>.middleware.ts.",
        "**Errors & Edge Cases:** Throws Error on invalid name or path escape outside projectRoot; returns success: false on existing-file conflict without overwrite."
      ],
      "code": {
        "id": "api-cli-code-14",
        "language": "typescript",
        "filename": "api-cli-14.ts",
        "content": "export declare function generateMiddleware(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional style (default \"functional\"), directory, packageScope, dryRun, and overwrite."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`generateGuard`](#generateguard) · [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`GenerateOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { GenerateOptions } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Input options controlling generator type, identifier name, target root, programming style, package scope, dry-run, and overwrite behavior.",
        "**Behavior & Lifecycle:** Passed to runGenerator() and individual generate* functions.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-15",
        "language": "typescript",
        "filename": "api-cli-15.ts",
        "content": "export interface GenerateOptions {\n    readonly directory?: string | undefined;\n    readonly dryRun?: boolean | undefined;\n    readonly name: string;\n    readonly overwrite?: boolean | undefined;\n    readonly packageScope?: \"@rovixjs\" | \"@rovixjs-internal\" | undefined;\n    readonly projectRoot: string;\n    readonly style?: ProgrammingStyle | undefined;\n    readonly type: GeneratorType;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`directory`",
            "Optional",
            "`string | undefined`",
            "Optional custom output directory overriding src/<plural>/ convention."
          ],
          [
            "`dryRun`",
            "Optional",
            "`boolean | undefined`",
            "When true, computes generated files without writing to disk."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Component identifier (validated against traversal and normalized to kebab/Pascal case)."
          ],
          [
            "`overwrite`",
            "Optional",
            "`boolean | undefined`",
            "Permits replacing existing destination files when true (default false)."
          ],
          [
            "`packageScope`",
            "Optional",
            "`\"@rovixjs\" | \"@rovixjs-internal\" | undefined`",
            "Import scope written into generated files (\"@rovixjs\" or \"@rovixjs-internal\")."
          ],
          [
            "`projectRoot`",
            "Required",
            "`string`",
            "Project root boundary path enforced by generator path guards."
          ],
          [
            "`style`",
            "Optional",
            "`ProgrammingStyle | undefined`",
            "Code generation track: \"functional\" or \"class\"."
          ],
          [
            "`type`",
            "Required",
            "`GeneratorType`",
            "GeneratorType target (controller | route | service | repository | middleware | guard | validator | feature)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`GeneratorType`](#generatortype) · [`ProgrammingStyle`](#programmingstyle) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generateRepository`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateRepository } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a persistence-agnostic data access repository scaffold in class style (default) or functional factory style.",
        "**Behavior & Lifecycle:** Outputs <Pascal>Entity and <Pascal>Repository (or create<Pascal>Repository) with findById, save, and delete stubs into options.directory or src/features/<kebab>.",
        "**Returns:** Promise resolving to a GenerateResult for <kebab>.repository.ts.",
        "**Errors & Edge Cases:** Throws Error on invalid name or path escape outside projectRoot; returns success: false on existing-file conflict without overwrite."
      ],
      "code": {
        "id": "api-cli-code-16",
        "language": "typescript",
        "filename": "api-cli-16.ts",
        "content": "export declare function generateRepository(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional style (default \"class\"), directory, dryRun, and overwrite."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`generateService`](#generateservice) · [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`GenerateResult`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { GenerateResult } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Outcome summary returned by all CLI generators detailing success status, generated files, writtenFiles, skippedFiles, and optional error.",
        "**Behavior & Lifecycle:** When existing files are skipped and writtenFiles is empty, success is false and error describes the --overwrite conflict.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-17",
        "language": "typescript",
        "filename": "api-cli-17.ts",
        "content": "export interface GenerateResult {\n    readonly error?: string | undefined;\n    readonly files: readonly GeneratedFile[];\n    readonly skippedFiles: readonly string[];\n    readonly success: boolean;\n    readonly writtenFiles: readonly string[];\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`error`",
            "Optional",
            "`string | undefined`",
            "Human-readable conflict or validation error message when success is false."
          ],
          [
            "`files`",
            "Required",
            "`readonly GeneratedFile[]`",
            "Rendered GeneratedFile descriptors (paths and contents)."
          ],
          [
            "`skippedFiles`",
            "Required",
            "`readonly string[]`",
            "Files skipped during generation (for example on non-overwrite collisions)."
          ],
          [
            "`success`",
            "Required",
            "`boolean`",
            "True when generation succeeded without conflicts or errors."
          ],
          [
            "`writtenFiles`",
            "Required",
            "`readonly string[]`",
            "Paths actually persisted to disk (empty on --dry-run)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`GeneratedFile`](#generatedfile) · [`GenerateOptions`](#generateoptions) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generateRoute`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateRoute } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a route module with list, getById, and create stubs in functional style (default) or class style.",
        "**Behavior & Lifecycle:** Outputs register<Pascal>Routes() or <Pascal>Route (with static prefix/routes) into options.directory or src/features/<kebab> using erasableSyntaxOnly-compatible TypeScript.",
        "**Returns:** Promise resolving to a GenerateResult for <kebab>.route.ts.",
        "**Errors & Edge Cases:** Throws Error on invalid name or path escape outside projectRoot; returns success: false on existing-file conflict without overwrite."
      ],
      "code": {
        "id": "api-cli-code-18",
        "language": "typescript",
        "filename": "api-cli-18.ts",
        "content": "export declare function generateRoute(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional style (default \"functional\"), directory, packageScope, dryRun, and overwrite."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`generateController`](#generatecontroller) · [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generateService`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateService } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a domain service scaffold with findAll, findById, and create stubs in class style (default) or functional style.",
        "**Behavior & Lifecycle:** Outputs <Pascal>Item and <Pascal>Service (or create<Pascal>Service) into options.directory or src/features/<kebab> using erasableSyntaxOnly-compatible TypeScript.",
        "**Returns:** Promise resolving to a GenerateResult for <kebab>.service.ts.",
        "**Errors & Edge Cases:** Throws Error on invalid name or path escape outside projectRoot; returns success: false on existing-file conflict without overwrite."
      ],
      "code": {
        "id": "api-cli-code-19",
        "language": "typescript",
        "filename": "api-cli-19.ts",
        "content": "export declare function generateService(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional style (default \"class\"), directory, dryRun, and overwrite."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`generateRepository`](#generaterepository) · [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generateValidator`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateValidator } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a payload validation module in functional throwing style (default) or ValidationSchema class style.",
        "**Behavior & Lifecycle:** Outputs validate<Pascal>() throwing ValidationError or <Pascal>Validator implementing ValidationSchema into options.directory or src/validators using erasableSyntaxOnly-compatible TypeScript.",
        "**Returns:** Promise resolving to a GenerateResult for <kebab>.validator.ts.",
        "**Errors & Edge Cases:** Throws Error on invalid name or path escape outside projectRoot; returns success: false on existing-file conflict without overwrite."
      ],
      "code": {
        "id": "api-cli-code-20",
        "language": "typescript",
        "filename": "api-cli-20.ts",
        "content": "export declare function generateValidator(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions specifying name, projectRoot, optional style (default \"functional\"), directory, packageScope, dryRun, and overwrite."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`runGenerator`](#rungenerator)"
    },
    {
      "title": "`generatorMap`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generatorMap } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `const` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Lookup table mapping each GeneratorType string to its corresponding generator function.",
        "**Behavior & Lifecycle:** Maps controller, feature, guard, middleware, repository, route, service, and validator to generate* functions; used by runGenerator().",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-21",
        "language": "typescript",
        "filename": "api-cli-21.ts",
        "content": "export declare const generatorMap: Record<GeneratorType, (options: GenerateOptions) => Promise<GenerateResult>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`runGenerator`](#rungenerator) · [`GeneratorType`](#generatortype)"
    },
    {
      "title": "`GeneratorType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { GeneratorType } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of the 8 supported generator types: controller, route, service, repository, middleware, guard, validator, or feature.",
        "**Behavior & Lifecycle:** Keys generatorMap and configures GenerateOptions.type.",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-22",
        "language": "typescript",
        "filename": "api-cli-22.ts",
        "content": "export type GeneratorType = \"controller\" | \"route\" | \"service\" | \"repository\" | \"middleware\" | \"guard\" | \"validator\" | \"feature\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`generatorMap`](#generatormap) · [`GenerateOptions`](#generateoptions) · [`ProgrammingStyle`](#programmingstyle)"
    },
    {
      "title": "`getCliVersion`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getCliVersion } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Reads the CLI package version string from the package.json manifest relative to the compiled module.",
        "**Behavior & Lifecycle:** Reads ../../package.json relative to import.meta.url and parses its version property.",
        "**Returns:** Promise resolving to the package.json version string, or \"0.0.0\" if unavailable or unreadable.",
        "**Errors & Edge Cases:** Catches filesystem and JSON parse errors and falls back to \"0.0.0\"."
      ],
      "code": {
        "id": "api-cli-code-23",
        "language": "typescript",
        "filename": "api-cli-23.ts",
        "content": "export declare function getCliVersion(): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`printCliVersion`](#printcliversion) · [`runCli`](#runcli-@rovixjs-internalcli)"
    },
    {
      "title": "`handleDoctorCommand`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { handleDoctorCommand } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Executes the `rovix doctor` subcommand, parsing flags and printing either JSON or formatted human-readable diagnostics.",
        "**Behavior & Lifecycle:** Supports --help/-h, --cwd <path> / --cwd=<path> (default process.cwd()), and --json. Human-readable output prints header, Project Root, [PASS]/[WARN]/[ERROR]/[INFO] badges with title, message, optional File and Remediation, and a Summary count line.",
        "**Returns:** Promise resolving to exit code 0 when report.isHealthy (errorCount === 0) or --help is requested, and 1 when errors are detected.",
        "**Errors & Edge Cases:** Unknown flags are ignored; missing value after trailing --cwd leaves cwd at process.cwd()."
      ],
      "code": {
        "id": "api-cli-code-24",
        "language": "typescript",
        "filename": "api-cli-24.ts",
        "content": "export declare function handleDoctorCommand(argv: readonly string[]): Promise<number>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`argv`",
            "Required",
            "`readonly string[]`",
            "CLI arguments following the \"doctor\" subcommand."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`runDoctor`](#rundoctor) · [`printDoctorHelp`](#printdoctorhelp) · [`DoctorReport`](#doctorreport) · [`runCli`](#runcli-@rovixjs-internalcli)"
    },
    {
      "title": "`handleGenerateCommand`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { handleGenerateCommand } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Parses `rovix generate` (or `g`) arguments, resolves ProjectContext, invokes the matching generator, and logs results.",
        "**Behavior & Lifecycle:** Parses --style/-s (functional|class), --directory/-d, --cwd, --overwrite, --dry-run, --package-scope (@rovixjs|@rovixjs-internal), and positional <type> <name> via TYPE_ALIASES (c, controller, f, feature, guard, m, middleware, r, repo, repository, rt, route, s, service, v, validator); defaults packageScope to --package-scope ?? projectContext?.packageScope ?? \"@rovixjs\".",
        "**Returns:** Promise resolving to 0 on help or successful generation/dry-run, or 1 on invalid flags, missing args, unknown type, or file conflicts.",
        "**Errors & Edge Cases:** Logs errors and returns 1 on missing <type>/<name>, invalid --style or --package-scope values, unknown generator type, conflict/generation failure, or thrown exceptions; unrecognized flags starting with \"-\" are ignored."
      ],
      "code": {
        "id": "api-cli-code-25",
        "language": "typescript",
        "filename": "api-cli-25.ts",
        "content": "export declare function handleGenerateCommand(argv: readonly string[]): Promise<number>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`argv`",
            "Required",
            "`readonly string[]`",
            "CLI arguments following \"generate\" or \"g\"."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`printGenerateHelp`](#printgeneratehelp) · [`runGenerator`](#rungenerator) · [`resolveProjectContext`](#resolveprojectcontext) · [`GenerateOptions`](#generateoptions)"
    },
    {
      "title": "`printCliVersion`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printCliVersion } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints the formatted `rovix v<version>` string to stdout.",
        "**Behavior & Lifecycle:** Awaits getCliVersion() and logs `rovix v${version}`.",
        "**Returns:** Promise<void>.",
        "**Errors & Edge Cases:** Does not throw because getCliVersion() suppresses read/parse failures."
      ],
      "code": {
        "id": "api-cli-code-26",
        "language": "typescript",
        "filename": "api-cli-26.ts",
        "content": "export declare function printCliVersion(): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`getCliVersion`](#getcliversion) · [`runCli`](#runcli-@rovixjs-internalcli)"
    },
    {
      "title": "`printDoctorHelp`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printDoctorHelp } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints usage, description, and available flags for the `rovix doctor` command to stdout.",
        "**Behavior & Lifecycle:** Documents --cwd <path>, --json, and --help/-h using TTY-aware ANSI colors.",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-27",
        "language": "typescript",
        "filename": "api-cli-27.ts",
        "content": "export declare function printDoctorHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`handleDoctorCommand`](#handledoctorcommand) · [`runDoctor`](#rundoctor)"
    },
    {
      "title": "`printGenerateHelp`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printGenerateHelp } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints usage, supported generator aliases, options, and examples for `rovix generate` to stdout.",
        "**Behavior & Lifecycle:** Documents all 8 generator types, --style, --directory, --cwd, --overwrite, --dry-run, --package-scope, and --help/-h.",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-28",
        "language": "typescript",
        "filename": "api-cli-28.ts",
        "content": "export declare function printGenerateHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`handleGenerateCommand`](#handlegeneratecommand) · [`generatorMap`](#generatormap)"
    },
    {
      "title": "`printMainHelp`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printMainHelp } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints top-level `rovix` CLI usage, commands, and global flags to stdout.",
        "**Behavior & Lifecycle:** Invoked by runCli() for empty arguments, help/--help/-h, or after unknown-command errors.",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-29",
        "language": "typescript",
        "filename": "api-cli-29.ts",
        "content": "export declare function printMainHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`runCli`](#runcli-@rovixjs-internalcli) · [`printGenerateHelp`](#printgeneratehelp) · [`printDoctorHelp`](#printdoctorhelp)"
    },
    {
      "title": "`ProgrammingStyle`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProgrammingStyle } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union selecting generated template style: \"functional\" or \"class\".",
        "**Behavior & Lifecycle:** Defaults differ by generator: class for controller/service/repository, functional for route/middleware/guard/validator, and ignored by feature.",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-30",
        "language": "typescript",
        "filename": "api-cli-30.ts",
        "content": "export type ProgrammingStyle = \"functional\" | \"class\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`GenerateOptions`](#generateoptions) · [`GeneratorType`](#generatortype)"
    },
    {
      "title": "`ProjectContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProjectContext } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolved metadata about a RovixJS project including root directory, parsed package.json, detected package scope, and TypeScript presence.",
        "**Behavior & Lifecycle:** Returned by resolveProjectContext() and consumed by handleGenerateCommand() and runDoctor().",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-31",
        "language": "typescript",
        "filename": "api-cli-31.ts",
        "content": "export interface ProjectContext {\n    readonly hasTypeScript: boolean;\n    readonly packageJson: Record<string, unknown>;\n    readonly packageJsonPath: string;\n    readonly packageScope: \"@rovixjs\" | \"@rovixjs-internal\";\n    readonly projectRoot: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`hasTypeScript`",
            "Required",
            "`boolean`",
            "True when tsconfig.json exists or typescript is declared."
          ],
          [
            "`packageJson`",
            "Required",
            "`Record<string, unknown>`",
            "Parsed root package.json manifest object."
          ],
          [
            "`packageJsonPath`",
            "Required",
            "`string`",
            "Absolute path to the detected package.json."
          ],
          [
            "`packageScope`",
            "Required",
            "`\"@rovixjs\" | \"@rovixjs-internal\"`",
            "Inferred package scope (\"@rovixjs\" vs \"@rovixjs-internal\")."
          ],
          [
            "`projectRoot`",
            "Required",
            "`string`",
            "Absolute path of the discovered project root directory."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`resolveProjectContext`](#resolveprojectcontext) · [`findProjectRoot`](#findprojectroot)"
    },
    {
      "title": "`resolveProjectContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { resolveProjectContext } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Discovers the project root, parses package.json, checks tsconfig.json, and infers @rovixjs vs @rovixjs-internal package scope.",
        "**Behavior & Lifecycle:** Checks dependencies/devDependencies for @rovixjs-internal/{core,node,cli} then @rovixjs/{core,node,cli}, then ROVIXJS_PUBLIC_PACKAGES / ROVIXJS_INTERNAL_PACKAGES env vars, defaulting to \"@rovixjs\".",
        "**Returns:** Promise resolving to a ProjectContext, or undefined if no package.json exists or package.json fails JSON parsing.",
        "**Errors & Edge Cases:** Returns undefined on missing or malformed JSON in package.json."
      ],
      "code": {
        "id": "api-cli-code-32",
        "language": "typescript",
        "filename": "api-cli-32.ts",
        "content": "export declare function resolveProjectContext(targetDir?: string): Promise<ProjectContext | undefined>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`targetDir`",
            "Optional",
            "`string`",
            "Starting directory to inspect; defaults to process.cwd()."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`findProjectRoot`](#findprojectroot) · [`ProjectContext`](#projectcontext) · [`runDoctor`](#rundoctor) · [`handleGenerateCommand`](#handlegeneratecommand)"
    },
    {
      "title": "`runCli` (`@rovixjs-internal/cli`)",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { runCli } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Primary entrypoint for the rovix CLI that dispatches commands and flags to help, version, generate, or doctor handlers.",
        "**Behavior & Lifecycle:** Routes empty/\"--help\"/\"-h\"/\"help\" to printMainHelp(), \"--version\"/\"-v\"/\"version\" to printCliVersion(), \"generate\"/\"g\" to handleGenerateCommand(), and \"doctor\" to handleDoctorCommand(); prints error and main help for unknown commands.",
        "**Returns:** Promise resolving to numeric process exit code 0 on success or 1 on unknown command or handler failure.",
        "**Errors & Edge Cases:** Logs unknown command errors to stderr and returns exit code 1 rather than throwing."
      ],
      "code": {
        "id": "api-cli-code-33",
        "language": "typescript",
        "filename": "api-cli-33.ts",
        "content": "export declare function runCli(argv?: readonly string[]): Promise<number>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`argv`",
            "Optional",
            "`readonly string[]`",
            "Optional CLI argument list excluding the executable and script path; defaults to process.argv.slice(2)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`handleGenerateCommand`](#handlegeneratecommand) · [`handleDoctorCommand`](#handledoctorcommand) · [`printMainHelp`](#printmainhelp) · [`printCliVersion`](#printcliversion)"
    },
    {
      "title": "`runDoctor`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { runDoctor } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Runs read-only project diagnostics across project detection, dependencies, configuration, structure, and runtime compatibility.",
        "**Behavior & Lifecycle:** Resolves ProjectContext; always runs detectProject, and if context exists runs checkDependencies (core/node/router, scope consistency, Prisma/Drizzle/Mongoose/Pino/Observability/Security/Validation), checkConfiguration (tsconfig strictness & NodeNext/Node16/ESNext module, .env/.env.example existence without reading secrets), checkProjectStructure (src/, entrypoints, src/features/), and checkRuntime (Node >= 18.3.0, package manager, TypeScript dependency).",
        "**Returns:** Promise resolving to a DoctorReport containing diagnostics, status counts, isHealthy (errorCount === 0), and resolved projectRoot.",
        "**Errors & Edge Cases:** Never mutates files or makes network requests; JSON parse failures in tsconfig.json emit an error DoctorDiagnostic instead of throwing."
      ],
      "code": {
        "id": "api-cli-code-34",
        "language": "typescript",
        "filename": "api-cli-34.ts",
        "content": "export declare function runDoctor(targetDir?: string): Promise<DoctorReport>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`targetDir`",
            "Optional",
            "`string`",
            "Optional target directory to inspect; defaults to process.cwd()."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-35",
        "language": "typescript",
        "filename": "api-cli-35.ts",
        "content": "import { runDoctor } from \"@rovixjs-internal/cli\";\n\nconst report = await runDoctor(process.cwd());\nconsole.log(report.isHealthy, report.passCount, report.errorCount);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`DoctorReport`](#doctorreport) · [`DoctorDiagnostic`](#doctordiagnostic) · [`handleDoctorCommand`](#handledoctorcommand) · [`resolveProjectContext`](#resolveprojectcontext)"
    },
    {
      "title": "`runGenerator`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { runGenerator } from \"@rovixjs-internal/cli\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Dispatches a GenerateOptions payload to the generator function registered in generatorMap for options.type.",
        "**Behavior & Lifecycle:** Looks up generatorMap[options.type] and awaits handler(options).",
        "**Returns:** Promise resolving to the GenerateResult produced by the selected generator.",
        "**Errors & Edge Cases:** Throws TypeError if an invalid runtime type is passed; propagates validation or path-safety errors from the underlying generator."
      ],
      "code": {
        "id": "api-cli-code-36",
        "language": "typescript",
        "filename": "api-cli-36.ts",
        "content": "export declare function runGenerator(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`",
            "GenerateOptions containing the target GeneratorType, name, projectRoot, and generation flags."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-37",
        "language": "typescript",
        "filename": "api-cli-37.ts",
        "content": "import { runGenerator } from \"@rovixjs-internal/cli\";\n\nconst result = await runGenerator({\n  type: \"service\",\n  name: \"invoices\",\n  projectRoot: process.cwd(),\n  dryRun: true,\n  style: \"functional\",\n});\nconsole.log(result.files.map((f) => f.path));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`generatorMap`](#generatormap) · [`GenerateOptions`](#generateoptions) · [`GenerateResult`](#generateresult) · [`handleGenerateCommand`](#handlegeneratecommand)"
    },
    {
      "title": "`create-rovixjs`",
      "text": "Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging. Total AST-verified exports: **37** (**37** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`CliOptions`](#clioptions)",
            "`interface`",
            "Public",
            "Parsed raw CLI flags, positional project name, or --plan metadata prior to compilation into a ProjectPlan."
          ],
          [
            "[`colors`](#colors)",
            "`const`",
            "Internal / Plumbing",
            "Internal ANSI terminal color formatting helpers (bold, cyan, dim, green, red, yellow) gated by TTY and NO_COLOR."
          ],
          [
            "[`compileProjectPlan`](#compileprojectplan)",
            "`function`",
            "Public",
            "Validates CliOptions and fills in all defaults to produce a deterministic ProjectPlan."
          ],
          [
            "[`composePackageJson`](#composepackagejson)",
            "`function`",
            "Public",
            "Constructs the generated project's package.json manifest object tailored to starter, database ORM, SQL dialect, and package scope."
          ],
          [
            "[`composeTemplateFiles`](#composetemplatefiles)",
            "`function`",
            "Public",
            "Assembles the complete array of TemplateFile objects for a ProjectPlan including base files, starter files, and package.json."
          ],
          [
            "[`createStagingSession`](#createstagingsession)",
            "`function`",
            "Internal / Plumbing",
            "Creates a sibling temporary staging directory on the same filesystem volume for atomic project publishing and signal cleanup."
          ],
          [
            "[`DatabaseType`](#databasetype)",
            "`type`",
            "Public",
            "Union of supported database integration options: \"prisma\", \"drizzle\", \"mongoose\", or \"none\"."
          ],
          [
            "[`detectPackageManager`](#detectpackagemanager)",
            "`function`",
            "Internal / Plumbing",
            "Detects the active or installed package manager (pnpm, yarn, or npm)."
          ],
          [
            "[`DirectoryEvaluation`](#directoryevaluation)",
            "`interface`",
            "Public",
            "Evaluation result describing whether a target directory exists, is empty, and is allowed for scaffolding."
          ],
          [
            "[`evaluateDestinationDirectory`](#evaluatedestinationdirectory)",
            "`function`",
            "Internal / Plumbing",
            "Enforces destination directory policy allowing only non-existent or completely empty directories."
          ],
          [
            "[`generateProject`](#generateproject)",
            "`function`",
            "Public",
            "Executes the full scaffolding pipeline: destination validation, dry-run or atomic staging/publish, dependency install, and git init."
          ],
          [
            "[`getPackageScope`](#getpackagescope)",
            "`function`",
            "Internal / Plumbing",
            "Resolves the npm package scope (\"@rovixjs\" or \"@rovixjs-internal\") used inside generated imports and package.json."
          ],
          [
            "[`GitResult`](#gitresult)",
            "`interface`",
            "Public",
            "Outcome object returned by initializeGitRepository() indicating success and optional error details."
          ],
          [
            "[`initializeGitRepository`](#initializegitrepository)",
            "`function`",
            "Internal / Plumbing",
            "Initializes a Git repository in the scaffolded project and creates an initial commit."
          ],
          [
            "[`InstallResult`](#installresult)",
            "`interface`",
            "Public",
            "Outcome object returned by runPackageManagerInstall() indicating install success and optional failure message."
          ],
          [
            "[`PackageManager`](#packagemanager)",
            "`type`",
            "Public",
            "Union of supported Node.js package managers: \"npm\", \"pnpm\", or \"yarn\"."
          ],
          [
            "[`parseCliArguments`](#parsecliarguments)",
            "`function`",
            "Public",
            "Parses create-rovixjs CLI flags, positional project name, or a --plan JSON file into CliOptions."
          ],
          [
            "[`printHelp`](#printhelp)",
            "`function`",
            "Internal / Plumbing",
            "Prints create-rovixjs CLI usage, options, and invocation examples to stdout."
          ],
          [
            "[`printPlanSummary`](#printplansummary)",
            "`function`",
            "Internal / Plumbing",
            "Prints a human-readable summary of the resolved ProjectPlan before project generation starts."
          ],
          [
            "[`printSuccessSummary`](#printsuccesssummary)",
            "`function`",
            "Internal / Plumbing",
            "Prints the completion summary, install warning (if any), and tailored next-step CLI commands after scaffolding."
          ],
          [
            "[`printWelcomeBanner`](#printwelcomebanner)",
            "`function`",
            "Internal / Plumbing",
            "Prints the styled RovixJS initializer welcome banner to stdout."
          ],
          [
            "[`ProjectPlan`](#projectplan)",
            "`interface`",
            "Public",
            "Complete resolved scaffolding specification consumed by template composition and generateProject()."
          ],
          [
            "[`ProjectScaffoldResult`](#projectscaffoldresult)",
            "`interface`",
            "Public",
            "Structured summary returned by generateProject() reporting created files and install/git outcomes."
          ],
          [
            "[`renderTemplatesToDirectory`](#rendertemplatestodirectory)",
            "`function`",
            "Internal / Plumbing",
            "Composes all template files for a ProjectPlan and writes them into the target staging or destination directory."
          ],
          [
            "[`resolveProjectPath`](#resolveprojectpath)",
            "`function`",
            "Internal / Plumbing",
            "Normalizes and resolves a target project path against an explicit or current working directory."
          ],
          [
            "[`runCli`](#runcli-create-rovixjs)",
            "`function`",
            "Public",
            "Main entrypoint for the create-rovixjs CLI that parses flags or --plan files, optionally runs the interactive wizard, and scaffolds the project."
          ],
          [
            "[`runInteractiveWizard`](#runinteractivewizard)",
            "`function`",
            "Internal / Plumbing",
            "Prompts the user interactively via readline for project name, starter, database/dialect, package manager, install, and git preferences."
          ],
          [
            "[`runPackageManagerInstall`](#runpackagemanagerinstall)",
            "`function`",
            "Internal / Plumbing",
            "Executes `<packageManager> install` inside a scaffolded project directory without throwing on non-zero exits."
          ],
          [
            "[`SqlDialect`](#sqldialect)",
            "`type`",
            "Public",
            "Union of SQL dialects supported by Prisma and Drizzle database templates: \"postgresql\", \"mysql\", or \"sqlite\"."
          ],
          [
            "[`StagingSession`](#stagingsession)",
            "`interface`",
            "Internal / Plumbing",
            "Handle representing an active sibling staging directory with atomic publish() and idempotent cleanup() methods."
          ],
          [
            "[`StarterType`](#startertype)",
            "`type`",
            "Public",
            "Union selecting the project starter archetype: \"minimal\" or \"database\"."
          ],
          [
            "[`TemplateFile`](#templatefile)",
            "`interface`",
            "Public",
            "Interface representing a single scaffolded file with its relative output path and full text content."
          ],
          [
            "[`TemplateGenerator`](#templategenerator)",
            "`type`",
            "Public",
            "Function type signature for starter template generators transforming a ProjectPlan into TemplateFile entries."
          ],
          [
            "[`validateProjectName`](#validateprojectname)",
            "`function`",
            "Public",
            "Validates a candidate project name against npm naming, path-safety, length, and Windows reserved-name constraints."
          ],
          [
            "[`validateSymlinkBoundary`](#validatesymlinkboundary)",
            "`function`",
            "Internal / Plumbing",
            "Verifies that an existing target path is not an external symbolic link pointing outside its resolved path."
          ],
          [
            "[`ValidationResult`](#validationresult)",
            "`interface`",
            "Public",
            "Result object returned by validateProjectName() indicating validity and an optional diagnostic error message."
          ],
          [
            "[`verifyStagingIntegrity`](#verifystagingintegrity)",
            "`function`",
            "Internal / Plumbing",
            "Validates required files, package.json metadata, and tsconfig.json syntax inside a staging directory before publishing."
          ]
        ]
      }
    },
    {
      "title": "`CliOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CliOptions } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Parsed raw CLI flags, positional project name, or --plan metadata prior to compilation into a ProjectPlan.",
        "**Behavior & Lifecycle:** Returned by parseCliArguments() and consumed by compileProjectPlan() or runInteractiveWizard().",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-38",
        "language": "typescript",
        "filename": "api-cli-38.ts",
        "content": "export interface CliOptions {\n    readonly projectName?: string | undefined;\n    readonly targetDirectory?: string | undefined;\n    readonly starter?: StarterType | undefined;\n    readonly database?: DatabaseType | undefined;\n    readonly dialect?: SqlDialect | undefined;\n    readonly packageManager?: PackageManager | undefined;\n    readonly install?: boolean | undefined;\n    readonly git?: boolean | undefined;\n    readonly planPath?: string | undefined;\n    readonly yes?: boolean | undefined;\n    readonly dryRun?: boolean | undefined;\n    readonly packageScope?: \"@rovixjs\" | \"@rovixjs-internal\" | undefined;\n    readonly help?: boolean | undefined;\n    readonly version?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`projectName`",
            "Optional",
            "`string | undefined`",
            "Optional positional project directory/name parsed from CLI arguments."
          ],
          [
            "`targetDirectory`",
            "Optional",
            "`string | undefined`",
            "Resolved absolute or relative destination directory path."
          ],
          [
            "`starter`",
            "Optional",
            "`StarterType | undefined`",
            "Requested template archetype (\"minimal\" | \"database\")."
          ],
          [
            "`database`",
            "Optional",
            "`DatabaseType | undefined`",
            "Selected database integration (\"none\" | \"prisma\" | \"drizzle\" | \"mongoose\")."
          ],
          [
            "`dialect`",
            "Optional",
            "`SqlDialect | undefined`",
            "Selected SQL dialect for Prisma or Drizzle (\"postgresql\" | \"mysql\" | \"sqlite\")."
          ],
          [
            "`packageManager`",
            "Optional",
            "`PackageManager | undefined`",
            "Target package manager (\"pnpm\" | \"npm\" | \"yarn\")."
          ],
          [
            "`install`",
            "Optional",
            "`boolean | undefined`",
            "Boolean flag overriding automatic dependency installation."
          ],
          [
            "`git`",
            "Optional",
            "`boolean | undefined`",
            "Boolean flag controlling automatic git init + initial commit."
          ],
          [
            "`planPath`",
            "Optional",
            "`string | undefined`",
            "Optional JSON plan file path supplied via --plan."
          ],
          [
            "`yes`",
            "Optional",
            "`boolean | undefined`",
            "Skips interactive wizard prompts using compiled defaults when true."
          ],
          [
            "`dryRun`",
            "Optional",
            "`boolean | undefined`",
            "Simulates scaffolding and prints plan without creating files."
          ],
          [
            "`packageScope`",
            "Optional",
            "`\"@rovixjs\" | \"@rovixjs-internal\" | undefined`",
            "Explicit package import scope (\"@rovixjs\" | \"@rovixjs-internal\")."
          ],
          [
            "`help`",
            "Optional",
            "`boolean | undefined`",
            "Displays CLI usage instructions when true."
          ],
          [
            "`version`",
            "Optional",
            "`boolean | undefined`",
            "Displays create-rovixjs version string when true."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseCliArguments`](#parsecliarguments) · [`compileProjectPlan`](#compileprojectplan) · [`runInteractiveWizard`](#runinteractivewizard) · [`ProjectPlan`](#projectplan)"
    },
    {
      "title": "`colors`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { colors } from \"create-rovixjs\";`",
        "**Kind:** `const` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Internal ANSI terminal color formatting helpers (bold, cyan, dim, green, red, yellow) gated by TTY and NO_COLOR.",
        "**Behavior & Lifecycle:** Re-exported from diagnostics.ts; wraps strings in ANSI escape sequences only when process.stdout.isTTY is truthy, NO_COLOR is unset, and TERM !== \"dumb\".",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-39",
        "language": "typescript",
        "filename": "api-cli-39.ts",
        "content": "export declare const colors: {\n    bold: (s: string) => string;\n    cyan: (s: string) => string;\n    dim: (s: string) => string;\n    green: (s: string) => string;\n    red: (s: string) => string;\n    yellow: (s: string) => string;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`printWelcomeBanner`](#printwelcomebanner) · [`printPlanSummary`](#printplansummary) · [`printSuccessSummary`](#printsuccesssummary)"
    },
    {
      "title": "`compileProjectPlan`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { compileProjectPlan } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates CliOptions and fills in all defaults to produce a deterministic ProjectPlan.",
        "**Behavior & Lifecycle:** Defaults projectName to \"my-app\", validates via validateProjectName(), preserves options.targetDirectory or resolves from projectName, defaults starter to \"minimal\" (or database=\"prisma\", dialect=\"postgresql\" for \"database\", omitting dialect for \"mongoose\"), auto-detects packageManager, defaults installDependencies/initializeGit to true, and resolves packageScope via options.packageScope ?? (ROVIXJS_PUBLIC_PACKAGES === \"true\" ? \"@rovixjs\" : \"@rovixjs-internal\").",
        "**Returns:** A validated ProjectPlan ready for generateProject().",
        "**Errors & Edge Cases:** Throws Error if validateProjectName(projectName) fails or resolveProjectPath() rejects the name."
      ],
      "code": {
        "id": "api-cli-code-40",
        "language": "typescript",
        "filename": "api-cli-40.ts",
        "content": "export declare function compileProjectPlan(options: CliOptions): ProjectPlan;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CliOptions`",
            "Parsed CliOptions from parseCliArguments() or programmatic caller."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-41",
        "language": "typescript",
        "filename": "api-cli-41.ts",
        "content": "import { compileProjectPlan } from \"create-rovixjs\";\n\nconst plan = compileProjectPlan({\n  projectName: \"orders-api\",\n  starter: \"minimal\",\n  packageManager: \"pnpm\",\n  install: false,\n  git: false,\n  yes: true,\n});",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`CliOptions`](#clioptions) · [`ProjectPlan`](#projectplan) · [`parseCliArguments`](#parsecliarguments) · [`validateProjectName`](#validateprojectname)"
    },
    {
      "title": "`composePackageJson`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { composePackageJson } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Constructs the generated project's package.json manifest object tailored to starter, database ORM, SQL dialect, and package scope.",
        "**Behavior & Lifecycle:** Includes core RovixJS packages (core, http, node, router, security, validation, observability, logger-pino) and devDeps (cli, @types/node, tsx, typescript, vitest); adds prisma/drizzle drivers and db:generate/db:migrate/db:studio scripts when applicable; for mongoose adds db-mongoose + mongoose with no db:* scripts (no db:seed script is emitted).",
        "**Returns:** Plain JSON-serializable package.json object with type: \"module\", version: \"0.0.0\", dependencies, devDependencies, and scripts.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-42",
        "language": "typescript",
        "filename": "api-cli-42.ts",
        "content": "export declare function composePackageJson(plan: ProjectPlan): Record<string, unknown>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`",
            "ProjectPlan driving dependencies, devDependencies, and scripts."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-43",
        "language": "typescript",
        "filename": "api-cli-43.ts",
        "content": "import { compileProjectPlan, composePackageJson } from \"create-rovixjs\";\n\nconst plan = compileProjectPlan({ projectName: \"api\", starter: \"minimal\", packageManager: \"pnpm\", install: false, git: false });\nconst pkg = composePackageJson(plan);",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`getPackageScope`](#getpackagescope) · [`composeTemplateFiles`](#composetemplatefiles) · [`ProjectPlan`](#projectplan)"
    },
    {
      "title": "`composeTemplateFiles`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { composeTemplateFiles } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Assembles the complete array of TemplateFile objects for a ProjectPlan including base files, starter files, and package.json.",
        "**Behavior & Lifecycle:** Combines generateBaseFiles() (tsconfig with strict: true and module: NodeNext, vitest config, gitignore, prettierrc, server.ts, config.ts), starter files, and serialized package.json. Database starters (prisma, drizzle, mongoose) wire routes via routes: (routes) => { ... } so built-in bodyParser and observability middlewares execute, and declare explicit UserService fields compatible with erasableSyntaxOnly.",
        "**Returns:** Array of TemplateFile entries ready to preview or write to staging.",
        "**Errors & Edge Cases:** Throws no runtime errors; if starter === \"database\" with database === \"none\", only base files and package.json are returned."
      ],
      "code": {
        "id": "api-cli-code-44",
        "language": "typescript",
        "filename": "api-cli-44.ts",
        "content": "export declare function composeTemplateFiles(plan: ProjectPlan): TemplateFile[];",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`",
            "ProjectPlan selecting minimal vs prisma/drizzle/mongoose template composition."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-45",
        "language": "typescript",
        "filename": "api-cli-45.ts",
        "content": "import { compileProjectPlan, composeTemplateFiles } from \"create-rovixjs\";\n\nconst plan = compileProjectPlan({ projectName: \"api\", starter: \"minimal\", packageManager: \"pnpm\", install: false, git: false });\nconst files = composeTemplateFiles(plan);",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`TemplateFile`](#templatefile) · [`composePackageJson`](#composepackagejson) · [`renderTemplatesToDirectory`](#rendertemplatestodirectory) · [`generateProject`](#generateproject)"
    },
    {
      "title": "`createStagingSession`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createStagingSession } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Creates a sibling temporary staging directory on the same filesystem volume for atomic project publishing and signal cleanup.",
        "**Behavior & Lifecycle:** Creates parent directory if needed, creates .rovixjs-staging-<8chars> with mode 0o700, registers process SIGINT/SIGTERM cleanup handlers (exit 130), and implements publish() by verifying/removing an empty destination directory and atomically renaming staging to destination.",
        "**Returns:** Promise resolving to a StagingSession exposing stagingDirectory, destinationDirectory, publish(), and cleanup().",
        "**Errors & Edge Cases:** publish() throws Error if already cleaned up, if destination became non-empty, or if rename fails (calling cleanup() before rethrowing)."
      ],
      "code": {
        "id": "api-cli-code-46",
        "language": "typescript",
        "filename": "api-cli-46.ts",
        "content": "export declare function createStagingSession(destinationDirectory: string): Promise<StagingSession>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`destinationDirectory`",
            "Required",
            "`string`",
            "Final target directory where the staged project will be published."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`StagingSession`](#stagingsession) · [`verifyStagingIntegrity`](#verifystagingintegrity) · [`generateProject`](#generateproject)"
    },
    {
      "title": "`DatabaseType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseType } from \"create-rovixjs\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of supported database integration options: \"prisma\", \"drizzle\", \"mongoose\", or \"none\".",
        "**Behavior & Lifecycle:** Defaults to \"none\" for minimal starter and \"prisma\" when starter is \"database\" without --database.",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-47",
        "language": "typescript",
        "filename": "api-cli-47.ts",
        "content": "export type DatabaseType = \"prisma\" | \"drizzle\" | \"mongoose\" | \"none\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`StarterType`](#startertype) · [`SqlDialect`](#sqldialect) · [`ProjectPlan`](#projectplan)"
    },
    {
      "title": "`detectPackageManager`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { detectPackageManager } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Detects the active or installed package manager (pnpm, yarn, or npm).",
        "**Behavior & Lifecycle:** Checks process.env.npm_config_user_agent prefix (pnpm/, yarn/, npm/), then probes `pnpm --version` and `yarn --version` via spawnSync, defaulting to \"npm\".",
        "**Returns:** Detected PackageManager (\"pnpm\", \"yarn\", or \"npm\").",
        "**Errors & Edge Cases:** Catches spawn errors and falls back to \"npm\"."
      ],
      "code": {
        "id": "api-cli-code-48",
        "language": "typescript",
        "filename": "api-cli-48.ts",
        "content": "export declare function detectPackageManager(): PackageManager;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`PackageManager`](#packagemanager) · [`runPackageManagerInstall`](#runpackagemanagerinstall) · [`compileProjectPlan`](#compileprojectplan)"
    },
    {
      "title": "`DirectoryEvaluation`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DirectoryEvaluation } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Evaluation result describing whether a target directory exists, is empty, and is allowed for scaffolding.",
        "**Behavior & Lifecycle:** Returned by evaluateDestinationDirectory().",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-49",
        "language": "typescript",
        "filename": "api-cli-49.ts",
        "content": "export interface DirectoryEvaluation {\n    readonly allowed: boolean;\n    readonly exists: boolean;\n    readonly isEmpty: boolean;\n    readonly reason?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`allowed`",
            "Required",
            "`boolean`",
            "True when destination does not exist yet or is completely empty."
          ],
          [
            "`exists`",
            "Required",
            "`boolean`",
            "Whether target directory already exists on disk."
          ],
          [
            "`isEmpty`",
            "Required",
            "`boolean`",
            "Whether an existing target directory contains zero entries."
          ],
          [
            "`reason`",
            "Optional",
            "`string | undefined`",
            "Diagnostic explanation when allowed is false."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`evaluateDestinationDirectory`](#evaluatedestinationdirectory)"
    },
    {
      "title": "`evaluateDestinationDirectory`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { evaluateDestinationDirectory } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Enforces destination directory policy allowing only non-existent or completely empty directories.",
        "**Behavior & Lifecycle:** First runs validateSymlinkBoundary(targetPath), then checks stat() and readdir(); rejects existing files and non-empty directories to prevent overwriting user files.",
        "**Returns:** Promise resolving to DirectoryEvaluation ({ allowed, exists, isEmpty, reason? }).",
        "**Errors & Edge Cases:** Propagates symlink security errors or non-ENOENT stat/readdir errors; ENOENT resolves with { allowed: true, exists: false, isEmpty: true }."
      ],
      "code": {
        "id": "api-cli-code-50",
        "language": "typescript",
        "filename": "api-cli-50.ts",
        "content": "export declare function evaluateDestinationDirectory(targetPath: string): Promise<DirectoryEvaluation>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`targetPath`",
            "Required",
            "`string`",
            "Candidate project output directory."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DirectoryEvaluation`](#directoryevaluation) · [`validateSymlinkBoundary`](#validatesymlinkboundary) · [`generateProject`](#generateproject)"
    },
    {
      "title": "`generateProject`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateProject } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Executes the full scaffolding pipeline: destination validation, dry-run or atomic staging/publish, dependency install, and git init.",
        "**Behavior & Lifecycle:** Calls evaluateDestinationDirectory(); on dryRun returns composeTemplateFiles(plan) paths without touching disk; otherwise creates a sibling staging directory, renders templates, verifies package.json/tsconfig.json/src/server.ts/src/app.ts integrity, atomically publishes via rename, and runs package install and git init (logging warnings rather than failing if install/git fails).",
        "**Returns:** Promise resolving to ProjectScaffoldResult describing created files and install/git outcomes.",
        "**Errors & Edge Cases:** Throws Error if destination is disallowed, template rendering or integrity check fails, or atomic publish fails (cleaning up staging in catch)."
      ],
      "code": {
        "id": "api-cli-code-51",
        "language": "typescript",
        "filename": "api-cli-51.ts",
        "content": "export declare function generateProject(plan: ProjectPlan): Promise<ProjectScaffoldResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`",
            "Validated ProjectPlan produced by compileProjectPlan(), runInteractiveWizard(), or --plan."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProjectPlan`](#projectplan) · [`ProjectScaffoldResult`](#projectscaffoldresult) · [`evaluateDestinationDirectory`](#evaluatedestinationdirectory) · [`createStagingSession`](#createstagingsession) · [`verifyStagingIntegrity`](#verifystagingintegrity)"
    },
    {
      "title": "`getPackageScope`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getPackageScope } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Resolves the npm package scope (\"@rovixjs\" or \"@rovixjs-internal\") used inside generated imports and package.json.",
        "**Behavior & Lifecycle:** Invoked by composePackageJson() and starter template generators (minimal, prisma, drizzle, mongoose).",
        "**Returns:** plan.packageScope if defined; otherwise \"@rovixjs\" when process.env.ROVIXJS_PUBLIC_PACKAGES === \"true\", else \"@rovixjs-internal\".",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-52",
        "language": "typescript",
        "filename": "api-cli-52.ts",
        "content": "export declare function getPackageScope(plan: ProjectPlan): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`",
            "ProjectPlan optionally carrying packageScope."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`composePackageJson`](#composepackagejson) · [`ProjectPlan`](#projectplan) · [`compileProjectPlan`](#compileprojectplan)"
    },
    {
      "title": "`GitResult`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { GitResult } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Outcome object returned by initializeGitRepository() indicating success and optional error details.",
        "**Behavior & Lifecycle:** Used by generateProject() to set ProjectScaffoldResult.gitInitialized.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-53",
        "language": "typescript",
        "filename": "api-cli-53.ts",
        "content": "export interface GitResult {\n    readonly error?: string | undefined;\n    readonly success: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`error`",
            "Optional",
            "`string | undefined`",
            "Captured git command failure reason if initialization did not succeed."
          ],
          [
            "`success`",
            "Required",
            "`boolean`",
            "True if git repository initialization succeeded."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`initializeGitRepository`](#initializegitrepository) · [`ProjectScaffoldResult`](#projectscaffoldresult)"
    },
    {
      "title": "`initializeGitRepository`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { initializeGitRepository } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Initializes a Git repository in the scaffolded project and creates an initial commit.",
        "**Behavior & Lifecycle:** Sequentially runs `git init`, `git add -A`, and `git commit -m \"chore: initial commit from RovixJS starter\"` with windowsHide: true.",
        "**Returns:** Promise resolving to GitResult ({ success: boolean, error?: string }).",
        "**Errors & Edge Cases:** Catches git invocation failures (e.g. missing git binary or missing git user.name/email config) and returns { success: false, error }."
      ],
      "code": {
        "id": "api-cli-code-54",
        "language": "typescript",
        "filename": "api-cli-54.ts",
        "content": "export declare function initializeGitRepository(targetDirectory: string): Promise<GitResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`targetDirectory`",
            "Required",
            "`string`",
            "Directory of the newly generated project."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`GitResult`](#gitresult) · [`generateProject`](#generateproject)"
    },
    {
      "title": "`InstallResult`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { InstallResult } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Outcome object returned by runPackageManagerInstall() indicating install success and optional failure message.",
        "**Behavior & Lifecycle:** Inspected by generateProject() to populate installSucceeded and warn on install failure without rolling back files.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-55",
        "language": "typescript",
        "filename": "api-cli-55.ts",
        "content": "export interface InstallResult {\n    readonly error?: string | undefined;\n    readonly success: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`error`",
            "Optional",
            "`string | undefined`",
            "Error message captured if package manager installation failed or was unavailable."
          ],
          [
            "`success`",
            "Required",
            "`boolean`",
            "True when dependency installation exited cleanly with status 0."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`runPackageManagerInstall`](#runpackagemanagerinstall) · [`ProjectScaffoldResult`](#projectscaffoldresult)"
    },
    {
      "title": "`PackageManager`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PackageManager } from \"create-rovixjs\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of supported Node.js package managers: \"npm\", \"pnpm\", or \"yarn\".",
        "**Behavior & Lifecycle:** Controls install execution, README command hints, and next-steps output.",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-56",
        "language": "typescript",
        "filename": "api-cli-56.ts",
        "content": "export type PackageManager = \"npm\" | \"pnpm\" | \"yarn\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`detectPackageManager`](#detectpackagemanager) · [`runPackageManagerInstall`](#runpackagemanagerinstall) · [`ProjectPlan`](#projectplan)"
    },
    {
      "title": "`parseCliArguments`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { parseCliArguments } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Parses create-rovixjs CLI flags, positional project name, or a --plan JSON file into CliOptions.",
        "**Behavior & Lifecycle:** Uses node:util parseArgs(); handles --help/-h and --version/-v early; when --plan <file> is non-empty, reads and parses JSON ProjectPlan, sets yes: true, and allows --dry-run override; accepts --package-scope only when equal to \"@rovixjs\" or \"@rovixjs-internal\"; maps --no-install/--skip-install and --no-git/--skip-git.",
        "**Returns:** Promise resolving to CliOptions.",
        "**Errors & Edge Cases:** parseArgs throws TypeError (ERR_PARSE_ARGS_*) on unknown flags or missing option values; readFile/JSON.parse throw on missing or malformed --plan files."
      ],
      "code": {
        "id": "api-cli-code-57",
        "language": "typescript",
        "filename": "api-cli-57.ts",
        "content": "export declare function parseCliArguments(argv: readonly string[]): Promise<CliOptions>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`argv`",
            "Required",
            "`readonly string[]`",
            "Argument array excluding executable and script path."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-cli-code-58",
        "language": "typescript",
        "filename": "api-cli-58.ts",
        "content": "import { parseCliArguments } from \"create-rovixjs\";\n\nconst opts = await parseCliArguments([\"my-api\", \"--starter\", \"minimal\", \"--skip-install\", \"--yes\"]);",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`CliOptions`](#clioptions) · [`compileProjectPlan`](#compileprojectplan) · [`runCli`](#runcli-create-rovixjs) · [`printHelp`](#printhelp)"
    },
    {
      "title": "`printHelp`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printHelp } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints create-rovixjs CLI usage, options, and invocation examples to stdout.",
        "**Behavior & Lifecycle:** Documents -s/--starter, -d/--database, --dialect, -p/--package-manager, --install/--skip-install, --git/--skip-git, --plan, -y/--yes, --dry-run, -h/--help, and -v/--version (note --package-scope is omitted from help text).",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-59",
        "language": "typescript",
        "filename": "api-cli-59.ts",
        "content": "export declare function printHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`parseCliArguments`](#parsecliarguments) · [`runCli`](#runcli-create-rovixjs)"
    },
    {
      "title": "`printPlanSummary`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printPlanSummary } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints a human-readable summary of the resolved ProjectPlan before project generation starts.",
        "**Behavior & Lifecycle:** Displays projectName, starter, database/dialect (when starter === \"database\"), packageManager, installDependencies, and initializeGit.",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-60",
        "language": "typescript",
        "filename": "api-cli-60.ts",
        "content": "export declare function printPlanSummary(plan: ProjectPlan): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`",
            "Resolved ProjectPlan to display."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProjectPlan`](#projectplan) · [`printSuccessSummary`](#printsuccesssummary) · [`runCli`](#runcli-create-rovixjs)"
    },
    {
      "title": "`printSuccessSummary`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printSuccessSummary } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints the completion summary, install warning (if any), and tailored next-step CLI commands after scaffolding.",
        "**Behavior & Lifecycle:** Displays targetDirectory, file count, manual install hint if install failed/skipped, db:generate + db:migrate commands for prisma/drizzle (none for mongoose), and `<pm> run dev`.",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-61",
        "language": "typescript",
        "filename": "api-cli-61.ts",
        "content": "export declare function printSuccessSummary(result: ProjectScaffoldResult): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`result`",
            "Required",
            "`ProjectScaffoldResult`",
            "ProjectScaffoldResult returned by generateProject()."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProjectScaffoldResult`](#projectscaffoldresult) · [`generateProject`](#generateproject) · [`printPlanSummary`](#printplansummary)"
    },
    {
      "title": "`printWelcomeBanner`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { printWelcomeBanner } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prints the styled RovixJS initializer welcome banner to stdout.",
        "**Behavior & Lifecycle:** Called by runCli() after argument parsing when not printing --version.",
        "**Returns:** void.",
        "**Errors & Edge Cases:** Throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-62",
        "language": "typescript",
        "filename": "api-cli-62.ts",
        "content": "export declare function printWelcomeBanner(): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`runCli`](#runcli-create-rovixjs) · [`printPlanSummary`](#printplansummary) · [`printSuccessSummary`](#printsuccesssummary)"
    },
    {
      "title": "`ProjectPlan`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProjectPlan } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Complete resolved scaffolding specification consumed by template composition and generateProject().",
        "**Behavior & Lifecycle:** Produced by compileProjectPlan(), runInteractiveWizard(), or parsed directly from a --plan JSON file.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-63",
        "language": "typescript",
        "filename": "api-cli-63.ts",
        "content": "export interface ProjectPlan {\n    readonly projectName: string;\n    readonly targetDirectory: string;\n    readonly starter: StarterType;\n    readonly database: DatabaseType;\n    readonly dialect?: SqlDialect | undefined;\n    readonly packageManager: PackageManager;\n    readonly installDependencies: boolean;\n    readonly initializeGit: boolean;\n    readonly dryRun?: boolean | undefined;\n    readonly packageScope?: \"@rovixjs\" | \"@rovixjs-internal\" | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`projectName`",
            "Required",
            "`string`",
            "Validated npm package name for the scaffolded project."
          ],
          [
            "`targetDirectory`",
            "Required",
            "`string`",
            "Resolved destination directory path."
          ],
          [
            "`starter`",
            "Required",
            "`StarterType`",
            "Selected starter archetype (\"minimal\" | \"database\")."
          ],
          [
            "`database`",
            "Required",
            "`DatabaseType`",
            "Selected database option (\"none\" | \"prisma\" | \"drizzle\" | \"mongoose\")."
          ],
          [
            "`dialect`",
            "Optional",
            "`SqlDialect | undefined`",
            "Optional SQL dialect applied to Prisma/Drizzle starters."
          ],
          [
            "`packageManager`",
            "Required",
            "`PackageManager`",
            "Chosen package manager used for install and README scripts."
          ],
          [
            "`installDependencies`",
            "Required",
            "`boolean`",
            "Whether dependency installation executes after publishing templates."
          ],
          [
            "`initializeGit`",
            "Required",
            "`boolean`",
            "Whether an initial Git repository is initialized."
          ],
          [
            "`dryRun`",
            "Optional",
            "`boolean | undefined`",
            "Optional dry-run simulation toggle."
          ],
          [
            "`packageScope`",
            "Optional",
            "`\"@rovixjs\" | \"@rovixjs-internal\" | undefined`",
            "Target import scope written across starter dependencies and source files."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`CliOptions`](#clioptions) · [`compileProjectPlan`](#compileprojectplan) · [`generateProject`](#generateproject) · [`ProjectScaffoldResult`](#projectscaffoldresult)"
    },
    {
      "title": "`ProjectScaffoldResult`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProjectScaffoldResult } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structured summary returned by generateProject() reporting created files and install/git outcomes.",
        "**Behavior & Lifecycle:** Passed to printSuccessSummary() to print next steps and warn if dependency installation failed.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-64",
        "language": "typescript",
        "filename": "api-cli-64.ts",
        "content": "export interface ProjectScaffoldResult {\n    readonly projectName: string;\n    readonly targetDirectory: string;\n    readonly filesCreated: readonly string[];\n    readonly starter: StarterType;\n    readonly database: DatabaseType;\n    readonly dialect?: SqlDialect | undefined;\n    readonly packageManager: PackageManager;\n    readonly installExecuted: boolean;\n    readonly installSucceeded: boolean;\n    readonly gitInitialized: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`projectName`",
            "Required",
            "`string`",
            "Created project package name."
          ],
          [
            "`targetDirectory`",
            "Required",
            "`string`",
            "Final destination directory path."
          ],
          [
            "`filesCreated`",
            "Required",
            "`readonly string[]`",
            "Relative paths of all rendered project files."
          ],
          [
            "`starter`",
            "Required",
            "`StarterType`",
            "Starter archetype applied."
          ],
          [
            "`database`",
            "Required",
            "`DatabaseType`",
            "Database adapter applied."
          ],
          [
            "`dialect`",
            "Optional",
            "`SqlDialect | undefined`",
            "SQL dialect applied when relevant."
          ],
          [
            "`packageManager`",
            "Required",
            "`PackageManager`",
            "Package manager used during scaffolding."
          ],
          [
            "`installExecuted`",
            "Required",
            "`boolean`",
            "True if dependency installation was attempted."
          ],
          [
            "`installSucceeded`",
            "Required",
            "`boolean`",
            "True if dependency installation completed cleanly."
          ],
          [
            "`gitInitialized`",
            "Required",
            "`boolean`",
            "True if Git initialization succeeded."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`generateProject`](#generateproject) · [`printSuccessSummary`](#printsuccesssummary) · [`ProjectPlan`](#projectplan)"
    },
    {
      "title": "`renderTemplatesToDirectory`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { renderTemplatesToDirectory } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Composes all template files for a ProjectPlan and writes them into the target staging or destination directory.",
        "**Behavior & Lifecycle:** Calls composeTemplateFiles(plan), creates parent directories recursively, and writes each file as UTF-8.",
        "**Returns:** Promise resolving to a frozen array of relative created file paths.",
        "**Errors & Edge Cases:** Propagates filesystem mkdir/writeFile errors."
      ],
      "code": {
        "id": "api-cli-code-65",
        "language": "typescript",
        "filename": "api-cli-65.ts",
        "content": "export declare function renderTemplatesToDirectory(plan: ProjectPlan, destinationDirectory: string): Promise<readonly string[]>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`",
            "ProjectPlan specifying the templates and manifest to generate."
          ],
          [
            "`destinationDirectory`",
            "Required",
            "`string`",
            "Root directory (typically stagingDirectory) where template files are written."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`composeTemplateFiles`](#composetemplatefiles) · [`generateProject`](#generateproject) · [`verifyStagingIntegrity`](#verifystagingintegrity)"
    },
    {
      "title": "`resolveProjectPath`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { resolveProjectPath } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Normalizes and resolves a target project path against an explicit or current working directory.",
        "**Behavior & Lifecycle:** Trims, normalizes via path.normalize(), and resolves relative paths against cwd.",
        "**Returns:** Normalized absolute destination path string.",
        "**Errors & Edge Cases:** Throws Error if targetPath is non-string, empty/whitespace, or contains null bytes."
      ],
      "code": {
        "id": "api-cli-code-66",
        "language": "typescript",
        "filename": "api-cli-66.ts",
        "content": "export declare function resolveProjectPath(targetPath: string, cwd?: string): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`targetPath`",
            "Required",
            "`string`",
            "Relative or absolute destination directory path."
          ],
          [
            "`cwd`",
            "Optional",
            "`string`",
            "Base directory used when targetPath is relative; defaults to process.cwd()."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`validateProjectName`](#validateprojectname) · [`validateSymlinkBoundary`](#validatesymlinkboundary) · [`compileProjectPlan`](#compileprojectplan)"
    },
    {
      "title": "`runCli` (`create-rovixjs`)",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { runCli } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Main entrypoint for the create-rovixjs CLI that parses flags or --plan files, optionally runs the interactive wizard, and scaffolds the project.",
        "**Behavior & Lifecycle:** Exits early on --help or --version; invokes runInteractiveWizard() only when yes !== true, planPath === undefined, and process.stdin.isTTY; otherwise calls compileProjectPlan(options); then runs generateProject(plan) and prints summary.",
        "**Returns:** Promise<void> resolving after help/version printing or project generation and summary output.",
        "**Errors & Edge Cases:** Propagates errors from parseCliArguments(), compileProjectPlan(), runInteractiveWizard(), or generateProject() (the bin wrapper logs and exits 1)."
      ],
      "code": {
        "id": "api-cli-code-67",
        "language": "typescript",
        "filename": "api-cli-67.ts",
        "content": "export declare function runCli(argv?: readonly string[]): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`argv`",
            "Optional",
            "`readonly string[]`",
            "Optional argument vector excluding node and script path; defaults to process.argv.slice(2)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`parseCliArguments`](#parsecliarguments) · [`compileProjectPlan`](#compileprojectplan) · [`runInteractiveWizard`](#runinteractivewizard) · [`generateProject`](#generateproject)"
    },
    {
      "title": "`runInteractiveWizard`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { runInteractiveWizard } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Prompts the user interactively via readline for project name, starter, database/dialect, package manager, install, and git preferences.",
        "**Behavior & Lifecycle:** Uses node:readline/promises over process.stdin/stdout, validates projectName in a loop, offers minimal/database starters, prisma/drizzle/mongoose, postgresql/mysql/sqlite, package manager selection, and Y/n install/git prompts; always closes rl in finally. Note: does not forward options.packageScope into the returned ProjectPlan.",
        "**Returns:** Promise resolving to a ProjectPlan constructed from user answers and defaults.",
        "**Errors & Edge Cases:** Propagates readline errors (e.g. aborted input stream) or resolveProjectPath() errors after closing rl."
      ],
      "code": {
        "id": "api-cli-code-68",
        "language": "typescript",
        "filename": "api-cli-68.ts",
        "content": "export declare function runInteractiveWizard(options: CliOptions): Promise<ProjectPlan>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CliOptions`",
            "Initial CliOptions whose specified fields pre-fill or skip matching prompts."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProjectPlan`](#projectplan) · [`CliOptions`](#clioptions) · [`compileProjectPlan`](#compileprojectplan) · [`runCli`](#runcli-create-rovixjs)"
    },
    {
      "title": "`runPackageManagerInstall`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { runPackageManagerInstall } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Executes `<packageManager> install` inside a scaffolded project directory without throwing on non-zero exits.",
        "**Behavior & Lifecycle:** Uses execFileAsync(packageManager, [\"install\"]) with shell: process.platform === \"win32\" and windowsHide: true.",
        "**Returns:** Promise resolving to InstallResult ({ success: boolean, error?: string }).",
        "**Errors & Edge Cases:** Catches execution failures and returns { success: false, error } instead of throwing."
      ],
      "code": {
        "id": "api-cli-code-69",
        "language": "typescript",
        "filename": "api-cli-69.ts",
        "content": "export declare function runPackageManagerInstall(packageManager: PackageManager, targetDirectory: string): Promise<InstallResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`packageManager`",
            "Required",
            "`PackageManager`",
            "PackageManager binary to invoke (\"npm\", \"pnpm\", or \"yarn\")."
          ],
          [
            "`targetDirectory`",
            "Required",
            "`string`",
            "Working directory of the generated project."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`InstallResult`](#installresult) · [`detectPackageManager`](#detectpackagemanager) · [`generateProject`](#generateproject)"
    },
    {
      "title": "`SqlDialect`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { SqlDialect } from \"create-rovixjs\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of SQL dialects supported by Prisma and Drizzle database templates: \"postgresql\", \"mysql\", or \"sqlite\".",
        "**Behavior & Lifecycle:** Used when database is \"prisma\" or \"drizzle\" (ignored/undefined for \"mongoose\" and \"none\").",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-70",
        "language": "typescript",
        "filename": "api-cli-70.ts",
        "content": "export type SqlDialect = \"postgresql\" | \"mysql\" | \"sqlite\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseType`](#databasetype) · [`ProjectPlan`](#projectplan) · [`composePackageJson`](#composepackagejson)"
    },
    {
      "title": "`StagingSession`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { StagingSession } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Handle representing an active sibling staging directory with atomic publish() and idempotent cleanup() methods.",
        "**Behavior & Lifecycle:** Returned by createStagingSession() and managed by generateProject().",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-71",
        "language": "typescript",
        "filename": "api-cli-71.ts",
        "content": "export interface StagingSession {\n    readonly stagingDirectory: string;\n    readonly destinationDirectory: string;\n    readonly cleanup: () => Promise<void>;\n    readonly publish: () => Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`stagingDirectory`",
            "Required",
            "`string`",
            "Temporary sibling directory where template files are staged atomically."
          ],
          [
            "`destinationDirectory`",
            "Required",
            "`string`",
            "Intended final project destination directory."
          ],
          [
            "`cleanup`",
            "Required",
            "`() => Promise<void>`",
            "Removes temporary staging directory on error or cancellation."
          ],
          [
            "`publish`",
            "Required",
            "`() => Promise<void>`",
            "Atomically moves verified staged files into destinationDirectory."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createStagingSession`](#createstagingsession) · [`verifyStagingIntegrity`](#verifystagingintegrity)"
    },
    {
      "title": "`StarterType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { StarterType } from \"create-rovixjs\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union selecting the project starter archetype: \"minimal\" or \"database\".",
        "**Behavior & Lifecycle:** Determines which starter template files and dependencies composeTemplateFiles() and composePackageJson() emit.",
        "**Errors & Edge Cases:** Type-only union; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-72",
        "language": "typescript",
        "filename": "api-cli-72.ts",
        "content": "export type StarterType = \"minimal\" | \"database\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ProjectPlan`](#projectplan) · [`DatabaseType`](#databasetype) · [`composeTemplateFiles`](#composetemplatefiles)"
    },
    {
      "title": "`TemplateFile`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { TemplateFile } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Interface representing a single scaffolded file with its relative output path and full text content.",
        "**Behavior & Lifecycle:** Produced by TemplateGenerator implementations and composeTemplateFiles().",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-73",
        "language": "typescript",
        "filename": "api-cli-73.ts",
        "content": "export interface TemplateFile {\n    readonly path: string;\n    readonly content: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`path`",
            "Required",
            "`string`",
            "Relative POSIX file path inside the generated project."
          ],
          [
            "`content`",
            "Required",
            "`string`",
            "Rendered file contents written cleanly with LF endings."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`TemplateGenerator`](#templategenerator) · [`composeTemplateFiles`](#composetemplatefiles)"
    },
    {
      "title": "`TemplateGenerator`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { TemplateGenerator } from \"create-rovixjs\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Function type signature for starter template generators transforming a ProjectPlan into TemplateFile entries.",
        "**Behavior & Lifecycle:** Takes a ProjectPlan and returns TemplateFile[].",
        "**Errors & Edge Cases:** Type-only alias; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-74",
        "language": "typescript",
        "filename": "api-cli-74.ts",
        "content": "export type TemplateGenerator = (plan: ProjectPlan) => TemplateFile[];",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`TemplateFile`](#templatefile) · [`ProjectPlan`](#projectplan) · [`composeTemplateFiles`](#composetemplatefiles)"
    },
    {
      "title": "`validateProjectName`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { validateProjectName } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates a candidate project name against npm naming, path-safety, length, and Windows reserved-name constraints.",
        "**Behavior & Lifecycle:** Trims name and rejects empty strings, >214 chars, null bytes, /, \\, .., Windows reserved names (CON/PRN/AUX/NUL/COM1-9/LPT1-9), leading . or _, uppercase letters, and non-npm package characters.",
        "**Returns:** ValidationResult ({ valid: true } or { valid: false, error: string }).",
        "**Errors & Edge Cases:** Never throws; returns { valid: false, error } on invalid names."
      ],
      "code": {
        "id": "api-cli-code-75",
        "language": "typescript",
        "filename": "api-cli-75.ts",
        "content": "export declare function validateProjectName(name: string): ValidationResult;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`",
            "Candidate project directory and package name."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ValidationResult`](#validationresult) · [`compileProjectPlan`](#compileprojectplan) · [`runInteractiveWizard`](#runinteractivewizard)"
    },
    {
      "title": "`validateSymlinkBoundary`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { validateSymlinkBoundary } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Verifies that an existing target path is not an external symbolic link pointing outside its resolved path.",
        "**Behavior & Lifecycle:** Runs lstat(targetPath); if symbolic link and realpath(targetPath) !== resolve(targetPath), rejects scaffolding.",
        "**Returns:** Promise<void> resolving when the path does not exist or is not an external symlink.",
        "**Errors & Edge Cases:** Throws Error if targetPath is an external symlink; ignores ENOENT and rethrows other filesystem errors."
      ],
      "code": {
        "id": "api-cli-code-76",
        "language": "typescript",
        "filename": "api-cli-76.ts",
        "content": "export declare function validateSymlinkBoundary(targetPath: string): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`targetPath`",
            "Required",
            "`string`",
            "Destination directory path to check before scaffolding."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`evaluateDestinationDirectory`](#evaluatedestinationdirectory) · [`resolveProjectPath`](#resolveprojectpath)"
    },
    {
      "title": "`ValidationResult`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValidationResult } from \"create-rovixjs\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Result object returned by validateProjectName() indicating validity and an optional diagnostic error message.",
        "**Behavior & Lifecycle:** Used by compileProjectPlan() and runInteractiveWizard() to enforce safe npm package names.",
        "**Errors & Edge Cases:** Type-only interface; throws no runtime errors."
      ],
      "code": {
        "id": "api-cli-code-77",
        "language": "typescript",
        "filename": "api-cli-77.ts",
        "content": "export interface ValidationResult {\n    readonly valid: boolean;\n    readonly error?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`valid`",
            "Required",
            "`boolean`",
            "True when the candidate project name passes npm/path safety checks."
          ],
          [
            "`error`",
            "Optional",
            "`string | undefined`",
            "Validation failure explanation when valid is false."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`validateProjectName`](#validateprojectname)"
    },
    {
      "title": "`verifyStagingIntegrity`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { verifyStagingIntegrity } from \"create-rovixjs\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Validates required files, package.json metadata, and tsconfig.json syntax inside a staging directory before publishing.",
        "**Behavior & Lifecycle:** Verifies access() for each requiredRelativePath, parses package.json ensuring non-empty \"name\" and \"type\": \"module\", and parses tsconfig.json as valid JSON.",
        "**Returns:** Promise<void> when all integrity checks pass.",
        "**Errors & Edge Cases:** Throws Error with descriptive failure messages if any required file is missing, JSON is invalid, or package.json lacks \"name\" or \"type\": \"module\"."
      ],
      "code": {
        "id": "api-cli-code-78",
        "language": "typescript",
        "filename": "api-cli-78.ts",
        "content": "export declare function verifyStagingIntegrity(stagingDirectory: string, requiredRelativePaths: readonly string[]): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`stagingDirectory`",
            "Required",
            "`string`",
            "Path to the temporary staging directory."
          ],
          [
            "`requiredRelativePaths`",
            "Required",
            "`readonly string[]`",
            "List of relative file paths that must exist in stagingDirectory."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createStagingSession`](#createstagingsession) · [`generateProject`](#generateproject)"
    }
  ]
};

export default doc;
