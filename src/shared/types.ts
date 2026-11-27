export interface FeatureItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  badge?: string;
  metrics?: string;
  icon: string;
}

export type ExampleVerificationType =
  | "execute"
  | "compile"
  | "fixture"
  | "cli"
  | "none";

export interface CodeExample {
  id: string;
  title: string;
  description: string;
  language: string;
  code: string;
  filename: string;
  executable?: boolean;
  verificationType?: ExampleVerificationType;
  skipReason?: string;
  requiresExternal?: boolean;
  expectedOutput?: string;
  verificationNotes?: string;
}

export interface ArchitectureStep {
  step: number;
  phase: string;
  title: string;
  description: string;
  subtext: string;
  icon: string;
}

export interface HomeLoaderData {
  title: string;
  tagline: string;
  description: string;
  installCommand: string;
  stats: { label: string; value: string; detail: string }[];
  features: FeatureItem[];
  codeExamples: CodeExample[];
  architectureSteps: ArchitectureStep[];
  timestamp: string;
}

export interface DocHeading {
  id: string;
  text: string;
  level: number;
}

export interface DocSectionCode {
  language: string;
  filename?: string;
  content: string;
  id?: string;
  executable?: boolean;
  verificationType?: ExampleVerificationType;
  skipReason?: string;
  requiresExternal?: boolean;
  expectedOutput?: string;
  verificationNotes?: string;
}

export interface DocListItem {
  text: string;
  children?: string[];
  childrenOrdered?: boolean;
}

export interface DocSectionContent {
  title?: string;
  headingLevel?: 2 | 3 | 4;
  text?: string;
  code?: DocSectionCode;
  callout?: {
    type: "note" | "tip" | "important" | "warning";
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
  list?: string[];
  listItems?: DocListItem[];
  listOrdered?: boolean;
  details?: {
    summary: string;
    sections: DocSectionContent[];
  };
}

export interface DocItem {
  slug: string;
  title: string;
  section: string;
  description: string;
  headings: DocHeading[];
  sections: DocSectionContent[];
  keywords: string[];
  status?: "stable" | "preview" | "planned";
}

export interface DocNavSummary {
  slug: string;
  title: string;
  section: string;
  description: string;
  status?: "stable" | "preview" | "planned";
}

export interface DocsLoaderData {
  currentDoc: DocItem;
  allDocs: DocNavSummary[];
  prevDoc: { slug: string; title: string } | null;
  nextDoc: { slug: string; title: string } | null;
}
