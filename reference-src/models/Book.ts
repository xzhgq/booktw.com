export type BookId = string;

export interface Book {
  id: BookId;
  title: string;
  description: string;
  createdAt: number;
  updatedAt: number;
}

export function createBook(input: Pick<Book, "title"> & Partial<Pick<Book, "description">>): Book {
  const now = Date.now();
  const title = input.title.trim();
  if (!title) throw new Error("作品名稱不可為空白");

  return {
    id: crypto.randomUUID(),
    title,
    description: input.description?.trim() ?? "",
    createdAt: now,
    updatedAt: now,
  };
}
