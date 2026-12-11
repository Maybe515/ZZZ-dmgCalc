// 通常攻撃時のダメージ計算を行うモジュール。
import { percent } from "../utils/math-utils.js";
import { formatDigits } from "../utils/formatter.js";

/** 通常時のダメージ計算をし、UIに表示します。 */
export function computeNormal(arrVal, base, digits, totalBonus, breakBonusMul, weakRangeMul, defMul, resistMul, dmgCutMul, setText) {
  const baseMul = base * percent.toFrac(arrVal.skillPct);    // 基礎ダメージ（攻撃力 × スキルダメージ倍率）
  const critMul = 1 + percent.toFrac(arrVal.critDmgPct);   // 会心倍率

  // 期待値会心倍率 = 1 + (会心率 × 会心ダメージ倍率)
  const expCritMul =
    1 + percent.toFrac(arrVal.critRatePct) * percent.toFrac(arrVal.critDmgPct);

  // --- ダメージ関数 ---
  const dmgFn = critMultiplier =>
    baseMul *
    totalBonus *
    critMultiplier *
    breakBonusMul *
    weakRangeMul *
    defMul *
    resistMul *
    dmgCutMul;

  // --- UI 更新 ---
  setText("base", formatDigits(baseMul, digits));

  setText("nonCritMul", formatDigits(1, digits + 2));
  setText("critMul", formatDigits(critMul, digits + 2));
  setText("expCritMul", formatDigits(expCritMul, digits + 2));

  setText("nonCrit", formatDigits(dmgFn(1), digits));
  setText("crit", formatDigits(dmgFn(critMul), digits));
  setText("expected", formatDigits(dmgFn(expCritMul), digits));
}
