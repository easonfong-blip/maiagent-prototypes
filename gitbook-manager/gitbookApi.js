/**
 * GitBook 內容管理 Mock API
 *
 * 提供 GitBook 頁面的 CRUD 操作模擬
 */

// 模擬延遲
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock 資料：模擬 maiagent-release-note-gitbook 的結構
let mockPages = [
  {
    id: 'readme',
    title: '更新日誌',
    path: 'README.md',
    description: 'MaiAgent 平台更新及新功能上線說明',
    icon: 'clock-rotate-left',
    content: `---
description: MaiAgent 平台更新及新功能上線說明
icon: clock-rotate-left
---

# 更新日誌

## v2026.01.10

---

本次更新專注於提升 WebChat 客製化彈性、語音對話體驗，以及後台管理功能的完善。

---

### ✨ New Features (新功能發布)

* **WebChat 訊息框漸層效果開關**：在後台設定中新增漸層效果開關，可依品牌視覺需求自訂訊息框樣式。
* **PDF 沉浸式翻譯功能**：恢復 PDF 文件的沉浸式翻譯功能，上傳 PDF 檔案後可直接在系統內閱讀並即時翻譯內容。

### 🚀 Performance (效能提升)

* **知識庫搜尋優化**：加快知識庫搜尋速度，大型知識庫的查詢回應時間縮短 50%。

### 😊 User Experience (使用體驗優化)

* **工具函數中文參數支援**：AI 工具函數的 JSON Schema 現在支援中文 key，讓設定更直觀易懂。
`,
    updatedAt: '2026-01-30T10:00:00Z',
    createdAt: '2025-01-01T00:00:00Z',
    order: 0
  },
  {
    id: 'faq',
    title: '常見問題',
    path: 'faq.md',
    description: 'MaiAgent 平台常見問題與解答',
    icon: 'circle-question',
    content: `---
description: MaiAgent 平台常見問題與解答
icon: circle-question
---

# 常見問題

## 一般問題

### Q: MaiAgent 是什麼？

A: MaiAgent 是一個企業級 AI 對話平台，提供完整的 AI 助理生命週期管理、知識庫管理、對話平台集成和評估系統。

### Q: 如何開始使用？

A: 請按照以下步驟開始：

1. 登入 MaiAgent 後台
2. 建立您的第一個 AI 助理
3. 設定知識庫
4. 連接對話平台
5. 開始與客戶對話

## 功能相關

### Q: 如何建立知識庫？

A: 您可以透過以下方式建立知識庫：

- **上傳文件**：支援 PDF、Word、Excel 等格式
- **網頁爬蟲**：自動爬取網站內容
- **手動輸入**：直接在編輯器中輸入內容

### Q: 支援哪些對話平台？

A: 目前支援以下平台：

- Website（網站嵌入）
- Line
- WhatsApp
- Telegram
- Instagram
- Messenger
- WeChat
- Teams

## 帳號與權限

### Q: 如何邀請團隊成員？

A: 前往「組織管理」>「成員管理」，點擊「邀請成員」按鈕，輸入對方的 Email 即可發送邀請。

### Q: 如何設定權限？

A: 前往「角色權限管理」，您可以建立自訂角色並分配相應的權限。
`,
    updatedAt: '2026-01-30T09:00:00Z',
    createdAt: '2026-01-30T09:00:00Z',
    order: 1
  }
];

// Mock SUMMARY.md 內容
let mockSummary = {
  content: `# Table of contents

* [更新日誌](README.md)
* [常見問題](faq.md)
`,
  updatedAt: '2026-01-30T10:00:00Z'
};

/**
 * 獲取所有頁面列表
 */
export const getPages = async () => {
  await delay(300);
  return {
    data: mockPages.sort((a, b) => a.order - b.order),
    total: mockPages.length
  };
};

/**
 * 獲取單一頁面
 */
export const getPageById = async (id) => {
  await delay(200);
  const page = mockPages.find(p => p.id === id);
  if (!page) {
    throw new Error('頁面不存在');
  }
  return page;
};

/**
 * 建立新頁面
 */
export const createPage = async (pageData) => {
  await delay(400);

  const newPage = {
    id: `page-${Date.now()}`,
    title: pageData.title,
    path: pageData.path || `${pageData.title.toLowerCase().replace(/\s+/g, '-')}.md`,
    description: pageData.description || '',
    icon: pageData.icon || 'file-lines',
    content: pageData.content || `---
description: ${pageData.description || ''}
icon: ${pageData.icon || 'file-lines'}
---

# ${pageData.title}

在此輸入內容...
`,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    order: mockPages.length
  };

  mockPages.push(newPage);

  // 更新 SUMMARY
  updateSummaryContent();

  return newPage;
};

/**
 * 更新頁面
 */
export const updatePage = async (id, pageData) => {
  await delay(300);

  const index = mockPages.findIndex(p => p.id === id);
  if (index === -1) {
    throw new Error('頁面不存在');
  }

  mockPages[index] = {
    ...mockPages[index],
    ...pageData,
    updatedAt: new Date().toISOString()
  };

  // 更新 SUMMARY
  updateSummaryContent();

  return mockPages[index];
};

/**
 * 刪除頁面
 */
export const deletePage = async (id) => {
  await delay(300);

  const index = mockPages.findIndex(p => p.id === id);
  if (index === -1) {
    throw new Error('頁面不存在');
  }

  // 不允許刪除首頁
  if (mockPages[index].path === 'README.md') {
    throw new Error('無法刪除首頁');
  }

  mockPages.splice(index, 1);

  // 重新排序
  mockPages.forEach((page, i) => {
    page.order = i;
  });

  // 更新 SUMMARY
  updateSummaryContent();

  return { success: true };
};

/**
 * 更新頁面排序
 */
export const reorderPages = async (orderedIds) => {
  await delay(200);

  orderedIds.forEach((id, index) => {
    const page = mockPages.find(p => p.id === id);
    if (page) {
      page.order = index;
    }
  });

  // 更新 SUMMARY
  updateSummaryContent();

  return { success: true };
};

/**
 * 獲取 SUMMARY.md 內容
 */
export const getSummary = async () => {
  await delay(200);
  return mockSummary;
};

/**
 * 內部函數：更新 SUMMARY 內容
 */
const updateSummaryContent = () => {
  const sortedPages = mockPages.sort((a, b) => a.order - b.order);
  const lines = ['# Table of contents', ''];

  sortedPages.forEach(page => {
    lines.push(`* [${page.title}](${page.path})`);
  });

  mockSummary = {
    content: lines.join('\n') + '\n',
    updatedAt: new Date().toISOString()
  };
};

/**
 * 解析 Markdown Front Matter
 */
export const parseFrontMatter = (content) => {
  const frontMatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontMatterRegex);

  if (!match) {
    return { frontMatter: {}, body: content };
  }

  const frontMatterStr = match[1];
  const body = match[2];

  // 簡單解析 YAML front matter
  const frontMatter = {};
  frontMatterStr.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();
      frontMatter[key] = value;
    }
  });

  return { frontMatter, body };
};

/**
 * 預覽 Markdown（簡單轉換為 HTML）
 * 注意：這是簡化版本，實際應使用 marked 或 remark 等庫
 */
export const previewMarkdown = async (content) => {
  await delay(100);

  // 移除 front matter
  const { body } = parseFrontMatter(content);

  let html = body
    // 標題
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-medium mt-4 mb-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-6 mb-3">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')
    // 粗體
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    // 斜體
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    // 行內程式碼
    .replace(/`([^`]+)`/gim, '<code class="bg-gray-100 px-1 rounded text-sm">$1</code>')
    // 分隔線
    .replace(/^---$/gim, '<hr class="my-4 border-gray-200" />')
    // 無序列表
    .replace(/^\* (.*$)/gim, '<li class="ml-4">$1</li>')
    .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
    // 有序列表
    .replace(/^\d+\. (.*$)/gim, '<li class="ml-4 list-decimal">$1</li>')
    // 段落
    .replace(/\n\n/g, '</p><p class="mb-3">')
    // 換行
    .replace(/\n/g, '<br />');

  // 包裝列表
  html = html.replace(/(<li.*<\/li>)+/g, (match) => {
    if (match.includes('list-decimal')) {
      return `<ol class="list-decimal ml-6 mb-3">${match}</ol>`;
    }
    return `<ul class="list-disc ml-6 mb-3">${match}</ul>`;
  });

  return `<div class="prose max-w-none"><p class="mb-3">${html}</p></div>`;
};

export default {
  getPages,
  getPageById,
  createPage,
  updatePage,
  deletePage,
  reorderPages,
  getSummary,
  parseFrontMatter,
  previewMarkdown
};
