// UI フィールド構成と、保存・復元に使うマッピング定義
/**
 * 数値入力フィールド（compute-handler の collectValues で扱う）。
 * UI の <input type="number"> に対応してます。
 */
export const fields = [
  "agentLevel", "lvCorrPct", "atk", "sheerForce", "anomalyMastery",
  "penRatioPct", "pen",
  "critRatePct", "critDmgPct",
  "attrBonusPct", "dmgBonusPct", "dmgBonusPtPct", "sheerForceDmgBonusPct",
  "skillPct", "anomalyCorrPct", "weakRangePct",
  "enemyLevel", "lvCoeff", "def",
  "defUpPct", "defDownPct",
  "attrResistDownPct", "attrResistIgnorePct", "attrMatchPct",
  "breakBonusPct",
  "digits"
];

/**
 * select の UI 要素の ID マッピング。
 * local-storage.js の save/load で使用します。
 */
export const selectMapping = {
  lang: { id: "selectLang", state: "lang" },
  agent: { id: "selectAgent", state: "agentId" },
  enemy: { id: "selectEnemy", state: "enemyId" },
  attribute: { id: "selectAttr", state: "attrId" },
  range: { id: "selectRange", state: "range" },
  attrMatch: { id: "selectMatch", state: "match" },
};

/**
 * checkbox / radio の UI 要素の ID マッピング。
 * local-storage.js の save/load で使用します。
 */
export const toggleMapping = {
  toggleBreak: { id: "toggleBreak", state: "toggleBreak" },
  toggleMiasma: { id: "toggleMiasma", state: "toggleMiasma" }
};

/**
 * エージェントの派生属性を既存の属性として扱うためのマッピング。
 * updateSelectMatch() で使用します。
 */
export const attrAliasMapping = {
  frost: "ice",
  auric_ink: "ether",
  honed_edge: "physical"
};

/**
 * LocalStorage 復元時に setElementValue で扱う数値キー。
 * fields とほぼ同じですが、UI の selectMapping とは別扱いになります。
 */
export const numericKeys = [
  "agentLevel", "atk", "sheerForce", "anomalyMastery",
  "penRatioPct", "pen",
  "critRatePct", "critDmgPct",
  "attrBonusPct", "dmgBonusPct", "dmgBonusPtPct", "sheerForceDmgBonusPct",
  "skillPct", "anomalyCorrPct",
  "enemyLevel", "lvCoeff", "def",
  "defUpPct", "defDownPct",
  "attrResistDownPct", "attrResistIgnorePct",
  "breakBonusPct",
  "digits"
];
