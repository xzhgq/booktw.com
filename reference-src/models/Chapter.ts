import type { BookId } from "./Book";

export type ChapterId = string;

export interface Chapter {
  id: ChapterId;
  bookId: BookId;
  title: string;
  content: string;
  order: number;
  createdAt: number;
  updatedAt: number;
}

export function createChapter(bookId: BookId, order: number, title = "未命名章節"): Chapter {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    bookId,
    title: title.trim() || "未命名章節",
    content: "",
    order,
    createdAt: now,
    updatedAt: now,
  };
}
