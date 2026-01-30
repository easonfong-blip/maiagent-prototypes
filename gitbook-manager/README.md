# GitBook 內容管理介面

## 標籤

`gitbook` `editor` `markdown` `content-management` `react` `mock-api` `prototype`

---

## 狀態

- [x] 規劃完成
- [x] 開發完成
- [x] 基礎功能測試
- [ ] 進階功能（拖曳排序、GitHub 同步）

---

## 📋 功能說明

這是一個 GitBook 內容管理介面的 Prototype，提供視覺化的方式來管理 GitBook 文件。

### 基礎版功能（已實現）

| 功能 | 說明 |
|------|------|
| **目錄視覺化** | 左側顯示頁面列表，點擊切換 |
| **頁面列表** | 顯示所有 GitBook 頁面 |
| **Markdown 編輯器** | 中間區域編輯 Markdown 內容 |
| **即時預覽** | 切換到預覽模式查看渲染結果 |
| **新增頁面** | Modal 表單建立新頁面 |
| **刪除頁面** | 支援刪除（首頁除外） |
| **頁面設定** | 右側面板編輯標題、路徑、描述 |
| **快捷鍵** | Ctrl+S 儲存 |
| **未儲存提示** | 離開時警告未儲存的變更 |

### 未來可擴展功能

- [ ] 拖曳排序目錄
- [ ] GitHub 同步
- [ ] 多語言支援
- [ ] 版本歷史
- [ ] 協作編輯

---

## 📁 相關檔案

| 檔案 | 路徑 | 說明 |
|------|------|------|
| 頁面組件 | `src/pages/GitBookManager.jsx` | 主頁面組件 |
| Mock API | `src/services/gitbookApi.js` | GitBook API 模擬服務 |
| 路由設定 | `src/App.jsx` | 路由：`/gitbook` |

---

## 🔗 路由

| 路由 | 頁面 | 功能 |
|------|------|------|
| `/gitbook` | GitBookManager | GitBook 內容管理主頁 |

---

## 📸 介面預覽

```
┌─────────────────────────────────────────────────────────────────┐
│  📚 GitBook 內容管理                      [+ 新增頁面] [儲存]    │
├────────────────────┬────────────────────────────────────────────┤
│  📁 目錄結構        │  📝 faq.md                    [編輯|預覽]  │
│                    │                                            │
│  📄 更新日誌 ●      │  ---                                       │
│  📄 常見問題        │  description: MaiAgent 平台常見問題        │
│                    │  icon: circle-question                     │
│  ─────────────     │  ---                                       │
│  [+ 新增頁面]       │                                            │
│                    │  # 常見問題                                 │
│                    │                                            │
│  ─────────────     │  ## 一般問題                               │
│  頁面設定          │                                            │
│  標題: 常見問題     │  ### Q: MaiAgent 是什麼？                  │
│  路徑: faq.md      │  A: MaiAgent 是一個企業級 AI 對話平台...    │
│  描述: ...         │                                            │
└────────────────────┴────────────────────────────────────────────┘
```

---

## 🚀 如何測試

### 1. 啟動開發伺服器

```bash
cd ~/.claude/maiagent-admin-prototyping
npm run dev
```

### 2. 訪問頁面

在瀏覽器中開啟：**http://localhost:3000/gitbook**

### 3. 測試功能

1. **瀏覽頁面**：點擊左側「更新日誌」或「常見問題」
2. **編輯內容**：在中間編輯器修改 Markdown
3. **預覽**：點擊右上角「預覽」按鈕
4. **儲存**：點擊「儲存」或按 `Ctrl+S`
5. **新增頁面**：點擊「+ 新增頁面」按鈕
6. **刪除頁面**：滑鼠懸停在頁面上，點擊刪除圖示

---

## 🔧 Mock API 說明

### 可用函數

| 函數 | 說明 |
|------|------|
| `getPages()` | 獲取所有頁面列表 |
| `getPageById(id)` | 獲取單一頁面 |
| `createPage(data)` | 建立新頁面 |
| `updatePage(id, data)` | 更新頁面 |
| `deletePage(id)` | 刪除頁面 |
| `reorderPages(orderedIds)` | 更新頁面排序 |
| `getSummary()` | 獲取 SUMMARY.md 內容 |
| `previewMarkdown(content)` | 預覽 Markdown（轉 HTML） |

### 資料結構

```javascript
{
  id: 'page-123',
  title: '常見問題',
  path: 'faq.md',
  description: 'MaiAgent 平台常見問題與解答',
  icon: 'circle-question',
  content: '# 常見問題\n\n...',
  updatedAt: '2026-01-30T10:00:00Z',
  createdAt: '2026-01-30T09:00:00Z',
  order: 1
}
```

---

## 📝 開發筆記

### 技術選型

- **React 18** - UI 框架
- **Tailwind CSS** - 樣式
- **Lucide React** - 圖示
- **react-toastify** - 通知提示

### 設計參考

- 遵循 `CLAUDE.md` 中的 UI/UX 設計標準
- 色彩：primary blue-500
- 圓角：按鈕 rounded-md、卡片 rounded-lg
- 間距：4 的倍數（p-4, p-6, gap-4）

---

## 📚 相關資源

- [maiagent-release-note-gitbook](https://github.com/Playma-Co-Ltd/maiagent-release-note-gitbook) - GitBook 源碼參考
- [GitBook 官方文檔](https://docs.gitbook.com/)
- [Markdown 語法指南](https://www.markdownguide.org/)

---

**建立日期**：2026-01-30
**建立者**：Claude Code
**最後更新**：2026-01-30
