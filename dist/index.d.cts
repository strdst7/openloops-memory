interface Memory {
    id: string;
    category: string;
    content: string;
    createdAt: Date;
}

declare class MemoryStore {
    private memories;
    remember(input: Omit<Memory, "id" | "createdAt">): Promise<Memory>;
    recall(query: string): Promise<Memory[]>;
    recent(limit?: number): Promise<Memory[]>;
    delete(id: string): Promise<void>;
}

export { MemoryStore };
export type { Memory };
