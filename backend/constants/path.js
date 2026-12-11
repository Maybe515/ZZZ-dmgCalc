// 画像パスおよび外部リンクの定義
/**
 * 画像フォルダのパス構成。
 * 実際のパスは base + category + filename で組み立てます。
 */
export const imgPaths = {
  base: "images/",  // rootに変更する
  common: "commons/",
  agent: "agents/",
  enemy: "enemies/",
};

/** 
 * アイコン画像のパス構成。
 * 実際のパスは base + category + filename で組み立てます。
*/
export const iconPaths = {
  base: "icons/", // rootに変更する
  faction: "faction/",
  specialty: "specialty/",
  attribute: "stats/",
  rank: "rank/",
  material: "materials/"
};

/** 外部リンク一覧 */
export const urls = {
  hoyowiki: "https://wiki.hoyolab.com/pc/zzz/entry/"
};
