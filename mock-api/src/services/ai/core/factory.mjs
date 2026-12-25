import AiAgent from "./agent.mjs";
import getSystemMsgs from "../system-message/index.mjs";
import getTools from "../tools/index.mjs";
import getOutputFormat from "../output/index.mjs";

/** 
 * @param {import("../type.mjs").AgentConfig} agentConfig
 * @returns {AiAgent}
 */
export default function createAgent(agentConfig) {
  const agent = new AiAgent({
    client: agentConfig.client,
    model: agentConfig.model,
    systemMsg: getSystemMsgs(agentConfig.key)
  });

  const tools = getTools().filter(
    toolSet => agentConfig.tools.includes(toolSet.toolName) 
  );

  tools.forEach(tool => agent.addTool(tool));

  const outputFormat = getOutputFormat(agentConfig.outputName)
  agent.addOutputFormat(outputFormat);

  return agent
}