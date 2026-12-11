// ブレイクUI の制御をするモジュール
import { $ } from "../../../backend/utils/dom-helpers.js";

const toggleBreak = $("toggleBreak");
const breakControls = $("breakControls");

/** ブレイクUIを制御します。 */
export const updateBreakControls = () =>
  breakControls?.classList.toggle("is-disabled", !toggleBreak?.checked);
