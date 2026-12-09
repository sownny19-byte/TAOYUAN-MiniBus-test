// ============================================================================
// 桃小巴控管系統 - Firebase 雲端設定檔
// ============================================================================
// 請至 Firebase Console (https://console.firebase.google.com/)
// 建立專案並新增「Web 應用程式」後，將 firebaseConfig 內的設定值填入下方。
// 若尚未設定（保留 YOUR_... 佔位字串或空值），系統會自動以「本機模式 (localStorage)」運作，
// 方便先行離線測試，填入後重新整理網頁即可自動切換為「Firebase 雲端同步模式」。
// ============================================================================

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyB4rvCIPbh_MV0nm9ti8IPPVgr9LcksR_M",
  authDomain: "Ytaoyuan-minibus.firebaseapp.com",
  projectId: "taoyuan-minibus",
  storageBucket: "taoyuan-minibus.firebasestorage.app",
  messagingSenderId: "Y11385167544",
  appId: "1:11385167544:web:e179576deada01d2fdde4d"
};

// Cloud Firestore 儲存集合名稱（可視需要修改）
window.FIREBASE_COLLECTION = "taoyuan_minibus_v4";
