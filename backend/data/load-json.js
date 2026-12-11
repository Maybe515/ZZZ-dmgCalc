// JSON データのロードとセレクト生成を担当するモジュール。
// ---------------- Imports ----------------
// UI
import { applyLanguage } from "../../frontend/src/features/language.js";

// Data stores
import { agents, enemies, i18nDict, helpTexts, attributes, tableRange, tableMatch, tableMiasmaBuff, languages, state } from "../constants/state.js";

const curpath = "../../backend/data/json/";

// ---------------- JSON Loader ----------------
/**
 * JSON をロードして target に反映します。
 * - 配列なら置き換え
 * - オブジェクトならマージ
 */
async function loadJson(path, target, callback) {
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`${path} 読み込み失敗`);

    const data = await res.json();

    if (Array.isArray(target) && Array.isArray(data)) {
      target.splice(0, target.length, ...data);
    } else if (typeof target === "object" && typeof data === "object") {
      Object.assign(target, data);
    }

    callback?.(data);
    return data;
  } catch (err) {
    console.error(err);
  }
}

// ---------------- All Data Loader ----------------
/** すべての外部ファイル (JSON) を読み込みます。（初期化時に使用） */
export async function loadAllJson() {
  return Promise.all([
    loadJson(curpath + "forms/agents.json", agents),
    loadJson(curpath + "forms/enemies.json", enemies),
    loadJson(curpath + "forms/languages.json", languages),
    loadJson(curpath + "forms/attributes.json", attributes),
    loadJson(curpath + "forms/match.json", tableMatch),
    loadJson(curpath + "forms/miasma-buff.json", tableMiasmaBuff),
    loadJson(curpath + "forms/range.json", tableRange),
    loadJson(curpath + "helpTexts.json", helpTexts)
  ]);
}

// ---------------- Language Loader ----------------
/** 言語ファイル (JSON) をロードして UI に適用します。 */
export async function loadLanguage() {
  const lang = state.lang || "jp";
  await loadJson(curpath + `languages/${lang}.json`, i18nDict, dict => applyLanguage(dict));
}
