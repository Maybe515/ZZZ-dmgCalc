// モード切り替えによる UI 更新をするモジュール
import { qa, q } from "../../../backend/utils/dom-helpers.js";

const DEFAULT_MODE = "mode-normal";

/**
 * 現在選択されている計算モード（normal / anomaly）を返します。
 * @returns {string} "mode-normal" | "mode-anomaly"
 */
export function getCalcMode() {
  const selected = q('input[name="calcMode"]:checked');
  return selected?.value || DEFAULT_MODE;
}

/** 計算モード切り替えによる UI 更新をします。 */
export function updateVisibilityByMode() {
  const mode = getCalcMode();

  const toggleClasses = [
    { selector: ".is-disabled-normal", condition: mode === "mode-normal" },
    { selector: ".is-disabled-anomaly", condition: mode === "mode-anomaly" }
  ];

  toggleClasses.forEach(({ selector, condition }) =>
    qa(selector).forEach(el => el.classList.toggle("is-disabled", condition))
  );

  qa(".is-hidden-anomaly").forEach(el => {
    el.style.display = mode === "mode-anomaly" ? "none" : "";
  });

  document.body.dataset.mode = mode;
}
