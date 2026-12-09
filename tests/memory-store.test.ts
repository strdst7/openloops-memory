import { describe, it, expect } from "vitest";
import { MemoryStore } from "../src";

describe("MemoryStore", () => {
  it("stores a memory", async () => {
    const store = new MemoryStore();

    await store.remember({
      category: "fact",
      content: "User likes TypeScript"
    });

    const results = await store.recall("typescript");

    expect(results.length).toBe(1);
  });
});
