// 派生フィールド更新
import { $, q, setValue } from "../../../backend/utils/dom-helpers.js";
import { tableRange, state } from "../../../backend/constants/state.js";
import { tableLvCoeff } from "../../../backend/constants/table-lv-coefficient.js";
import { calcurateLevelCorrect } from "../../../backend/utils/math-utils.js";
import { getAnomalyCorr, getMatchValue } from "./update-helpers.js";
import { isValidSpecialty } from "../../../backend/utils/validation.js";

/** キャラレベル補正を更新します。 */
export const updateLevelCorrect = () =>
  setValue("lvCorrPct", calcurateLevelCorrect($("agentLevel")?.value) ?? 0);

/** レベル係数を更新します。 */
export const updateLevelCoefficient = () =>
  setValue("lvCoeff", tableLvCoeff[$("agentLevel")?.value] ?? 0);

/** 属性ダメージ補正を更新します。 */
export const updateAnomalyCorr = () =>
  setValue("anomalyCorrPct", getAnomalyCorr(state.attrId));

/** 距離減衰補正を更新します。 */
export const updateWeakRange = () =>
  setValue("weakRangePct", tableRange[state.range] ?? 100);

/** 属性相性補正を更新します。 */
export const updateAttrMatchPct = () =>
  setValue("attrMatchPct", getMatchValue(state.match));

/** 最終攻撃力フィールドを更新・制御します。 */
export function refreshAttackField() {
  const atk = $("atk");
  const atkLabel = q('label[for="atk"]');

  const invisible = isValidSpecialty("rupture");

  atk.classList.toggle("is-invisible", invisible);
  atkLabel.classList.toggle("is-invisible", invisible);
}

/** 透徹に関するフィールドを更新・制御します。 */
export function refreshSheerField() {
  const sheerForce = $("sheerForce");
  const sheerForceLabel = q('label[for="sheerForce"]');
  const sheerForceDmgBonus = $("sheerForceDmgBonusPct");
  const sheerForceDmgBonusLabel = q('label[for="sheerForceDmgBonusPct"]');

  const invisible = !isValidSpecialty("rupture");

  sheerForce.classList.toggle("is-invisible", invisible);
  sheerForceLabel.classList.toggle("is-invisible", invisible);

  sheerForceDmgBonus.classList.toggle("is-invisible", invisible);
  sheerForceDmgBonusLabel.classList.toggle("is-invisible", invisible);
}

