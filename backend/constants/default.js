// 入力フィールドおよびセレクト要素のデフォルト値
/**
 * 数値入力フィールドのデフォルト値。
 * 計算ロジックの基礎となる初期パラメータです。
 */
export const defaultParams = {
  agentLevel: 60,
  lvCorrPct: 200,
  atk: 1500,
  sheerForce: 1000,
  anomalyMastery: 100,

  penRatioPct: 0,
  pen: 0,

  critRatePct: 5,
  critDmgPct: 50,

  attrBonusPct: 0,
  dmgBonusPct: 0,
  dmgBonusPtPct: 0,
  sheerForceDmgBonusPct: 0,

  skillPct: 240,
  anomalyCorrPct: 0,
  weakRangePct: 100,

  enemyLevel: 60,
  lvCoeff: 794,
  def: 571.7,

  defUpPct: 0,
  defDownPct: 0,

  attrMatchPct: 0,
  attrResistDownPct: 0,
  attrResistIgnorePct: 0,

  breakBonusPct: 100,

  digits: 0
};

/**
 * セレクト UI のデフォルト値。
 * UI 初期化や resetAll() で使用します。
 */
export const defaultSelects = {
  agent: "",
  enemy: "",
  attribute: "",
  range: "0-15",
  attrMatch: "none"
};

/**
 * トグル UI のデフォルト値。
 * UI 初期化や resetAll() で使用します。
 */
export const defaultToggles = {
  toggleBreak: false,
  toggleMiasma: false
};

