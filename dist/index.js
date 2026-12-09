// src/memory-store.ts
import { randomUUID } from "crypto";
var MemoryStore = class {
  memories = [];
  async remember(input) {
    const memory = {
      id: randomUUID(),
      createdAt: /* @__PURE__ */ new Date(),
      ...input
    };
    this.memories.push(memory);
    return memory;
  }
  async recall(query) {
    return this.memories.filter(
      (memory) => memory.content.toLowerCase().includes(query.toLowerCase())
    );
  }
  async recent(limit = 10) {
    return this.memories.slice().reverse().slice(0, limit);
  }
  async delete(id) {
    this.memories = this.memories.filter(
      (memory) => memory.id !== id
    );
  }
};
export {
  MemoryStore
};
