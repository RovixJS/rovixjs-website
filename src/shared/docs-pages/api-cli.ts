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
      "id": "runcli",
      "text": "`runCli`",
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
      "id": "runcli-2",
      "text": "`runCli`",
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
          "AST Exports",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/cli`",
            "32",
            "Implemented",
            "Programmatic CLI runner, generator templates, and project doctor checkers."
          ],
          [
            "`create-rovixjs`",
            "37",
            "Implemented",
            "Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/cli`",
      "text": "Programmatic CLI runner, generator templates, and project doctor checkers. Total AST-verified exports: **32**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`CliCommand`",
            "`type`",
            "Exported type from `@rovixjs-internal/cli`."
          ],
          [
            "`DoctorCategory`",
            "`type`",
            "Exported type from `@rovixjs-internal/cli`."
          ],
          [
            "`DoctorDiagnostic`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/cli`."
          ],
          [
            "`DoctorDiagnosticStatus`",
            "`type`",
            "Exported type from `@rovixjs-internal/cli`."
          ],
          [
            "`DoctorReport`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/cli`."
          ],
          [
            "`findProjectRoot`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`generateController`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`GeneratedFile`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/cli`."
          ],
          [
            "`generateFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`generateGuard`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`generateMiddleware`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`GenerateOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/cli`."
          ],
          [
            "`generateRepository`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`GenerateResult`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/cli`."
          ],
          [
            "`generateRoute`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`generateService`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`generateValidator`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`generatorMap`",
            "`const`",
            "Exported const from `@rovixjs-internal/cli`."
          ],
          [
            "`GeneratorType`",
            "`type`",
            "Exported type from `@rovixjs-internal/cli`."
          ],
          [
            "`getCliVersion`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`handleDoctorCommand`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`handleGenerateCommand`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`printCliVersion`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`printDoctorHelp`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`printGenerateHelp`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`printMainHelp`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`ProgrammingStyle`",
            "`type`",
            "Exported type from `@rovixjs-internal/cli`."
          ],
          [
            "`ProjectContext`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/cli`."
          ],
          [
            "`resolveProjectContext`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`runCli`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`runDoctor`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ],
          [
            "`runGenerator`",
            "`function`",
            "Exported function from `@rovixjs-internal/cli`."
          ]
        ]
      }
    },
    {
      "title": "`CliCommand`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-1",
        "language": "typescript",
        "filename": "api-cli-1.ts",
        "content": "export type CliCommand = \"generate\" | \"doctor\" | \"help\" | \"version\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DoctorCategory`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-2",
        "language": "typescript",
        "filename": "api-cli-2.ts",
        "content": "export type DoctorCategory = \"project\" | \"dependencies\" | \"configuration\" | \"structure\" | \"runtime\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DoctorDiagnostic`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-3",
        "language": "typescript",
        "filename": "api-cli-3.ts",
        "content": "export interface DoctorDiagnostic {\n    readonly category: DoctorCategory;\n    readonly file?: string | undefined;\n    readonly message: string;\n    readonly remediation?: string | undefined;\n    readonly status: DoctorDiagnosticStatus;\n    readonly title: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`category`",
            "Required",
            "`DoctorCategory`"
          ],
          [
            "`file`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`message`",
            "Required",
            "`string`"
          ],
          [
            "`remediation`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`status`",
            "Required",
            "`DoctorDiagnosticStatus`"
          ],
          [
            "`title`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`DoctorDiagnosticStatus`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-4",
        "language": "typescript",
        "filename": "api-cli-4.ts",
        "content": "export type DoctorDiagnosticStatus = \"pass\" | \"warn\" | \"error\" | \"info\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DoctorReport`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-5",
        "language": "typescript",
        "filename": "api-cli-5.ts",
        "content": "export interface DoctorReport {\n    readonly diagnostics: readonly DoctorDiagnostic[];\n    readonly errorCount: number;\n    readonly infoCount: number;\n    readonly isHealthy: boolean;\n    readonly passCount: number;\n    readonly projectRoot: string;\n    readonly warnCount: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`diagnostics`",
            "Required",
            "`readonly DoctorDiagnostic[]`"
          ],
          [
            "`errorCount`",
            "Required",
            "`number`"
          ],
          [
            "`infoCount`",
            "Required",
            "`number`"
          ],
          [
            "`isHealthy`",
            "Required",
            "`boolean`"
          ],
          [
            "`passCount`",
            "Required",
            "`number`"
          ],
          [
            "`projectRoot`",
            "Required",
            "`string`"
          ],
          [
            "`warnCount`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`findProjectRoot`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-6",
        "language": "typescript",
        "filename": "api-cli-6.ts",
        "content": "export declare function findProjectRoot(startDir?: string): Promise<string | undefined>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`startDir`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`generateController`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-7",
        "language": "typescript",
        "filename": "api-cli-7.ts",
        "content": "export declare function generateController(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`GeneratedFile`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-8",
        "language": "typescript",
        "filename": "api-cli-8.ts",
        "content": "export interface GeneratedFile {\n    readonly content: string;\n    readonly path: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`content`",
            "Required",
            "`string`"
          ],
          [
            "`path`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`generateFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-9",
        "language": "typescript",
        "filename": "api-cli-9.ts",
        "content": "export declare function generateFeature(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`generateGuard`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-10",
        "language": "typescript",
        "filename": "api-cli-10.ts",
        "content": "export declare function generateGuard(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`generateMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-11",
        "language": "typescript",
        "filename": "api-cli-11.ts",
        "content": "export declare function generateMiddleware(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`GenerateOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-12",
        "language": "typescript",
        "filename": "api-cli-12.ts",
        "content": "export interface GenerateOptions {\n    readonly directory?: string | undefined;\n    readonly dryRun?: boolean | undefined;\n    readonly name: string;\n    readonly overwrite?: boolean | undefined;\n    readonly packageScope?: \"@rovixjs\" | \"@rovixjs-internal\" | undefined;\n    readonly projectRoot: string;\n    readonly style?: ProgrammingStyle | undefined;\n    readonly type: GeneratorType;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`directory`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`dryRun`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`overwrite`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`packageScope`",
            "Optional",
            "`\"@rovixjs\" | \"@rovixjs-internal\" | undefined`"
          ],
          [
            "`projectRoot`",
            "Required",
            "`string`"
          ],
          [
            "`style`",
            "Optional",
            "`ProgrammingStyle | undefined`"
          ],
          [
            "`type`",
            "Required",
            "`GeneratorType`"
          ]
        ]
      }
    },
    {
      "title": "`generateRepository`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-13",
        "language": "typescript",
        "filename": "api-cli-13.ts",
        "content": "export declare function generateRepository(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`GenerateResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-14",
        "language": "typescript",
        "filename": "api-cli-14.ts",
        "content": "export interface GenerateResult {\n    readonly error?: string | undefined;\n    readonly files: readonly GeneratedFile[];\n    readonly skippedFiles: readonly string[];\n    readonly success: boolean;\n    readonly writtenFiles: readonly string[];\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`error`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`files`",
            "Required",
            "`readonly GeneratedFile[]`"
          ],
          [
            "`skippedFiles`",
            "Required",
            "`readonly string[]`"
          ],
          [
            "`success`",
            "Required",
            "`boolean`"
          ],
          [
            "`writtenFiles`",
            "Required",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`generateRoute`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-15",
        "language": "typescript",
        "filename": "api-cli-15.ts",
        "content": "export declare function generateRoute(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`generateService`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-16",
        "language": "typescript",
        "filename": "api-cli-16.ts",
        "content": "export declare function generateService(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`generateValidator`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-17",
        "language": "typescript",
        "filename": "api-cli-17.ts",
        "content": "export declare function generateValidator(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`generatorMap`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-18",
        "language": "typescript",
        "filename": "api-cli-18.ts",
        "content": "export declare const generatorMap: Record<GeneratorType, (options: GenerateOptions) => Promise<GenerateResult>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`GeneratorType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-19",
        "language": "typescript",
        "filename": "api-cli-19.ts",
        "content": "export type GeneratorType = \"controller\" | \"route\" | \"service\" | \"repository\" | \"middleware\" | \"guard\" | \"validator\" | \"feature\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getCliVersion`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-20",
        "language": "typescript",
        "filename": "api-cli-20.ts",
        "content": "export declare function getCliVersion(): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`handleDoctorCommand`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-21",
        "language": "typescript",
        "filename": "api-cli-21.ts",
        "content": "export declare function handleDoctorCommand(argv: readonly string[]): Promise<number>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`argv`",
            "Required",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`handleGenerateCommand`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-22",
        "language": "typescript",
        "filename": "api-cli-22.ts",
        "content": "export declare function handleGenerateCommand(argv: readonly string[]): Promise<number>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`argv`",
            "Required",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`printCliVersion`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-23",
        "language": "typescript",
        "filename": "api-cli-23.ts",
        "content": "export declare function printCliVersion(): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`printDoctorHelp`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-24",
        "language": "typescript",
        "filename": "api-cli-24.ts",
        "content": "export declare function printDoctorHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`printGenerateHelp`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-25",
        "language": "typescript",
        "filename": "api-cli-25.ts",
        "content": "export declare function printGenerateHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`printMainHelp`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-26",
        "language": "typescript",
        "filename": "api-cli-26.ts",
        "content": "export declare function printMainHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProgrammingStyle`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-27",
        "language": "typescript",
        "filename": "api-cli-27.ts",
        "content": "export type ProgrammingStyle = \"functional\" | \"class\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProjectContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-28",
        "language": "typescript",
        "filename": "api-cli-28.ts",
        "content": "export interface ProjectContext {\n    readonly hasTypeScript: boolean;\n    readonly packageJson: Record<string, unknown>;\n    readonly packageJsonPath: string;\n    readonly packageScope: \"@rovixjs\" | \"@rovixjs-internal\";\n    readonly projectRoot: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`hasTypeScript`",
            "Required",
            "`boolean`"
          ],
          [
            "`packageJson`",
            "Required",
            "`Record<string, unknown>`"
          ],
          [
            "`packageJsonPath`",
            "Required",
            "`string`"
          ],
          [
            "`packageScope`",
            "Required",
            "`\"@rovixjs\" | \"@rovixjs-internal\"`"
          ],
          [
            "`projectRoot`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`resolveProjectContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-29",
        "language": "typescript",
        "filename": "api-cli-29.ts",
        "content": "export declare function resolveProjectContext(targetDir?: string): Promise<ProjectContext | undefined>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`targetDir`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`runCli`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-30",
        "language": "typescript",
        "filename": "api-cli-30.ts",
        "content": "export declare function runCli(argv?: readonly string[]): Promise<number>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`argv`",
            "Optional",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`runDoctor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-31",
        "language": "typescript",
        "filename": "api-cli-31.ts",
        "content": "export declare function runDoctor(targetDir?: string): Promise<DoctorReport>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`targetDir`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`runGenerator`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-32",
        "language": "typescript",
        "filename": "api-cli-32.ts",
        "content": "export declare function runGenerator(options: GenerateOptions): Promise<GenerateResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`GenerateOptions`"
          ]
        ]
      }
    },
    {
      "title": "`create-rovixjs`",
      "text": "Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging. Total AST-verified exports: **37**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`CliOptions`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`colors`",
            "`const`",
            "Exported const from `create-rovixjs`."
          ],
          [
            "`compileProjectPlan`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`composePackageJson`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`composeTemplateFiles`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`createStagingSession`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`DatabaseType`",
            "`type`",
            "Exported type from `create-rovixjs`."
          ],
          [
            "`detectPackageManager`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`DirectoryEvaluation`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`evaluateDestinationDirectory`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`generateProject`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`getPackageScope`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`GitResult`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`initializeGitRepository`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`InstallResult`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`PackageManager`",
            "`type`",
            "Exported type from `create-rovixjs`."
          ],
          [
            "`parseCliArguments`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`printHelp`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`printPlanSummary`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`printSuccessSummary`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`printWelcomeBanner`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`ProjectPlan`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`ProjectScaffoldResult`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`renderTemplatesToDirectory`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`resolveProjectPath`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`runCli`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`runInteractiveWizard`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`runPackageManagerInstall`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`SqlDialect`",
            "`type`",
            "Exported type from `create-rovixjs`."
          ],
          [
            "`StagingSession`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`StarterType`",
            "`type`",
            "Exported type from `create-rovixjs`."
          ],
          [
            "`TemplateFile`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`TemplateGenerator`",
            "`type`",
            "Exported type from `create-rovixjs`."
          ],
          [
            "`validateProjectName`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`validateSymlinkBoundary`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ],
          [
            "`ValidationResult`",
            "`interface`",
            "Exported interface from `create-rovixjs`."
          ],
          [
            "`verifyStagingIntegrity`",
            "`function`",
            "Exported function from `create-rovixjs`."
          ]
        ]
      }
    },
    {
      "title": "`CliOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-33",
        "language": "typescript",
        "filename": "api-cli-33.ts",
        "content": "export interface CliOptions {\n    readonly projectName?: string | undefined;\n    readonly targetDirectory?: string | undefined;\n    readonly starter?: StarterType | undefined;\n    readonly database?: DatabaseType | undefined;\n    readonly dialect?: SqlDialect | undefined;\n    readonly packageManager?: PackageManager | undefined;\n    readonly install?: boolean | undefined;\n    readonly git?: boolean | undefined;\n    readonly planPath?: string | undefined;\n    readonly yes?: boolean | undefined;\n    readonly dryRun?: boolean | undefined;\n    readonly packageScope?: \"@rovixjs\" | \"@rovixjs-internal\" | undefined;\n    readonly help?: boolean | undefined;\n    readonly version?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`projectName`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`targetDirectory`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`starter`",
            "Optional",
            "`StarterType | undefined`"
          ],
          [
            "`database`",
            "Optional",
            "`DatabaseType | undefined`"
          ],
          [
            "`dialect`",
            "Optional",
            "`SqlDialect | undefined`"
          ],
          [
            "`packageManager`",
            "Optional",
            "`PackageManager | undefined`"
          ],
          [
            "`install`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`git`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`planPath`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`yes`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`dryRun`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`packageScope`",
            "Optional",
            "`\"@rovixjs\" | \"@rovixjs-internal\" | undefined`"
          ],
          [
            "`help`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`version`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`colors`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-34",
        "language": "typescript",
        "filename": "api-cli-34.ts",
        "content": "export declare const colors: {\n    bold: (s: string) => string;\n    cyan: (s: string) => string;\n    dim: (s: string) => string;\n    green: (s: string) => string;\n    red: (s: string) => string;\n    yellow: (s: string) => string;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`compileProjectPlan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-35",
        "language": "typescript",
        "filename": "api-cli-35.ts",
        "content": "export declare function compileProjectPlan(options: CliOptions): ProjectPlan;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CliOptions`"
          ]
        ]
      }
    },
    {
      "title": "`composePackageJson`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-36",
        "language": "typescript",
        "filename": "api-cli-36.ts",
        "content": "export declare function composePackageJson(plan: ProjectPlan): Record<string, unknown>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`"
          ]
        ]
      }
    },
    {
      "title": "`composeTemplateFiles`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-37",
        "language": "typescript",
        "filename": "api-cli-37.ts",
        "content": "export declare function composeTemplateFiles(plan: ProjectPlan): TemplateFile[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`"
          ]
        ]
      }
    },
    {
      "title": "`createStagingSession`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-38",
        "language": "typescript",
        "filename": "api-cli-38.ts",
        "content": "export declare function createStagingSession(destinationDirectory: string): Promise<StagingSession>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`destinationDirectory`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-39",
        "language": "typescript",
        "filename": "api-cli-39.ts",
        "content": "export type DatabaseType = \"prisma\" | \"drizzle\" | \"mongoose\" | \"none\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`detectPackageManager`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-40",
        "language": "typescript",
        "filename": "api-cli-40.ts",
        "content": "export declare function detectPackageManager(): PackageManager;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DirectoryEvaluation`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-41",
        "language": "typescript",
        "filename": "api-cli-41.ts",
        "content": "export interface DirectoryEvaluation {\n    readonly allowed: boolean;\n    readonly exists: boolean;\n    readonly isEmpty: boolean;\n    readonly reason?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowed`",
            "Required",
            "`boolean`"
          ],
          [
            "`exists`",
            "Required",
            "`boolean`"
          ],
          [
            "`isEmpty`",
            "Required",
            "`boolean`"
          ],
          [
            "`reason`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`evaluateDestinationDirectory`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-42",
        "language": "typescript",
        "filename": "api-cli-42.ts",
        "content": "export declare function evaluateDestinationDirectory(targetPath: string): Promise<DirectoryEvaluation>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`targetPath`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`generateProject`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-43",
        "language": "typescript",
        "filename": "api-cli-43.ts",
        "content": "export declare function generateProject(plan: ProjectPlan): Promise<ProjectScaffoldResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`"
          ]
        ]
      }
    },
    {
      "title": "`getPackageScope`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-44",
        "language": "typescript",
        "filename": "api-cli-44.ts",
        "content": "export declare function getPackageScope(plan: ProjectPlan): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`"
          ]
        ]
      }
    },
    {
      "title": "`GitResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-45",
        "language": "typescript",
        "filename": "api-cli-45.ts",
        "content": "export interface GitResult {\n    readonly error?: string | undefined;\n    readonly success: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`error`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`success`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`initializeGitRepository`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-46",
        "language": "typescript",
        "filename": "api-cli-46.ts",
        "content": "export declare function initializeGitRepository(targetDirectory: string): Promise<GitResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`targetDirectory`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`InstallResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-47",
        "language": "typescript",
        "filename": "api-cli-47.ts",
        "content": "export interface InstallResult {\n    readonly error?: string | undefined;\n    readonly success: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`error`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`success`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`PackageManager`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-48",
        "language": "typescript",
        "filename": "api-cli-48.ts",
        "content": "export type PackageManager = \"npm\" | \"pnpm\" | \"yarn\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`parseCliArguments`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-49",
        "language": "typescript",
        "filename": "api-cli-49.ts",
        "content": "export declare function parseCliArguments(argv: readonly string[]): Promise<CliOptions>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`argv`",
            "Required",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`printHelp`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-50",
        "language": "typescript",
        "filename": "api-cli-50.ts",
        "content": "export declare function printHelp(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`printPlanSummary`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-51",
        "language": "typescript",
        "filename": "api-cli-51.ts",
        "content": "export declare function printPlanSummary(plan: ProjectPlan): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`"
          ]
        ]
      }
    },
    {
      "title": "`printSuccessSummary`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-52",
        "language": "typescript",
        "filename": "api-cli-52.ts",
        "content": "export declare function printSuccessSummary(result: ProjectScaffoldResult): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`result`",
            "Required",
            "`ProjectScaffoldResult`"
          ]
        ]
      }
    },
    {
      "title": "`printWelcomeBanner`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-53",
        "language": "typescript",
        "filename": "api-cli-53.ts",
        "content": "export declare function printWelcomeBanner(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProjectPlan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-54",
        "language": "typescript",
        "filename": "api-cli-54.ts",
        "content": "export interface ProjectPlan {\n    readonly projectName: string;\n    readonly targetDirectory: string;\n    readonly starter: StarterType;\n    readonly database: DatabaseType;\n    readonly dialect?: SqlDialect | undefined;\n    readonly packageManager: PackageManager;\n    readonly installDependencies: boolean;\n    readonly initializeGit: boolean;\n    readonly dryRun?: boolean | undefined;\n    readonly packageScope?: \"@rovixjs\" | \"@rovixjs-internal\" | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`projectName`",
            "Required",
            "`string`"
          ],
          [
            "`targetDirectory`",
            "Required",
            "`string`"
          ],
          [
            "`starter`",
            "Required",
            "`StarterType`"
          ],
          [
            "`database`",
            "Required",
            "`DatabaseType`"
          ],
          [
            "`dialect`",
            "Optional",
            "`SqlDialect | undefined`"
          ],
          [
            "`packageManager`",
            "Required",
            "`PackageManager`"
          ],
          [
            "`installDependencies`",
            "Required",
            "`boolean`"
          ],
          [
            "`initializeGit`",
            "Required",
            "`boolean`"
          ],
          [
            "`dryRun`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`packageScope`",
            "Optional",
            "`\"@rovixjs\" | \"@rovixjs-internal\" | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ProjectScaffoldResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-55",
        "language": "typescript",
        "filename": "api-cli-55.ts",
        "content": "export interface ProjectScaffoldResult {\n    readonly projectName: string;\n    readonly targetDirectory: string;\n    readonly filesCreated: readonly string[];\n    readonly starter: StarterType;\n    readonly database: DatabaseType;\n    readonly dialect?: SqlDialect | undefined;\n    readonly packageManager: PackageManager;\n    readonly installExecuted: boolean;\n    readonly installSucceeded: boolean;\n    readonly gitInitialized: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`projectName`",
            "Required",
            "`string`"
          ],
          [
            "`targetDirectory`",
            "Required",
            "`string`"
          ],
          [
            "`filesCreated`",
            "Required",
            "`readonly string[]`"
          ],
          [
            "`starter`",
            "Required",
            "`StarterType`"
          ],
          [
            "`database`",
            "Required",
            "`DatabaseType`"
          ],
          [
            "`dialect`",
            "Optional",
            "`SqlDialect | undefined`"
          ],
          [
            "`packageManager`",
            "Required",
            "`PackageManager`"
          ],
          [
            "`installExecuted`",
            "Required",
            "`boolean`"
          ],
          [
            "`installSucceeded`",
            "Required",
            "`boolean`"
          ],
          [
            "`gitInitialized`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`renderTemplatesToDirectory`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-56",
        "language": "typescript",
        "filename": "api-cli-56.ts",
        "content": "export declare function renderTemplatesToDirectory(plan: ProjectPlan, destinationDirectory: string): Promise<readonly string[]>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`plan`",
            "Required",
            "`ProjectPlan`"
          ],
          [
            "`destinationDirectory`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`resolveProjectPath`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-57",
        "language": "typescript",
        "filename": "api-cli-57.ts",
        "content": "export declare function resolveProjectPath(targetPath: string, cwd?: string): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`targetPath`",
            "Required",
            "`string`"
          ],
          [
            "`cwd`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`runCli`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-58",
        "language": "typescript",
        "filename": "api-cli-58.ts",
        "content": "export declare function runCli(argv?: readonly string[]): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`argv`",
            "Optional",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`runInteractiveWizard`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-59",
        "language": "typescript",
        "filename": "api-cli-59.ts",
        "content": "export declare function runInteractiveWizard(options: CliOptions): Promise<ProjectPlan>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CliOptions`"
          ]
        ]
      }
    },
    {
      "title": "`runPackageManagerInstall`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-60",
        "language": "typescript",
        "filename": "api-cli-60.ts",
        "content": "export declare function runPackageManagerInstall(packageManager: PackageManager, targetDirectory: string): Promise<InstallResult>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`packageManager`",
            "Required",
            "`PackageManager`"
          ],
          [
            "`targetDirectory`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`SqlDialect`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-61",
        "language": "typescript",
        "filename": "api-cli-61.ts",
        "content": "export type SqlDialect = \"postgresql\" | \"mysql\" | \"sqlite\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`StagingSession`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-62",
        "language": "typescript",
        "filename": "api-cli-62.ts",
        "content": "export interface StagingSession {\n    readonly stagingDirectory: string;\n    readonly destinationDirectory: string;\n    readonly cleanup: () => Promise<void>;\n    readonly publish: () => Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`stagingDirectory`",
            "Required",
            "`string`"
          ],
          [
            "`destinationDirectory`",
            "Required",
            "`string`"
          ],
          [
            "`cleanup`",
            "Required",
            "`() => Promise<void>`"
          ],
          [
            "`publish`",
            "Required",
            "`() => Promise<void>`"
          ]
        ]
      }
    },
    {
      "title": "`StarterType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-63",
        "language": "typescript",
        "filename": "api-cli-63.ts",
        "content": "export type StarterType = \"minimal\" | \"database\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`TemplateFile`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-64",
        "language": "typescript",
        "filename": "api-cli-64.ts",
        "content": "export interface TemplateFile {\n    readonly path: string;\n    readonly content: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`path`",
            "Required",
            "`string`"
          ],
          [
            "`content`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`TemplateGenerator`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-65",
        "language": "typescript",
        "filename": "api-cli-65.ts",
        "content": "export type TemplateGenerator = (plan: ProjectPlan) => TemplateFile[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`validateProjectName`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-66",
        "language": "typescript",
        "filename": "api-cli-66.ts",
        "content": "export declare function validateProjectName(name: string): ValidationResult;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`validateSymlinkBoundary`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-67",
        "language": "typescript",
        "filename": "api-cli-67.ts",
        "content": "export declare function validateSymlinkBoundary(targetPath: string): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`targetPath`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`ValidationResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-68",
        "language": "typescript",
        "filename": "api-cli-68.ts",
        "content": "export interface ValidationResult {\n    readonly valid: boolean;\n    readonly error?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`valid`",
            "Required",
            "`boolean`"
          ],
          [
            "`error`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`verifyStagingIntegrity`",
      "headingLevel": 3,
      "list": [
        "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-cli-code-69",
        "language": "typescript",
        "filename": "api-cli-69.ts",
        "content": "export declare function verifyStagingIntegrity(stagingDirectory: string, requiredRelativePaths: readonly string[]): Promise<void>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`stagingDirectory`",
            "Required",
            "`string`"
          ],
          [
            "`requiredRelativePaths`",
            "Required",
            "`readonly string[]`"
          ]
        ]
      }
    }
  ]
};

export default doc;
