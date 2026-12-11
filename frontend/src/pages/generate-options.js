// Custom Select の Option を取得するモジュール
import { agents, enemies, attributes, tableRange, tableMatch, languages } from "../../../backend/constants/state.js";

/**
 * 汎用 Option データ。
 * Custom Select の先頭行に挿入します。
 */
const emptyOption = [
  { value: "", i18n: "ui.selectPrompt" }
];

/** エージェントの Option データを取得します。 */
export function getAgentOptions() {
  return [
    ...emptyOption,
    ...Object.keys(agents).map(id => ({
      value: id,
      i18n: `agent.${id}`
    }))
  ];
}

/** エネミーの Option データを取得します。 */
export function getEnemyOptions() {
  return [
    ...emptyOption,
    ...Object.keys(enemies).map(id => ({
      value: id,
      i18n: `enemy.${id}`
    }))
  ];
}

/** 属性の Option データを取得します。 */
export function getAttrOptions() {
  return [
    ...emptyOption,
    ...Object.keys(attributes).map(id => ({
      value: id,
      i18n: attributes[id].label
    }))
  ];
}

/** 距離減衰補正の Option データを取得します。 */
export function getRangeOptions() {
  return Object.keys(tableRange).map(key => ({
    value: key,
    i18n: key
  }));
}

/** 属性相性補正の Option データを取得します。 */
export function getMatchOptions() {
  return Object.keys(tableMatch).map(key => ({
    value: key,
    i18n: tableMatch[key].label
  }));
}

/** 言語の Option データを取得します。 */
export function getLangOptions() {
  return Object.keys(languages).map(code => ({
    value: code,
    labelShort: languages[code].labelShort,
    labelLong: languages[code].labelLong
  }));
}
