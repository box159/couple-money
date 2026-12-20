// Firebase 主控台「專案設定 > 你的應用程式」的 firebaseConfig。
// 這些值本來就會公開在網頁上；擋外人的是 Firestore 安全規則（只允許兩個 Gmail）。
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCYrZ4I_cTJxD1cZyC6OPY3o_A8Dcqw7WQ",
  authDomain: "money-23cd0.firebaseapp.com",
  projectId: "money-23cd0",
  storageBucket: "money-23cd0.firebasestorage.app",
  messagingSenderId: "594487740861",
  appId: "1:594487740861:web:1950a35f61d5679823aad4"
};

// Google Places API (New) 金鑰：只限 https://box159.github.io/* 使用、只開 Places API (New)，每日上限 100 次。
window.PLACES_KEY = "AIzaSyBhCBO-9-FAPHPZZ4NVpSSEmnKub-h9msE";
