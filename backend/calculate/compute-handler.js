// 計算処理の中心ロジックを担当するモジュール
// ---------------- Imports ----------------
// DOM
import { $, setText } from "../utils/dom-helpers.js";

// Mode
import { getCalcMode } from "../../frontend/src/pages/mode.js";

// Storage
import { saveToLocalStorage } from "../data/local-storage.js";

// Config / Data
import { fields } from "../constants/config-form.js";
import { defaultParams } from "../constants/default.js";
import { tableMiasmaBuff, state } from "../constants/state.js";

// Calculation modules
import { computeNormal } from "./compute-normal.js";
import { computeAnomaly } from "./compute-anomaly.js";
import { percent } from "../utils/math-utils.js";
import { formatDigits } from "../utils/formatter.js";
import { isValidSpecialty } from "../utils/validation.js";


// ---------------- Cached DOM ----------------
const toggleBreak = $("toggleBreak");
const toggleMiasma = $("toggleMiasma");

// ---------------- Value Collection ----------------
/** UI の入力値をすべて収集し、数値化して返します。（未入力の場合は defaultParams を使用） */
export function collectValues() {
  return Object.fromEntries(
    fields.map(key => {
      const raw = $(key)?.value;
      const num = Number(raw);
      return [key, Number.isFinite(num) ? num : defaultParams[key]];
    })
  );
}

// ---------------- Main Compute ----------------
/** 計算処理のメイン関数。UI → 計算 → UI → 保存 の流れを担当します。 */
export function compute() {
  const mode = getCalcMode();
  const arrVal = collectValues();
  const enemyId = state.enemyId;
  const miasmaBuff = tableMiasmaBuff[enemyId] ?? { defUp: 80, dmgCut: 25 };

  const digits = Math.max(0, Math.min(6, arrVal.digits));

  const validSpecialty = isValidSpecialty("rupture");
  const base = (validSpecialty ? arrVal.sheerForce : arrVal.atk);

  // --- Bonus multipliers ---
  const totalBonus = validSpecialty ?
    1 +
    percent.toFrac(arrVal.attrBonusPct) +
    percent.toFrac(arrVal.dmgBonusPct) +
    percent.toFrac(arrVal.dmgBonusPtPct) +
    percent.toFrac(arrVal.sheerForceDmgBonusPct)
    : 1 +
    percent.toFrac(arrVal.attrBonusPct) +
    percent.toFrac(arrVal.dmgBonusPct) +
    percent.toFrac(arrVal.dmgBonusPtPct);

  const breakBonusMul = toggleBreak?.checked ? percent.toMul(arrVal.breakBonusPct - 100) : 1.0;
  const weakRangeMul = percent.toMul(arrVal.weakRangePct - 100);

  // --- Defense multiplier ---
  const defUpPct = arrVal.defUpPct + (toggleMiasma.checked ? miasmaBuff.defUp : 0);
  const defEff = arrVal.def *
    (1 + percent.toFrac(defUpPct) - percent.toFrac(arrVal.defDownPct));

  const defValid = defEff * (1 - percent.toFrac(arrVal.penRatioPct)) - arrVal.pen;
  const defMul = validSpecialty ? 1 : arrVal.lvCoeff / Math.max(1e-9, arrVal.lvCoeff + Math.max(0, defValid));

  // --- Resist multiplier ---
  const resistMul =
    1 -
    percent.toFrac(arrVal.attrMatchPct) +
    percent.toFrac(arrVal.attrResistDownPct) +
    percent.toFrac(arrVal.attrResistIgnorePct);

  // --- Damage Cut multiplier ---
  const dmgCutMul = toggleMiasma.checked ? percent.toFrac(100 - miasmaBuff.dmgCut) : 1;

  // --- Mode-specific compute ---
  const computeFn = mode === "mode-normal" ? computeNormal : computeAnomaly;

  if (mode === "mode-normal") {
    computeFn(
      arrVal,
      base,
      digits,
      totalBonus,
      breakBonusMul,
      weakRangeMul,
      defMul,
      resistMul,
      dmgCutMul,
      setText
    );
  } else {
    computeFn(
      arrVal,
      base,
      digits,
      totalBonus,
      breakBonusMul,
      defMul,
      resistMul,
      dmgCutMul,
      setText
    );
  }

  // --- Display multipliers ---
  setText("totalBonus", formatDigits(totalBonus, digits + 2));
  setText("defMul", formatDigits(defMul, digits + 2));
  setText("resistMul", formatDigits(resistMul, digits + 2));

  // --- Save state ---
  saveToLocalStorage();
}

// ---------------- Element Helpers ----------------
/** 値を要素にセット（checkbox / radio 対応） */
export function setElementValue(el, value) {
  if (!el) return;
  if (el.type === "checkbox" || el.type === "radio") {
    el.checked = !!value;
  } else {
    el.value = value;
  }
}

/** 要素から値を取得（checkbox / radio 対応） */
export function getElementValue(el) {
  if (!el) return undefined;
  if (el.type === "checkbox" || el.type === "radio") {
    return el.checked;
  }

  return el.value;
}
