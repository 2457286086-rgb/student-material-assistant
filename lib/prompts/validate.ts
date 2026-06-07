import { getPromptConfig } from "@/lib/prompts/prompt-config";
import type { ToolId } from "@/lib/tools/definitions";

export type OutputValidation = {
  content: string;
  missingHeadings: string[];
  isTooShort: boolean;
  isComplete: boolean;
};

const MIN_OUTPUT_LENGTH: Record<ToolId, number> = {
  "marketing-plan": 900,
  "weekly-report": 520,
  "social-practice": 700,
  "resume-optimize": 650
};

function hasHeading(content: string, heading: string) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|\\n)#{1,3}\\s*(?:[一二三四五六七八九十]+、)?${escaped}`, "i").test(content);
}

export function validateOutput(toolId: ToolId, content: string): OutputValidation {
  const trimmed = content.trim();
  const config = getPromptConfig(toolId);
  const missingHeadings = config.outputSchema
    .filter((section) => !hasHeading(trimmed, section.heading))
    .map((section) => section.heading);
  const isTooShort = trimmed.length < MIN_OUTPUT_LENGTH[toolId];

  return {
    content: trimmed,
    missingHeadings,
    isTooShort,
    isComplete: missingHeadings.length === 0 && !isTooShort
  };
}

export function repairOutput(toolId: ToolId, content: string, values: Record<string, string>) {
  const trimmed = content.trim();
  const config = getPromptConfig(toolId);
  const prefix = trimmed || config.fallbackOutputTemplate(values);
  const missingSections = config.outputSchema
    .filter((section) => !hasHeading(prefix, section.heading))
    .map((section) => section.fallback(values));

  if (missingSections.length === 0) {
    return prefix;
  }

  return `${prefix}\n\n${missingSections.join("\n\n")}`;
}

export function buildCompletionPrompt(toolId: ToolId, values: Record<string, string>, currentContent: string) {
  const config = getPromptConfig(toolId);
  const missing = validateOutput(toolId, currentContent).missingHeadings;

  return `
下面是一份未完成的生成结果，请补全并重写为完整成品稿。

原始输入：
${Object.entries(values).map(([key, value]) => `- ${key}: ${value}`).join("\n")}

当前结果：
${currentContent || "内容过短或为空"}

缺失章节：
${missing.length > 0 ? missing.map((heading) => `- ${heading}`).join("\n") : "- 内容长度不足，需要扩写所有章节"}

最终输出必须包含：
${config.outputSchema.map((section) => `- ${section.heading}`).join("\n")}
`;
}
