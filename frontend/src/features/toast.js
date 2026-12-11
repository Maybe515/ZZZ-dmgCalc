// トースト通知の表示制御をするモジュール
import { i18nDict } from "../../../backend/constants/state.js";
import { $ } from "../../../backend/utils/dom-helpers.js";

const TOAST_DURATION = 1500; // 表示時間（ms）
let hideTimer = null;

/** トーストを表示します。 */
export function showToast(key) {
  const toast = $("toast");
  if (!toast) return;

  // i18n のキーをセット
  const i18nKey = `toast.${key}`;
  toast.dataset.i18n = i18nKey;

  // 連続表示時にタイマーをリセット
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = null;
  }

  // i18n の反映
  toast.textContent = i18nDict[i18nKey] ?? key;
  
  toast.classList.add("show");

  hideTimer = setTimeout(() => {
    toast.classList.remove("show");
    hideTimer = null;
  }, TOAST_DURATION);
}
