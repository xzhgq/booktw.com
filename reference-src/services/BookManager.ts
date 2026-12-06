import Dexie, { type Table } from "dexie";
import type { Book, BookId } from "../models/Book";
import type { Chapter, ChapterId } from "../models/Chapter";

class ManuscriptDatabase extends Dexie {
  books!: Table<Book, BookId>;
  chapters!: Table<Chapter, ChapterId>;

  constructor() {
    super("cloud-manuscript-reference");
    this.version(1).stores({
      books: "id, title, updatedAt",
      chapters: "id, bookId, order, updatedAt",
    });
  }
}

const db = new ManuscriptDatabase();

export class BookManager {
  async listBooks(): Promise<Book[]> {
    return db.books.orderBy("updatedAt").reverse().toArray();
  }

  async getBook(bookId: BookId): Promise<Book | undefined> {
    return db.books.get(bookId);
  }

  async saveBook(book: Book): Promise<void> {
    await db.books.put({ ...book, updatedAt: Date.now() });
  }

  async deleteBook(bookId: BookId): Promise<void> {
    await db.transaction("rw", db.books, db.chapters, async () => {
      await db.chapters.where("bookId").equals(bookId).delete();
      await db.books.delete(bookId);
    });
  }

  async listChapters(bookId: BookId): Promise<Chapter[]> {
    return db.chapters.where("bookId").equals(bookId).sortBy("order");
  }

  async saveChapter(chapter: Chapter): Promise<void> {
    await db.transaction("rw", db.books, db.chapters, async () => {
      await db.chapters.put({ ...chapter, updatedAt: Date.now() });
      await db.books.update(chapter.bookId, { updatedAt: Date.now() });
    });
  }

  async deleteChapter(chapterId: ChapterId): Promise<void> {
    await db.chapters.delete(chapterId);
  }

  async reorderChapters(bookId: BookId, orderedIds: ChapterId[]): Promise<void> {
    await db.transaction("rw", db.chapters, async () => {
      for (const [order, id] of orderedIds.entries()) {
        const chapter = await db.chapters.get(id);
        if (chapter?.bookId === bookId) {
          await db.chapters.update(id, { order, updatedAt: Date.now() });
        }
      }
    });
  }
}

export const bookManager = new BookManager();
