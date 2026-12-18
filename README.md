# Bootstrap 5 教學講義

完整學習 Bootstrap 5.3.9 的中文整理筆記，適合課堂教學與自學參考。

## 課程資訊

- **框架版本**：Bootstrap 5.3.9
- **語言**：繁體中文
- **主題數量**：10 個單元
- **課程**：前端網頁排版編輯

## 講義目錄

| 單元 | 主題 | 內容摘要 |
|------|------|----------|
| 01 | 快速開始 | CDN 引入方式、HTML 完整模板、Mobile-First 概念、Reboot 重置樣式 |
| 02 | 網格系統 | 12 欄 Flexbox 網格、6 個斷點、等寬欄、巢狀網格、row-cols 快速語法 |
| 03 | 版面配置 | 容器種類、間距 Gutters、欄位偏移 Offset、欄位排序、對齊方式 |
| 04 | 文字排版 | 標題、展示型標題、引導段落、行內元素、文字工具類別、清單 |
| 05 | 色彩系統 | 語義化色彩、文字/背景/邊框顏色、CSS 變數、漸層、深色模式 |
| 06 | 按鈕與表單 | 按鈕樣式、外框按鈕、表單控制項、核取、輸入群組、浮動標籤、驗證 |
| 07 | 導覽元件 | 響應式導覽列、Nav 標籤、Tabs/Pills、麵包屑、分頁 |
| 08 | 內容元件 | 卡片、手風琴、清單群組、徽章、進度列、佔位符、旋轉圖示 |
| 09 | 互動元件 | Modal、Offcanvas、Dropdown、Collapse、Toast、Alert、Tooltip、Popover |
| 10 | 工具類別 | 間距、顯示、Flex、浮動、定位、尺寸、溢出、可見性等工具類別 |

## 檔案結構

```
bootstrap5/
├── index.html                  # 目錄首頁
├── 01-getting-started.html     # 快速開始
├── 02-grid-system.html         # 網格系統
├── 03-layout.html              # 版面配置
├── 04-typography.html          # 文字排版
├── 05-colors.html              # 色彩系統
├── 06-buttons-forms.html       # 按鈕與表單
├── 07-nav-components.html      # 導覽元件
├── 08-content-components.html  # 內容元件
├── 09-interactive.html         # 互動元件
├── 10-utilities.html           # 工具類別
├── styles.css                  # 自訂樣式
└── README.md                   # 本說明文件
```

## CDN 快速引入

在 `<head>` 中引入 CSS，在 `</body>` 前引入 JS Bundle（已含 Popper.js）：

```html
<!-- Bootstrap 5.3.9 CSS -->
<link rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">

<!-- Bootstrap Icons -->
<link rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

<!-- Bootstrap 5.3.9 JS Bundle（含 Popper.js） -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"></script>
```

## Bootstrap 5 核心特色

- **Mobile First**：從小螢幕出發，逐步擴展到大螢幕的響應式設計哲學
- **Flexbox 網格**：12 欄彈性網格系統，6 個響應式斷點，排版自由度高
- **豐富元件**：30+ 個即用元件，按鈕、表單、導覽列、Modal 等
- **工具類別**：大量 Utility Class，不寫 CSS 就能快速調整樣式
- **無 jQuery 依賴**：Bootstrap 5 移除 jQuery，改以原生 JavaScript 實作

## 參考資料

- [Bootstrap 官方文件](https://getbootstrap.com/docs/5.3/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
