# 桃小巴控管（TAOYUAN MINIBUS）— GitHub Pages 與 Firebase 雲端設定指南

本專案為純前端靜態網頁架構（`index.html` + `firebase-config.js`），可直接部署至 **GitHub Pages**，並透過 **Firebase Cloud Firestore** 作為跨裝置即時同步的雲端資料庫。

---

## 一、填入 Firebase 設定（API Key）

1. 前往 [Firebase Console](https://console.firebase.google.com/) 建立或開啟您的專案。
2. 在專案總覽頁點擊 **「新增應用程式」→ 選擇「網頁 (`</>`)」**，註冊後取得 `firebaseConfig` 物件。
3. 開啟本專案目錄中的 [`firebase-config.js`](firebase-config.js)，將對應欄位填入：

```javascript
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef..."
};
```

> **提示**：未填入（維持 `YOUR_...` 預設值）時，系統會自動顯示「本機模式」並把資料儲存在瀏覽器 `localStorage`，不影響離線測試與介面操作。

---

## 二、啟用 Cloud Firestore 與安全規則

1. 在 Firebase Console 左側選單選擇 **Build → Firestore Database → 建立資料庫**。
2. 系統會在您指定的集合（預設 `taoyuan_minibus_v4`）中建立與同步以下 4 份文件：
   - `identities`：管理員／主辦機關／客運廠商帳戶與密碼設定
   - `rules`：審查會雙目標評估門檻
   - `routes`：各路線班表時刻、里程與每日各班次載客紀錄
   - `cases`：進入審查會確認名單與多階段紀錄
3. **建議安全設定**：
   - 在 **Firestore 規則（Rules）** 限制僅允許特定集合讀寫（若上線給特定機關/廠商使用，建議後續搭配 Firebase Authentication 驗證）。
   - 在 **Google Cloud Console → API 與服務 → 憑證** 中，替該 `apiKey` 設定 **HTTP 參照網址限制（Website restrictions）**，僅允許您的 GitHub Pages 網域（例如 `https://<username>.github.io/*`）呼叫，防止金鑰被未授權網域濫用。

---

## 三、部署至 GitHub Pages

1. 在 GitHub 建立一個新的 Repository（或推送至現有 Repo）。
2. 將本資料夾所有檔案（`index.html`、`firebase-config.js`、`README.md`）上傳或 `git push` 至 `main` 分支根目錄。
3. 進入 Repository 的 **Settings → Pages**：
   - **Source** 選擇 `Deploy from a branch`
   - **Branch** 選擇 `main` / `/ (root)`，點擊 **Save**。
4. 等待約 1 分鐘後，開啟產生的 `https://<username>.github.io/<repo>/` 網址，確認畫面右上角與登入頁顯示 **「雲端已同步」**，即完成雲端部署！
