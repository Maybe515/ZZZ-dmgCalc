// 「結果カード」の値をコピーするモジュール
import { q } from "../../../backend/utils/dom-helpers.js";

/** クリックされた要素からコピー対象のテキストを取得します。 */
export function getCopyResult(target) {
  const card = target.closest(".result_card");
  if (!card) return null;

  const valueEl = q(".result_value", card);
  const text = valueEl?.textContent?.trim();

  return text && text !== "-" ? text : null;
}
