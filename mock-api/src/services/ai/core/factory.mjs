import AiAgent from "./agent.mjs";
import getSystemMsgs from "../system-message/index.mjs";
import getTools from "../tools/index.mjs";
import getOutputFormat from "../output/index.mjs";

/** 
 * @param {import("../type.mjs").AgentConfig} agentConfig
 * @returns {AiAgent}
 */
export default function createAgent(agentConfig) {
  // Adicionar model e mensagem de sistema
  const agent = new AiAgent({
    model: agentConfig.model,
    systemMsg: getSystemMsgs(agentConfig.key)
  });

  // Adicionar ferramentas
  const tools = getTools().filter(
    toolSet => agentConfig.tools.includes(toolSet.toolName) 
  );
  
  tools.forEach(tool => agent.addTool(tool));

  // Adicionar saída estruturada
  const outputFormat = getOutputFormat(agentConfig.outputName)
  agent.addOutputFormat(outputFormat);

  return agent
}