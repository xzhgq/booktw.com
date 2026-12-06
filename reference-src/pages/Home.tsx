import { useCallback, useEffect, useState } from "react";
import type { Book } from "../models/Book";
import { createBook } from "../models/Book";
import type { Chapter, ChapterId } from "../models/Chapter";
import { createChapter } from "../models/Chapter";
import { bookManager } from "../services/BookManager";
import { ChapterList } from "../components/ChapterList";
import { Editor } from "../components/Editor";

export function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [activeBookId, setActiveBookId] = useState<string>();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();

  const refreshBooks = useCallback(async () => {
    const nextBooks = await bookManager.listBooks();
    setBooks(nextBooks);
    setActiveBookId((current) => current ?? nextBooks[0]?.id);
  }, []);

  const refreshChapters = useCallback(async (bookId: string) => {
    const nextChapters = await bookManager.listChapters(bookId);
    setChapters(nextChapters);
    setActiveChapterId((current) =>
      nextChapters.some((chapter) => chapter.id === current) ? current : nextChapters[0]?.id
    );
  }, []);

  useEffect(() => {
    void refreshBooks()
      .catch(() => setError("無法載入作品資料。"))
      .finally(() => setLoading(false));
  }, [refreshBooks]);

  useEffect(() => {
    if (!activeBookId) {
      setChapters([]);
      setActiveChapterId(undefined);
      return;
    }
    void refreshChapters(activeBookId).catch(() => setError("無法載入章節。"));
  }, [activeBookId, refreshChapters]);

  const createNewBook = async () => {
    const title = window.prompt("作品名稱");
    if (!title?.trim()) return;
    const book = createBook({ title });
    await bookManager.saveBook(book);
    await refreshBooks();
    setActiveBookId(book.id);
  };

  const createNewChapter = async () => {
    if (!activeBookId) return;
    const chapter = createChapter(activeBookId, chapters.length);
    await bookManager.saveChapter(chapter);
    await refreshChapters(activeBookId);
    setActiveChapterId(chapter.id);
  };

  const saveChapter = async (chapter: Chapter) => {
    await bookManager.saveChapter(chapter);
    setChapters((current) => current.map((item) => item.id === chapter.id ? chapter : item));
  };

  const renameChapter = async (chapterId: ChapterId, title: string) => {
    const chapter = chapters.find((item) => item.id === chapterId);
    if (!chapter || !activeBookId) return;
    await saveChapter({ ...chapter, title });
    await refreshChapters(activeBookId);
  };

  if (loading) return <main aria-busy="true">正在載入作品……</main>;

  return (
    <main className="workspace">
      <header className="workspace__header">
        <h1>雲朵手稿</h1>
        <button type="button" onClick={() => void createNewBook()}>新增作品</button>
      </header>

      {error && <p role="alert">{error}</p>}

      <label className="workspace__book-picker">
        <span>目前作品</span>
        <select
          value={activeBookId ?? ""}
          onChange={(event) => setActiveBookId(event.target.value || undefined)}
        >
          <option value="">選擇作品</option>
          {books.map((book) => <option key={book.id} value={book.id}>{book.title}</option>)}
        </select>
      </label>

      {activeBookId ? (
        <div className="workspace__layout">
          <ChapterList
            chapters={chapters}
            activeChapterId={activeChapterId}
            onSelect={setActiveChapterId}
            onCreate={() => void createNewChapter()}
            onRename={(id, title) => void renameChapter(id, title)}
          />
          <Editor
            chapter={chapters.find((chapter) => chapter.id === activeChapterId)}
            onSave={saveChapter}
          />
        </div>
      ) : (
        <section className="workspace__empty">
          <p>還沒有作品，建立一本新作品開始寫作吧。</p>
        </section>
      )}
    </main>
  );
}
