# Prototypes 管理中心

> 此資料夾統一管理所有 Prototype 專案的文檔、說明和索引。

---

## 📋 Prototype 列表

| # | 名稱 | 標籤 | 狀態 | 建立日期 | 說明 |
|---|------|------|------|----------|------|
| 1 | [GitBook 內容管理](./gitbook-manager/) | `gitbook` `editor` `markdown` `content-management` | ✅ 完成 | 2026-01-30 | GitBook 內容視覺化編輯介面 |

---

## 🏷️ 標籤索引

### 按功能分類

| 標籤 | Prototypes |
|------|------------|
| `editor` | GitBook 內容管理 |
| `content-management` | GitBook 內容管理 |
| `markdown` | GitBook 內容管理 |

### 按技術分類

| 標籤 | Prototypes |
|------|------------|
| `gitbook` | GitBook 內容管理 |
| `react` | GitBook 內容管理 |
| `mock-api` | GitBook 內容管理 |

---

## 📁 資料夾結構

```
prototypes/
├── README.md                      # 本文件（總覽和索引）
├── gitbook-manager/              # GitBook 內容管理
│   └── README.md                 # 詳細說明文件
└── [future-prototype]/           # 未來的 prototype
    └── README.md
```

---

## 🔗 相關檔案位置

每個 Prototype 的程式碼位於 `src/` 目錄下：

| 類型 | 路徑 | 說明 |
|------|------|------|
| 頁面組件 | `src/pages/` | React 頁面組件 |
| API 服務 | `src/services/` | Mock API 和服務 |
| 共用組件 | `src/components/` | 可重用 UI 組件 |
| 路由設定 | `src/App.jsx` | React Router 設定 |

---

## 📝 新增 Prototype 指南

### 1. 建立資料夾

```bash
mkdir -p prototypes/[prototype-name]
```

### 2. 建立 README.md

使用以下模板：

```markdown
# [Prototype 名稱]

## 標籤
`tag1` `tag2` `tag3`

## 狀態
- [ ] 規劃中
- [ ] 開發中
- [x] 已完成

## 功能說明
...

## 相關檔案
...

## 如何測試
...
```

### 3. 更新本文件

在「Prototype 列表」中新增一行。

---

## 🛠️ 開發指令

```bash
# 啟動開發伺服器
npm run dev

# 建置生產版本
npm run build

# 預覽生產版本
npm run preview
```

---

**最後更新**：2026-01-30
**維護者**：MaiAgent Product Team
