# openloops-memory

A lightweight memory layer for OpenLoops agents.

openloops-memory helps agents retain user preferences, facts, and context between interactions. It provides a simple typed API for storing memories, retrieving relevant information, and building conversation context for AI agents.

## Features

- Store memories with categories
- Recall memories by keyword
- Retrieve recent memories
- Delete stored memories
- Generate agent context strings
- Fully typed TypeScript API
- Zero runtime dependencies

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
  content: "User prefers TypeScript"
});

await memory.remember({
  category: "location",
  content: "User is based in Kuala Lumpur"
});

const results = await memory.recall("typescript");

console.log(results);
```

## Building Agent Context

```ts
const context = memory.buildContext();

console.log(context);
```

Output:

```text
[preference] User prefers TypeScript
[location] User is based in Kuala Lumpur
```

This context can be injected into prompts before sending them to an LLM.

## API

### remember()

```ts
await memory.remember({
  category: "fact",
  content: "User prefers TypeScript"
});
```

### recall()

```ts
await memory.recall("typescript");
```

### recent()

```ts
await memory.recent(10);
```

### delete()

```ts
await memory.delete(id);
```

### buildContext()

```ts
const context = memory.buildContext();
```

Returns:

```text
[category] memory content
```

for all stored memories.

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```

## License

MIT


Persistent in-memory storage for OpenLoops agents.

## Features

- Remember facts
- Recall memories by keyword
- Retrieve recent memories
- Delete stored memories
- Fully typed TypeScript API
- Zero runtime dependencies

## Installation

```bash
npm install openloops-memory
```

## Usage

```ts
import { MemoryStore } from "openloops-memory";

const memory = new MemoryStore();

await memory.remember({
  category: "fact",
  content: "User likes TypeScript"
});

const results = await memory.recall("typescript");

console.log(results);
```

## API

### remember(

```ts
await memory.remember({
  category: "fact",
  content: "User prefers TypeScript"
});
```

### recall()

```ts
await memory.recall("typescript");
```

### recent()

```ts
await memory.recent(10);
```

### delete()

```ts
await memory.delete(id);
```

## License

MIT