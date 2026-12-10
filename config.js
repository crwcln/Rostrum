/* Local development only. On EdgeOne, the officer password is verified at runtime
   by edge-functions/api/officer-auth.js using the OFFICER_PASSWORD env var.
   Firebase config enables automatic cross-device sync (Firestore). */
window.ROSTRUM_CONFIG = window.ROSTRUM_CONFIG || {};
window.ROSTRUM_CONFIG.firebase = window.ROSTRUM_CONFIG.firebase || {
  apiKey: "AIzaSyDDBTyXK053fR-J3pDMpnKyAz7ooOpOFP4",
  authDomain: "rostrum-dc0c7.firebaseapp.com",
  projectId: "rostrum-dc0c7",
  storageBucket: "rostrum-dc0c7.firebasestorage.app",
  messagingSenderId: "786598145648",
  appId: "1:786598145648:web:677d911391b76d07104eb5"
};
window.ROSTRUM_CONFIG.room = window.ROSTRUM_CONFIG.room || 'main';
