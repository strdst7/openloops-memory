"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  MemoryStore: () => MemoryStore
});
module.exports = __toCommonJS(index_exports);

// src/memory-store.ts
var import_crypto = require("crypto");
var MemoryStore = class {
  memories = [];
  async remember(input) {
    const memory = {
      id: (0, import_crypto.randomUUID)(),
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MemoryStore
});
