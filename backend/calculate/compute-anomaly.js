// 状態異常時のダメージ計算を行うモジュール。
import { percent } from "../utils/math-utils.js";
import { formatDigits } from "../utils/formatter.js";

/** 状態異常モードのダメージ計算をし、UIに表示します。 */
export function computeAnomaly(arrVal, base, digits, totalBonus, breakBonusMul, defMul, resistMul, dmgCutMul, setText) {
  const anomaly = arrVal.anomalyMastery / 100;               // 異常マスタリー
  const lvCorrMul = percent.toMul(arrVal.lvCorrPct);         // キャラレベル補正
  const anomalyMul = percent.toMul(arrVal.anomalyCorrPct);   // 状態異常ダメージ補正

  // --- ダメージ関数 ---
  const dmgFn = anomalyMultiplier =>
    base *
    totalBonus *
    anomalyMultiplier *
    breakBonusMul *
    anomaly *
    lvCorrMul *
    anomalyMul *
    defMul *
    resistMul *
    dmgCutMul;

  // --- UI 更新 ---
  setText("base", formatDigits(base, digits));

  // 状態異常時は会心が発生しないため、中間倍率に値を表示しない
  ["nonCritMul", "critMul", "expCritMul"].forEach(id => setText(id, "-"));

  // クリティカル無しのダメージを期待値として表示
  setText("expected", formatDigits(dmgFn(1), digits));
}
