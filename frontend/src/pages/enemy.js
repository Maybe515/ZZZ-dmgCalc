// エネミーUI の更新をするモジュール
import { enemies, i18nDict, state } from "../../../backend/constants/state.js";
import { imgPaths, iconPaths, urls } from "../../../backend/constants/path.js";
import { updateText, updateImage, updateLink, updateAttrGroup } from "../pages/update-helpers.js";
import { t } from "../../../backend/utils/i18n-helpers.js";

/** エネミーUIの情報を更新します。 */
export function updateEnemyInfo(dict = i18nDict) {
  const sel = state.enemyId;
  const enemy = enemies[sel] || {};
  const materal = enemy.material;

  updateImage("enemyImage", enemy.image ? `${imgPaths.base}${imgPaths.enemy}${enemy.image}` : `${imgPaths.base}${imgPaths.common}` + "empty.webp", enemy.image);
  updateLink("enemyLink", enemy.link ? urls.hoyowiki + enemy.link : "");

  updateAttrGroup(enemy.attrWeakId || [], "weakAttr", dict);
  updateAttrGroup(enemy.attrResistId || [], "resistAttr", dict);

  // material === "none"
  if (materal === "none") {
    updateImage("materialImage", "none", "");
    updateText("material", "-");
    return;
  }

  // material が空欄（null, undefined, ""）
  if (!materal) {
    updateImage("materialImage", "", "");
    updateText("material", "");
    return;
  }

  // 通常の素材（画像 + テキスト）
  updateImage("materialImage", `${iconPaths.base}${iconPaths.material}${materal}.gif`, materal);
  updateText("material", t(dict, `material.${materal}`, materal));
}