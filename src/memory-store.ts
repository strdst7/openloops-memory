import { randomUUID } from "crypto";
import type { Memory } from "./types";

export class MemoryStore {
  private memories: Memory[] = [];

  async remember(
    input: Omit<Memory, "id" | "createdAt">
  ) {
    const memory: Memory = {
      id: randomUUID(),
      createdAt: new Date(),
      ...input
    };

    this.memories.push(memory);

    return memory;
  }

  async recall(query: string) {
    return this.memories.filter(memory =>
      memory.content
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  }

  async recent(limit = 10) {
    return this.memories
      .slice()
      .reverse()
      .slice(0, limit);
  }

  async delete(id: string) {
    this.memories = this.memories.filter(
      memory => memory.id !== id
    );
  }
}
