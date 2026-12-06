import { useEffect, useState } from "react";
import type { Chapter } from "../models/Chapter";

interface EditorProps {
  chapter?: Chapter;
  onSave: (chapter: Chapter) => Promise<void>;
}

export function Editor({ chapter, onSave }: EditorProps) {
  const [title, setTitle] = useState(chapter?.title ?? "");
  const [content, setContent] = useState(chapter?.content ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    setTitle(chapter?.title ?? "");
    setContent(chapter?.content ?? "");
    setError(undefined);
  }, [chapter?.id]);

  useEffect(() => {
    if (!chapter) return;
    const timer = window.setTimeout(async () => {
      setSaving(true);
      setError(undefined);
      try {
        await onSave({ ...chapter, title, content, updatedAt: Date.now() });
      } catch {
        setError("儲存失敗，請確認瀏覽器儲存空間後再試一次。");
      } finally {
        setSaving(false);
      }
    }, 500);

    return () => window.clearTimeout(timer);
  }, [chapter?.id, title, content, onSave]);

  if (!chapter) {
    return <section className="editor-empty">請先從章節列表選擇或新增章節。</section>;
  }

  return (
    <section className="editor" aria-label="章節編輯器">
      <label className="editor__title-label">
        <span>章節標題</span>
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <label className="editor__content-label">
        <span className="sr-only">正文</span>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="從這裡開始寫下你的故事……"
          spellCheck
        />
      </label>
      <footer className="editor__status" aria-live="polite">
        {error ?? (saving ? "正在儲存…" : "變更會自動儲存")}
      </footer>
    </section>
  );
}
