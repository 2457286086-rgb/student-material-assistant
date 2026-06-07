import { getPromptConfig } from "@/lib/prompts/prompt-config";
import type { ToolId } from "@/lib/tools/definitions";

function fillTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key] || "未填写");
}

export function buildSystemPrompt(toolId: ToolId) {
  return getPromptConfig(toolId).systemPrompt;
}

export function buildUserPrompt(toolId: ToolId, values: Record<string, string>, userStyle?: string) {
  const style = userStyle || values.userStyle || "正式";
  const rawInput = values.rawInput ? `\n\n用户原始输入：\n${values.rawInput}` : "";

  return `${fillTemplate(getPromptConfig(toolId).userPromptTemplate, values)}${rawInput}

可选配置：
- 用户风格：${style}

输出格式要求：
- 最终输出 Markdown 正文，方便前端直接展示和复制。
- 结构上必须满足：title、summary、content(sectionTitle/sectionContent)、notes。
- 不要输出 JSON 代码块；请把结构化内容转换为规范标题、段落、列表和表格。`;
}
