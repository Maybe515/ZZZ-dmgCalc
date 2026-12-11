export const featureFlags = {
  beta: false  // ベータ機能を有効にするためのフラグ
};

/** 機能フラグを読み込みます。*/
export function loadFeatureFlags() {
  const hash = location.hash;
  featureFlags.beta = hash.includes("beta");
}
