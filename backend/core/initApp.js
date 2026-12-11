// UI 初期化とデフォルト適用を担当するモジュール
// ---------------- Imports ----------------
// Calculate
import { setElementValue, compute } from "../calculate/compute-handler.js";

// Update UI
import { updateAgentInfo } from "../../frontend/src/pages/agent.js";
import { updateEnemyInfo } from "../../frontend/src/pages/enemy.js";
import { updateAnomalyCorr, updateWeakRange, updateAttrMatchPct, updateLevelCorrect, updateLevelCoefficient, refreshSheerField, refreshAttackField } from "../../frontend/src/pages/derived.js";
import { updateVisibilityByMode } from "../../frontend/src/pages/mode.js";
import { updateBreakControls } from "../../frontend/src/pages/break.js";

// Generate UI
import { createCustomSelect } from "../../frontend/src/pages/custom-select.js";
import { getLangOptions, getAgentOptions, getEnemyOptions, getAttrOptions, getRangeOptions, getMatchOptions } from "../../frontend/src/pages/generate-options.js";
import { createStrapLine, createStrapPhysics } from "../../frontend/src/features/strap-physics.js";

// Data / Config
import { i18nDict, selects, state } from "../constants/state.js";
import { selectMapping, fields, toggleMapping } from "../constants/config-form.js";
import { defaultParams, defaultSelects, defaultToggles } from "../constants/default.js";
import { featureFlags } from "./feature-flags.js";

// DOM
import { $, q, qa } from "../utils/dom-helpers.js";
import { bindCustomSelectEvents } from "../events/bind-events.js";
import { getDocumentCenter, toWrapperCoords } from "../utils/coords.js";

// ---------------- Apply Defaults ----------------
/**
 * UI の各フィールドにデフォルト値を適用する
 * @param {boolean} force - true の場合は既存値を上書き
 */
export function applyDefaults(force = false) {
  // 入力フィールドにデフォルト値を適用
  fields.forEach(key => {
    const el = $(key);
    if (!el) return;

    const shouldApply = force || el.value === "" || el.value == null;
    if (shouldApply) {
      setElementValue(el, defaultParams[key]);
    }
  });

  // UI 更新
  updateVisibilityByMode();
  updateAgentInfo(i18nDict);
  updateEnemyInfo(i18nDict);
  updateLevelCorrect();
  updateLevelCoefficient();
  updateAnomalyCorr();
  updateWeakRange();
  updateAttrMatchPct();
  updateBreakControls();
  refreshAttackField();
  refreshSheerField();
}

export function applyBetaVisibility() {
  document.body.classList.toggle("beta-mode", featureFlags.beta);
}

/** Custom Select を生成し、アプリ内データストアに ID をセットします。 */
export function initCustomSelects() {
  selects.selectLang = createCustomSelect($("selectLang"), getLangOptions());
  selects.selectAgent = createCustomSelect($("selectAgent"), getAgentOptions());
  selects.selectEnemy = createCustomSelect($("selectEnemy"), getEnemyOptions());
  selects.selectAttr = createCustomSelect($("selectAttr"), getAttrOptions());
  selects.selectRange = createCustomSelect($("selectRange"), getRangeOptions());
  selects.selectMatch = createCustomSelect($("selectMatch"), getMatchOptions());

  // イベント登録
  Object.values(selects).forEach(bindCustomSelectEvents);
}

/** 物理ストラップを生成します。 */
export function initStrapPhysics() {
  const anchor = $("strapAnchor");
  const icon = $("strapIcon");

  if (!anchor || !icon) return;

  const grid = q(".grid.grid-enemy");
  const mount = q(".strap-mount", grid);
  if (!mount) return;

  const wrapper = anchor.parentElement;

  // mount → wrapper 内座標へ変換
  const mountCenter = getDocumentCenter(mount);
  const wrapperRect = wrapper.getBoundingClientRect();
  const wrapperDocX = wrapperRect.left + window.scrollX;
  const wrapperDocY = wrapperRect.top + window.scrollY;

  const anchorX = mountCenter.x - wrapperDocX;
  const anchorY = mountCenter.y - wrapperDocY;

  anchor.style.left = `${anchorX}px`;
  anchor.style.top = `${anchorY}px`;

  const line = createStrapLine(anchor, icon, wrapper);
  const strap = createStrapPhysics(icon, {
    anchorEl: anchor,
    length: 80,         // 線の長さ
    gravity: 0.003,
    damping: 0.992,
    initialAngle: 0.2,
    lineEl: line.el,
    onUpdate: ({ x, y, angle }) => {
      const local = toWrapperCoords(wrapper, x, y);     
      line.updateWithPoint(local.x, local.y);
    }
  });

  return { strap, wrapper, anchor, icon, line };
}

let strapState = null;

export function setupStrap() {
  if (strapState?.strap?.destroy) {
    strapState.strap.destroy();
  }
  strapState = initStrapPhysics();
  return strapState;
}

// ★ ResizeObserver（レイアウト変化を監視）
const grid = q(".grid.grid-enemy");
const ro = new ResizeObserver(() => {
  window.strapState = setupStrap();
});
ro.observe(grid);

// ---------------- Reset All ----------------
/** 全フィールドを defaultSelects にリセットし、UI を再構築します。 */
export function resetAll() {
  // --- Reset custom selects ---
  Object.entries(selectMapping).forEach(([key, map]) => {
    if (key === "lang") return; // 言語は維持

    const defaultValue = defaultSelects[key];
    if (defaultValue !== undefined) {
      selects[map.id]?.setValue(defaultValue);
      state[map.state] = defaultValue;
    }
  });

  // --- Reset toggles ---
  Object.entries(toggleMapping).forEach(([key, map]) => {
    const defaultValue = defaultToggles[key];
    if (defaultValue !== undefined) {
      const el = $(map.id);
      if (el) {
        el.checked = defaultValue;
        state[map.state] = defaultValue;
      }
    }
  });

  applyDefaults(true);
  compute();
}

// ---------------- Last Modified ----------------
/** ページの最終更新日を表示する */
export function loadLastModified() {
  const el = $("lastModified");
  if (!el) return;

  const d = new Date(document.lastModified);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  el.textContent = `${y}/${m}/${day}`;
}
