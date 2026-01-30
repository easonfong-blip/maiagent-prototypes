import { useState, useEffect, useCallback } from 'react';
import {
  FileText,
  Plus,
  Save,
  Eye,
  Edit3,
  Trash2,
  ChevronRight,
  Book,
  Settings,
  Download,
  RefreshCw,
  AlertCircle,
  Check,
  X
} from 'lucide-react';
import { toast } from 'react-toastify';
import {
  getPages,
  getPageById,
  createPage,
  updatePage,
  deletePage,
  previewMarkdown,
  getSummary
} from '../services/gitbookApi';

/**
 * GitBook 內容管理介面
 *
 * 功能：
 * - 目錄視覺化
 * - 頁面列表管理
 * - Markdown 編輯器
 * - 即時預覽
 */
export default function GitBookManager() {
  // 頁面列表
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  // 當前選中的頁面
  const [selectedPage, setSelectedPage] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  // 編輯模式 vs 預覽模式
  const [viewMode, setViewMode] = useState('edit'); // 'edit' | 'preview'
  const [previewHtml, setPreviewHtml] = useState('');

  // 新增頁面 Modal
  const [showNewPageModal, setShowNewPageModal] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageDescription, setNewPageDescription] = useState('');

  // 頁面設定
  const [pageSettings, setPageSettings] = useState({
    title: '',
    path: '',
    description: '',
    icon: ''
  });

  // 刪除確認
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // 載入頁面列表
  const loadPages = useCallback(async () => {
    try {
      setLoading(true);
      const result = await getPages();
      setPages(result.data);

      // 如果沒有選中頁面，選擇第一個
      if (!selectedPage && result.data.length > 0) {
        await selectPage(result.data[0]);
      }
    } catch (error) {
      toast.error('載入頁面列表失敗');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [selectedPage]);

  // 選擇頁面
  const selectPage = async (page) => {
    // 如果有未儲存的變更，提示
    if (hasChanges) {
      const confirm = window.confirm('您有未儲存的變更，確定要切換頁面嗎？');
      if (!confirm) return;
    }

    try {
      const fullPage = await getPageById(page.id);
      setSelectedPage(fullPage);
      setEditContent(fullPage.content);
      setPageSettings({
        title: fullPage.title,
        path: fullPage.path,
        description: fullPage.description || '',
        icon: fullPage.icon || ''
      });
      setHasChanges(false);
      setViewMode('edit');
    } catch (error) {
      toast.error('載入頁面失敗');
    }
  };

  // 處理內容變更
  const handleContentChange = (e) => {
    setEditContent(e.target.value);
    setHasChanges(true);
  };

  // 處理設定變更
  const handleSettingChange = (key, value) => {
    setPageSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  // 儲存頁面
  const savePage = async () => {
    if (!selectedPage) return;

    try {
      await updatePage(selectedPage.id, {
        ...pageSettings,
        content: editContent
      });
      toast.success('儲存成功');
      setHasChanges(false);
      loadPages();
    } catch (error) {
      toast.error('儲存失敗');
    }
  };

  // 新增頁面
  const handleCreatePage = async () => {
    if (!newPageTitle.trim()) {
      toast.error('請輸入頁面標題');
      return;
    }

    try {
      const newPage = await createPage({
        title: newPageTitle,
        description: newPageDescription
      });
      toast.success('頁面建立成功');
      setShowNewPageModal(false);
      setNewPageTitle('');
      setNewPageDescription('');
      await loadPages();
      await selectPage(newPage);
    } catch (error) {
      toast.error('建立頁面失敗');
    }
  };

  // 刪除頁面
  const handleDeletePage = async (pageId) => {
    try {
      await deletePage(pageId);
      toast.success('頁面已刪除');
      setDeleteConfirm(null);

      // 如果刪除的是當前頁面，選擇第一個頁面
      if (selectedPage?.id === pageId) {
        setSelectedPage(null);
      }
      loadPages();
    } catch (error) {
      toast.error(error.message || '刪除失敗');
    }
  };

  // 切換到預覽模式
  const switchToPreview = async () => {
    try {
      const html = await previewMarkdown(editContent);
      setPreviewHtml(html);
      setViewMode('preview');
    } catch (error) {
      toast.error('預覽生成失敗');
    }
  };

  // 初始載入
  useEffect(() => {
    loadPages();
  }, []);

  // 快捷鍵：Ctrl+S 儲存
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (hasChanges) {
          savePage();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasChanges, selectedPage, editContent, pageSettings]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Book className="text-blue-500" size={24} />
          <div>
            <h1 className="text-xl font-semibold text-gray-900">GitBook 內容管理</h1>
            <p className="text-sm text-gray-500">管理您的文件內容和目錄結構</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowNewPageModal(true)}
            className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            新增頁面
          </button>
          <button
            onClick={savePage}
            disabled={!hasChanges}
            className={`h-10 px-4 font-medium rounded-md transition-colors flex items-center gap-2 ${
              hasChanges
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Save size={18} />
            儲存
            {hasChanges && <span className="text-xs">(Ctrl+S)</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - 目錄結構 */}
        <div className="w-64 border-r border-gray-200 bg-gray-50 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FileText size={16} />
              目錄結構
            </h2>
          </div>

          {/* 頁面列表 */}
          <div className="flex-1 overflow-y-auto p-2">
            {loading ? (
              <div className="text-center py-8">
                <RefreshCw className="animate-spin mx-auto mb-2 text-gray-400" size={24} />
                <p className="text-sm text-gray-500">載入中...</p>
              </div>
            ) : (
              <div className="space-y-1">
                {pages.map((page) => (
                  <div
                    key={page.id}
                    className={`group flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-colors ${
                      selectedPage?.id === page.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                    onClick={() => selectPage(page)}
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <FileText size={16} className="flex-shrink-0" />
                      <span className="text-sm truncate">{page.title}</span>
                      {selectedPage?.id === page.id && hasChanges && (
                        <span className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0" />
                      )}
                    </div>
                    {page.path !== 'README.md' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteConfirm(page.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded transition-opacity"
                      >
                        <Trash2 size={14} className="text-red-500" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 新增頁面按鈕 */}
          <div className="p-3 border-t border-gray-200">
            <button
              onClick={() => setShowNewPageModal(true)}
              className="w-full h-9 px-3 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              新增頁面
            </button>
          </div>
        </div>

        {/* Middle - 編輯器/預覽 */}
        <div className="flex-1 flex flex-col min-w-0">
          {selectedPage ? (
            <>
              {/* 編輯器 Header */}
              <div className="px-4 py-3 border-b border-gray-200 bg-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{selectedPage.path}</span>
                  {hasChanges && (
                    <span className="px-2 py-0.5 text-xs bg-orange-100 text-orange-600 rounded">
                      未儲存
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 bg-gray-100 rounded-md p-1">
                  <button
                    onClick={() => setViewMode('edit')}
                    className={`px-3 py-1.5 text-sm rounded transition-colors flex items-center gap-1 ${
                      viewMode === 'edit'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Edit3 size={14} />
                    編輯
                  </button>
                  <button
                    onClick={switchToPreview}
                    className={`px-3 py-1.5 text-sm rounded transition-colors flex items-center gap-1 ${
                      viewMode === 'preview'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Eye size={14} />
                    預覽
                  </button>
                </div>
              </div>

              {/* 編輯器內容 */}
              <div className="flex-1 flex overflow-hidden">
                {viewMode === 'edit' ? (
                  <textarea
                    value={editContent}
                    onChange={handleContentChange}
                    className="flex-1 p-4 font-mono text-sm resize-none focus:outline-none border-r border-gray-200"
                    placeholder="在此輸入 Markdown 內容..."
                  />
                ) : (
                  <div
                    className="flex-1 p-6 overflow-y-auto bg-white"
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                  />
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <FileText className="mx-auto mb-4 text-gray-300" size={64} />
                <p className="text-gray-500 mb-4">請選擇一個頁面開始編輯</p>
                <button
                  onClick={() => setShowNewPageModal(true)}
                  className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors flex items-center gap-2 mx-auto"
                >
                  <Plus size={18} />
                  建立新頁面
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - 頁面設定 */}
        {selectedPage && (
          <div className="w-72 border-l border-gray-200 bg-gray-50 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Settings size={16} />
                頁面設定
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* 標題 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  標題
                </label>
                <input
                  type="text"
                  value={pageSettings.title}
                  onChange={(e) => handleSettingChange('title', e.target.value)}
                  className="w-full h-10 px-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                />
              </div>

              {/* 路徑 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  檔案路徑
                </label>
                <input
                  type="text"
                  value={pageSettings.path}
                  onChange={(e) => handleSettingChange('path', e.target.value)}
                  className="w-full h-10 px-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm font-mono"
                  disabled={selectedPage.path === 'README.md'}
                />
                {selectedPage.path === 'README.md' && (
                  <p className="mt-1 text-xs text-gray-500">首頁路徑不可修改</p>
                )}
              </div>

              {/* 描述 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  描述
                </label>
                <textarea
                  value={pageSettings.description}
                  onChange={(e) => handleSettingChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm resize-none"
                  placeholder="頁面描述..."
                />
              </div>

              {/* 圖示 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  圖示
                </label>
                <input
                  type="text"
                  value={pageSettings.icon}
                  onChange={(e) => handleSettingChange('icon', e.target.value)}
                  className="w-full h-10 px-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                  placeholder="例如：clock-rotate-left"
                />
                <p className="mt-1 text-xs text-gray-500">
                  使用 Font Awesome 圖示名稱
                </p>
              </div>

              {/* 頁面資訊 */}
              <div className="pt-4 border-t border-gray-200">
                <h3 className="text-sm font-medium text-gray-700 mb-2">頁面資訊</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>建立時間</span>
                    <span>{new Date(selectedPage.createdAt).toLocaleDateString('zh-TW')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>更新時間</span>
                    <span>{new Date(selectedPage.updatedAt).toLocaleDateString('zh-TW')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 新增頁面 Modal */}
      {showNewPageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">新增頁面</h3>
              <button
                onClick={() => setShowNewPageModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  頁面標題 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newPageTitle}
                  onChange={(e) => setNewPageTitle(e.target.value)}
                  className="w-full h-10 px-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                  placeholder="例如：常見問題"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  描述
                </label>
                <textarea
                  value={newPageDescription}
                  onChange={(e) => setNewPageDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                  placeholder="頁面的簡短描述..."
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowNewPageModal(false)}
                className="h-10 px-4 bg-white hover:bg-gray-50 text-gray-700 font-medium border border-gray-300 rounded-md transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleCreatePage}
                className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors"
              >
                建立
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 刪除確認 Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm mx-4">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <AlertCircle className="text-red-500" size={20} />
                確認刪除
              </h3>
            </div>
            <div className="px-6 py-4">
              <p className="text-gray-600">
                確定要刪除此頁面嗎？此操作無法復原。
              </p>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="h-10 px-4 bg-white hover:bg-gray-50 text-gray-700 font-medium border border-gray-300 rounded-md transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => handleDeletePage(deleteConfirm)}
                className="h-10 px-4 bg-red-500 hover:bg-red-600 text-white font-medium rounded-md transition-colors"
              >
                刪除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
