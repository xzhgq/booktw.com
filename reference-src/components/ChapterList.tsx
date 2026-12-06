import type { Chapter, ChapterId } from "../models/Chapter";

interface ChapterListProps {
  chapters: Chapter[];
  activeChapterId?: ChapterId;
  onSelect: (chapterId: ChapterId) => void;
  onCreate: () => void;
  onRename: (chapterId: ChapterId, title: string) => void;
}

export function ChapterList({
  chapters,
  activeChapterId,
  onSelect,
  onCreate,
  onRename,
}: ChapterListProps) {
  return (
    <aside aria-label="章節列表" className="chapter-panel">
      <header className="chapter-panel__header">
        <h2>章節</h2>
        <button type="button" onClick={onCreate}>新增章節</button>
      </header>

      {chapters.length === 0 ? (
        <p className="chapter-panel__empty">還沒有章節，先建立第一章吧。</p>
      ) : (
        <ol className="chapter-list">
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <button
                type="button"
                className={chapter.id === activeChapterId ? "is-active" : ""}
                aria-current={chapter.id === activeChapterId ? "page" : undefined}
                onClick={() => onSelect(chapter.id)}
                onDoubleClick={() => {
                  const nextTitle = window.prompt("章節名稱", chapter.title);
                  if (nextTitle?.trim()) onRename(chapter.id, nextTitle.trim());
                }}
              >
                <span>{chapter.title}</span>
                <small>{chapter.content.length.toLocaleString()} 字元</small>
              </button>
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}
