// UI のイベントバインドを担当するモジュール
// ---------------- Imports ----------------
// Calculate
import { compute } from "../calculate/compute-handler.js";

// Data loading
import { loadLanguage } from "../data/load-json.js";

// UI updates
import { updateAgentInfo } from "../../frontend/src/pages/agent.js";
import { updateEnemyInfo } from "../../frontend/src/pages/enemy.js";
import { updateSelectMatch } from "../../frontend/src/pages/match.js";
import { updateLevelCorrect, updateLevelCoefficient, updateAnomalyCorr, updateWeakRange, updateAttrMatchPct, refreshSheerField, refreshAttackField } from "../../frontend/src/pages/derived.js";
import { updateVisibilityByMode } from "../../frontend/src/pages/mode.js";
import { updateBreakControls } from "../../frontend/src/pages/break.js";

// Popup
import { openPopup, closePopup } from "../../frontend/src/features/popup.js";

// Toast
import { showToast } from "../../frontend/src/features/toast.js";
import { getCopyResult } from "../../frontend/src/features/copy.js";

// Init helpers
import { resetAll, setupStrap } from "../core/initApp.js";

// Data
import { i18nDict, helpTexts, state, agents, selects } from "../constants/state.js";
import { fields } from "../constants/config-form.js";

// DOM helpers
import { $, al, q, qa, sa } from "../utils/dom-helpers.js";
import { getDocumentCenter, toWrapperCoords } from "../utils/coords.js";

// ---------------- Helper: bind change event ----------------
/**
 * セレクト系のイベントを統一的にバインドします。
 * handler → compute の順で実行されます。
 */
function bindChange(id, handler) {
  const el = $(id);
  if (!el) return;

  al("change", () => {
    handler();
    compute();
  }, el);
}

// ---------------- Main binding ----------------
/** イベントをバインドします。 */
export function bindEvents() {
  // 入力フィールド（input / change）
  ["input", "change"].forEach(type => {
    fields.forEach(id => al(type, compute, $(id)));
  });

  // ---------------- Custom Selects ----------------
  qa(".custom-select").forEach(root => {
    al("select:change", async e => {
      const { id, value } = e.detail;

      switch (id) {
        case "selectLang":
          sa("lang", value || "jp");
          state.lang = value;
          await loadLanguage();
          updateAgentInfo(i18nDict);
          updateEnemyInfo(i18nDict);
          break;

        case "selectAgent":
          state.agentId = value;
          updateAgentInfo(i18nDict);
          updateSelectMatch();
          refreshAttackField();
          refreshSheerField();

          // エージェントの属性を selectAttr に反映
          const attrId = agents[value] ? agents[value].attributeId : "";
          selects.selectAttr.setValue(attrId);
          break;

        case "selectEnemy":
          state.enemyId = value;
          updateEnemyInfo(i18nDict);
          updateSelectMatch();
          break;

        case "selectAttr":
          state.attrId = value;
          updateAnomalyCorr();
          break;

        case "selectRange":
          state.range = value;
          updateWeakRange();
          break;

        case "selectMatch":
          state.match = value;
          updateAttrMatchPct();
          break;
      }

      await loadLanguage();
      compute();
    }, root);
  });

  // ---------------- Mode ----------------
  qa('input[name="calcMode"]').forEach(el =>
    al("change", () => {
      updateVisibilityByMode();
      compute();
    }, el)
  );

  // ---------------- Input ----------------
  bindChange("agentLevel", updateLevelCorrect);
  bindChange("agentLevel", updateLevelCoefficient);

  // ---------------- Toggle ----------------
  const toggleBreak = $("toggleBreak");
  al("change", () => {
    if (toggleBreak.checked) toggleMiasma.checked = false;

    updateBreakControls();
    compute();
  }, toggleBreak);

  const toggleMiasma = $("toggleMiasma");
  al("change", () => {
    if (toggleMiasma.checked) toggleBreak.checked = false;

    updateBreakControls();
    compute();
  }, toggleMiasma);

  // ---------------- Button ----------------
  const btnReset = $("btnReset");
  al("click", e => {
    e.preventDefault();
    resetAll();
  }, btnReset);

  // ---------------- Popup ----------------
  const popup = $("infoPopup");
  qa(".info-btn").forEach(btn => {
    al("click", () => {
      const key = btn.dataset.key;
      const info = helpTexts[key];
      if (!info) return;

      const popupText = $("popupText");
      popupText.innerHTML = info.text.join("<br>");
      openPopup(popup);
    }, btn);
  });

  qa("[data-close]").forEach(el => {
    al("click", () => closePopup(popup), el);
  }, popup);

  // ---------------- Toast ----------------
  al("click", async e => {
    const btn = e.target.closest(".copy-icon");
    if (!btn) return;

    const text = getCopyResult(btn);
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      showToast("success");
    } catch (err) {
      console.error("コピーに失敗:", err);
      showToast("error"); // エラー時も通知は出す
    }
  });

  // ---------------- Result ----------------
  const wrapper = $("resultFixedWrapper");
  const tab = $("resultFixedTab");

  al("click", () => {
    wrapper.classList.toggle("is-visible");
  }, tab);
}

/** Details のイベントをバインドします。 */
export function bindDetailsEvents() {
  const ANIMATION_DURATION = 400;     // CSS のアニメーション時間と合わせる
  const details = q("details");
  const summary = q("summary");
  const detailsList = qa("details");

  detailsList.forEach(details => {
    const summary = q("summary", details);
    if (!summary) return;

    al("click", e => {
      if (!details.open) return;

      // デフォルトの即閉じを止める
      e.preventDefault();

      // アニメーション開始
      details.classList.add("is-closing");

      // アニメーション終了後に閉じる
      setTimeout(() => {
        details.classList.remove("is-closing");
        details.removeAttribute("open");
      }, ANIMATION_DURATION);
    }, summary);
  });
}

/** Custom Select のイベントをバインドします。 */
export function bindCustomSelectEvents(select) {
  const { root, display, list, items, updateDisplay, id } = select;

  // アイテム選択
  items.forEach(item => {
    al("click", () => {
      const value = item.dataset.value;
      updateDisplay(value);

      display.classList.remove("open");
      list.classList.remove("open");

      root.dispatchEvent(
        new CustomEvent("select:change", {
          detail: { id, value }
        })
      );
    }, item);
  });

  // 開閉
  al("click", () => {
    const isOpen = list.classList.toggle("open");
    display.classList.toggle("open", isOpen);
  }, display);

  // 外側クリックで閉じる
  al("click", e => {
    if (!root.contains(e.target)) {
      display.classList.remove("open");
      list.classList.remove("open");
    }
  });
}

/** 物理ストラップ のイベントをバインドします。 */
export function bindStrapEvents() {
  let dragging = false;
  let moved = false;

  const debounce = 150;
  let resizeTimer = null;

  al("click", e => {
    if (moved) {
      e.stopImmediatePropagation();
      e.preventDefault();
      return; // ← ドラッグ後の click を無効化
    }
    window.strapState?.strap?.nudge(0.3);
  }, $("strapIcon"));

  al("dragstart", e => { e.preventDefault(); }, $("strapIcon"));

  al("mousedown", () => {
    dragging = true;
    moved = false;
    window.strapState?.strap?.pause();
  }, $("strapIcon"));

  al("mouseup", () => {
    if (!dragging) return;
    dragging = false;
    window.strapState?.strap?.resume();
  });

  al("mousemove", e => {
    if (!dragging) return;

    const { strap, wrapper, anchor, line } = window.strapState;

    // ★ アンカーの画面上の中心座標を原点にする
    const anchorCenter = getDocumentCenter(anchor);
    const dx = e.pageX - anchorCenter.x;
    const dy = e.pageY - anchorCenter.y;

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;   // ← ドラッグと判定

    const angle = Math.atan2(dx, dy); // 単振り子の角度に合わせる
    const local = toWrapperCoords(wrapper, e.pageX, e.pageY);
    const newLength = line.updateWithPoint(local.x, local.y);

    strap.setLength(newLength);
    strap.setAngle(angle);
  });

  al("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      window.strapState = setupStrap();   // 再初期化のみ
    }, debounce);
  }, window);
}