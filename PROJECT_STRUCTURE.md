# 示意目錄結構

以下目錄只用來示範一種容易閱讀的專案分層方式，**不是雲朵手稿實際原始碼結構**。

```text
mock-src/
├── components/
│   ├── Editor.example.tsx
│   ├── ChapterList.example.tsx
│   └── Toolbar.example.tsx
├── pages/
│   ├── Home.example.tsx
│   ├── Writing.example.tsx
│   └── Library.example.tsx
├── models/
│   ├── Book.example.ts
│   └── Chapter.example.ts
└── services/
    ├── BookManager.example.ts
    └── Workspace.example.ts
```

這些檔案只含概念註記與虛構介面，不提供實際資料存取、編輯器或同步功能。
