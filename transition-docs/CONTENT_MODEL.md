# MP/OS — Content Model

## Goal
Maintain portfolio information once and render it through MP/OS, terminal, mobile JSON, and relevant public/deep-link views.

## Principles
- typed
- local/simple by default
- presentation-independent
- optional fields for richer case studies
- stable IDs/slugs
- links represented structurally, not embedded in prose when avoidable

## Candidate model

```ts
type Portfolio = {
  person: Person;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  links: Link[];
};

type Experience = {
  id: string;
  organization: string;
  title: string;
  start: string;
  end?: string;
  location?: string;
  summary: string;
  highlights?: string[];
  technologies?: string[];
  links?: Link[];
};

type Project = {
  id: string;
  name: string;
  summary: string;
  description?: string;
  start?: string;
  end?: string;
  role?: string;
  technologies?: string[];
  problem?: string;
  architecture?: string;
  decisions?: string[];
  impact?: string[];
  links?: Link[];
  media?: Media[];
  status?: string;
};
```

This is a starting contract, not a mandate to add empty fields.

## App registry
Desktop applications should be separately registered from content. Adding `research` later should not require changing the fundamental window manager.

Candidate metadata:

```ts
type DesktopAppDefinition = {
  id: string;
  label: string;
  kind: 'folder' | 'file' | 'application';
  component: ...;
  defaultWindow?: ...;
};
```

## Mobile JSON
The mobile representation may transform canonical content into a clean public JSON-shaped object. Internal configuration, component names, window geometry, and private implementation details should not leak into the displayed object.

## Resume
Resume metadata/file location should be referenced centrally so desktop, mobile, and terminal use the same current resume target.

## Terminal
Commands should query canonical content. Do not maintain a separate terminal-only copy of projects/experience.
