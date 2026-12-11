// 実行環境（Local or GitHub Pages）に応じてドメインパスを返すモジュール。
/** ドメインの後に付け足すディレクトリパス */
const DIR_NAME = "ZZZ-dmgCalc";

/** GitHub Pages で動作しているか判定します。*/
function isGitHubPages() {
  return location.hostname.endsWith("github.io");
}

/** URL の ドメイン を取得して返します。*/
export function getLinkDomain() {
  return isGitHubPages() ? `/${DIR_NAME}` : "";
}
