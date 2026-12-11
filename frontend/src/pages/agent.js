// エージェントUI を更新するモジュール
import { agents, i18nDict, state } from "../../../backend/constants/state.js";
import { imgPaths, iconPaths, urls } from "../../../backend/constants/path.js";
import { updateText, updateIcon, updateImage, updateLink } from "../pages/update-helpers.js";
import { t } from "../../../backend/utils/i18n-helpers.js";

/** エージェントUIの情報を更新します。 */
export function updateAgentInfo(dict = i18nDict) {
  const sel = state.agentId;
  const agent = agents[sel] || {};
  
  updateImage("agentImage", agent.image ? `${imgPaths.base}${imgPaths.agent}${agent.image}` : `${imgPaths.base}${imgPaths.common}` + "empty.webp", agent.image);
  updateIcon("rank", agent.rank ? `rank_${agent.rank}` : "", `${iconPaths.base}${iconPaths.rank}`, `rank_${agent.rank}`, ".png");
  updateLink("agentLink", agent.link ? urls.hoyowiki + agent.link : "");
  
  updateIcon("faction", agent.factionId, `${iconPaths.base}${iconPaths.faction}`, t(dict, "ui.factionLabel"));
  updateIcon("specialty", agent.specialtyId, `${iconPaths.base}${iconPaths.specialty}`, t(dict, "ui.specialtyLabel"));
  updateIcon("attribute", agent.attributeId, `${iconPaths.base}${iconPaths.attribute}`, t(dict, "ui.attributeLabel"));
  
  updateText("faction", t(dict, `faction.${agent.factionId}`, agent.factionId));
  updateText("specialty", t(dict, `specialty.${agent.specialtyId}`, agent.specialtyId));
  updateText("attribute", t(dict, `attribute.${agent.attributeId}`, agent.attributeId));
}
