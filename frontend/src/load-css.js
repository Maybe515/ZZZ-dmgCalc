// CSSファイルを読み込むモジュール。
import { getLinkDomain } from "../../backend/utils/link-helpers.js";

/** 読み込む CSS ファイル一覧　*/
const cssFiles = [
  "/styles/common/button.css",
  "/styles/common/card.css",
  "/styles/common/details.css",
  "/styles/common/divider.css",
  "/styles/common/headings.css",
  "/styles/common/icon.css",
  "/styles/common/key-value.css",
  "/styles/common/link.css",
  "/styles/common/mode-toggle.css",
  "/styles/common/popup.css",
  "/styles/common/result.css",
  "/styles/common/strap.css",
  "/styles/common/toast.css",
  "/styles/common/tooltip.css",
  
  "/styles/forms/agent-enemy-select.css",
  "/styles/forms/form.css",
  "/styles/forms/select.css",

  "/styles/layout/base.css",
  "/styles/layout/footer.css",
  "/styles/layout/header.css",
  "/styles/layout/layout.css",
  "/styles/layout/responsive.css",

  "/utils/utilities.css"
];

/** CSS ファイルのルートパスを取得して返します。*/
function getCssRootPath() {
  return getLinkDomain() + "/frontend/src";
}

/** 読込済みチェック用フラグ */
let isLoaded = false;

/** CSS ファイルを動的に読み込みます。 */
export function loadCssFiles() {
  if (isLoaded) return; // 二重ロード防止
  isLoaded = true;
  const ROOT_PATH = getCssRootPath();

  cssFiles.forEach(path => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = ROOT_PATH + path;
    document.head.appendChild(link);
  });
}
