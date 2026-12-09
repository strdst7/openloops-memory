# openloops-memory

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

## License

MIT