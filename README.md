# openloops-memory

A lightweight memory layer for OpenLoops agents.

Store, recall, and manage conversational memory for AI agents with a simple, fully typed TypeScript API.

## Features

- Store memories with categories
- Recall memories by keyword
- Retrieve recent memories
- Delete stored memories
- Zero runtime dependencies
- TypeScript-first design
- Published with npm provenance

## Installation

```bash
npm install openloops-memory
```

## Usage

```ts
import { MemoryStore } from "openloops-memory";

const memory = new MemoryStore();

await memory.remember({
  category: "preference",
  content: "User prefers TypeScript",
});

await memory.remember({
  category: "location",
  content: "User is based in Kuala Lumpur",
});

const results = await memory.recall("typescript");

console.log(results);
```

## API

### remember()

Store a memory.

```ts
await memory.remember({
  category: "fact",
  content: "User prefers TypeScript",
});
```

### recall()

Search memories by keyword.

```ts
const memories = await memory.recall("typescript");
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

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```

## License

MIT
