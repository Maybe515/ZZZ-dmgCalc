// アプリケーションのエントリーポイント
// ---------------- CSS ----------------
import { loadCssFiles } from "./load-css.js";

// ---------------- feature flag ----------------
import { loadFeatureFlags } from "../../backend/core/feature-flags.js";

// ---------------- Data ----------------
import { loadAllJson, loadLanguage } from "../../backend/data/load-json.js";
import { loadFromLocalStorage } from "../../backend/data/local-storage.js";

// ---------------- UI ----------------
import { applyDefaults, applyBetaVisibility, initCustomSelects, initStrapPhysics, loadLastModified, setupStrap } from "../../backend/core/initApp.js";
import { bindDetailsEvents, bindEvents, bindStrapEvents } from "../../backend/events/bind-events.js";
import { initResultFixedObserver } from "./pages/result-fixed.js";

// ---------------- Compute ----------------
import { compute } from "../../backend/calculate/compute-handler.js";

// ---------------- DOM helper ----------------
import { al } from "../../backend/utils/dom-helpers.js";


// --- load flag ---
loadFeatureFlags();         // フラグ読み込み

// --- Load file ---
loadCssFiles();             // CSS読み込み
await loadAllJson();        // JSONデータロード

// --- Set Events ---
bindEvents();               // イベントバインド
bindDetailsEvents();        // Details 開閉アニメーション

// --- Initialize UI ---
loadLastModified();         // 最終更新日表示
applyBetaVisibility();      // βモード表示

// --- Initialize UX ---
initResultFixedObserver();  // Result 固定表示（モバイル用）

/** アプリケーションを初期化します。 */
async function initApp() {
  // --- Populate UI ---
  initCustomSelects();        // カスタムセレクトを生成する
  
  // --- Load data ---
  loadFromLocalStorage();     // 保存データ復元
  await loadLanguage();       // 言語ロード
  
  // --- Initialize UI ---
  applyDefaults();            // UI 初期値適用 (ロード後に実施)
  
  // レイアウトが確定してから処理
  requestAnimationFrame(() => {
    const strapState = setupStrap();    // 物理ストラップを生成する
    if (strapState) bindStrapEvents();  // イベント設定
    window.strapState = strapState;
  });

  compute();                  // 初回計算
}

// DOM 準備後に実行
document.readyState === "loading" ? al("DOMContentLoaded", initApp) : initApp();

// ハッシュが更新されたらページをリロードする
al("hashchange", () => {
  location.reload();
}, window);