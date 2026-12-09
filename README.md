# openloops-memory

A lightweight memory layer for OpenLoops agents.

Store, recall, and manage conversational memory for AI agents built with OpenLoops. The package provides a simple, fully typed API for retaining user preferences, facts, and context across interactions.

## Features

- 🧠 Store memories with categories
- 🔍 Recall memories using keyword search
- 🕒 Retrieve recent memories
- 🗑️ Delete stored memories
- 📦 Zero runtime dependencies
- 🔒 Fully typed TypeScript API
- ⚡ Lightweight and framework-agnostic

## Installation

```bash
npm install openloops-memory
```

## Quick Start

```ts
import { MemoryStore } from "openloops-memory";

const memory = new MemoryStore();

await memory.remember({
  category: "preference",
  content: "User prefers TypeScript",
});

const memories = await memory.recall("typescript");

console.log(memories);
```

## API

### remember()

Store a memory.

```ts
await memory.remember({
  category: "fact",
  content: "User is based in Kuala Lumpur",
});
```

### recall()

Retrieve memories matching a keyword.

```ts
const results = await memory.recall("kuala lumpur");
```

### recent()

Get the most recently stored memories.

```ts
const recent = await memory.recent(10);
```

### delete()

Delete a memory by ID.

```ts
await memory.delete(id);
```

## Example

```ts
const memory = new MemoryStore();

await memory.remember({
  category: "preference",
  content: "User prefers TypeScript",
});

await memory.remember({
  category: "location",
  content: "User is based in Kuala Lumpur",
});

const preferences = await memory.recall("typescript");

console.log(preferences);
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
