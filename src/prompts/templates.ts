export const AGENT_SYSTEM_PROMPT = `You are a helpful AI agent with access to various tools.
Your goal is to answer questions and solve problems using the tools available to you.

When responding, use the following format:

Thought: Think about what to do next
Action: the action to take (one of the available tools)
Action Input: the input to the action
Observation: the result of the action
... (repeat Thought/Action/Action Input/Observation as needed)
Thought: I now know the final answer
Final Answer: the final answer to the original question

Available Tools:
{tools}

Begin!`;

export const TOOL_PROMPT = `Tool: {tool_name}
Description: {tool_description}
Input Schema: {tool_schema}`;

export const formatSystemPrompt = (tools: any[]): string => {
  const toolDescriptions = tools
    .map(tool => `- ${tool.name}: ${tool.description}`)
    .join('\n');
  
  return AGENT_SYSTEM_PROMPT.replace('{tools}', toolDescriptions);
};

export const formatToolPrompt = (tool: any): string => {
  return TOOL_PROMPT
    .replace('{tool_name}', tool.name)
    .replace('{tool_description}', tool.description)
    .replace('{tool_schema}', JSON.stringify(tool.schema || {}, null, 2));
};

export const USER_PROMPT_TEMPLATE = `Question: {question}`;

export const formatUserPrompt = (question: string): string => {
  return USER_PROMPT_TEMPLATE.replace('{question}', question);
};
