# openloops-memory

[![npm version](https://img.shields.io/npm/v/%40strdst7%2Fopenloops-memory?logo=npm)](https://www.npmjs.com/package/@strdst7/openloops-memory)
[![Publish](https://github.com/strdst7/openloops-memory/actions/workflows/publish.yml/badge.svg)](https://github.com/strdst7/openloops-memory/actions/workflows/publish.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![npm Provenance](https://img.shields.io/badge/npm-Provenance-CB3837?logo=npm&logoColor=white)](https://docs.npmjs.com/generating-provenance-statements)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A lightweight memory layer for OpenLoops agents.

`openloops-memory` provides a simple, fully typed API for storing, retrieving, and managing conversational memory within OpenLoops-based agent workflows. It is designed to help agents retain user preferences, facts, and contextual information across interactions while remaining lightweight and dependency-free.

## Features

- Structured memory storage with categories
- Keyword-based memory retrieval
- Recent memory access
- Memory deletion by identifier
- TypeScript-first API
- Zero runtime dependencies
- Published with GitHub Actions and npm provenance

## Installation
```
npm install @strdst7/openloops-memory
```
## Quick Start

```ts
import { MemoryStore } from "@strdst7/openloops-memory";

const memory = new MemoryStore();

await memory.remember({
  category: "preference",
  content: "User prefers TypeScript",
});

await memory.remember({
  category: "location",
  content: "User is based in Kuala Lumpur",
});

const memories = await memory.recall("typescript");

console.log(memories);
```

## API

### `remember()`

Store a memory.

```ts
await memory.remember({
  category: "fact",
  content: "User prefers TypeScript",
});
```

### `recall()`

Retrieve memories matching a search term.

```ts
const memories = await memory.recall("typescript");
```

### `recent()`

Return the most recently stored memories.

```ts
const recent = await memory.recent(10);
```

### `delete()`

Remove a memory by its identifier.

```ts
await memory.delete(id);
```

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```

## License

MIT
