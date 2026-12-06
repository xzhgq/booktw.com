# 參考專案結構

以下列出本倉庫參考實作的主要分層。目錄以常見的 React + TypeScript 前端專案方式組織，方便閱讀元件、資料模型與資料存取之間的關係。

```text
reference-src/
├── components/
│   ├── Editor.tsx
│   └── ChapterList.tsx
├── pages/
│   └── Home.tsx
├── models/
│   ├── Book.ts
│   └── Chapter.ts
└── services/
    └── BookManager.ts
```

## 分層責任

- `models/`：定義作品與章節的資料型別。
- `services/`：封裝本機資料庫及作品、章節的讀寫流程。
- `components/`：呈現章節清單與正文編輯介面。
- `pages/`：組合資料服務與 UI，負責頁面層級的載入及狀態。

這份結構屬於技術參考實作，並非線上服務正式原始碼的目錄清單。
