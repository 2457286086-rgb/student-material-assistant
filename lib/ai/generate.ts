import OpenAI from "openai";
import { getPromptConfig } from "@/lib/prompts/prompt-config";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts/render";
import { buildCompletionPrompt, repairOutput, validateOutput } from "@/lib/prompts/validate";
import { getTool, type ToolId } from "@/lib/tools/definitions";

type GenerateInput = {
  toolId: ToolId;
  values: Record<string, string>;
  userStyle?: string;
};

async function callOpenAI(apiKey: string, messages: Array<{ role: "system" | "user"; content: string }>) {
  const client = new OpenAI({
    apiKey,
    baseURL: process.env.OPENAI_BASE_URL || undefined
  });
  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    temperature: 0.35,
    max_tokens: 2200,
    messages
  });

  return response.choices[0]?.message?.content ?? "";
}

function normalizeMarkdown(content: string) {
  const trimmed = content.trim();
  if (!trimmed) {
    return "";
  }

  if (/^#{1,3}\s+/m.test(trimmed)) {
    return trimmed;
  }

  return `# 生成结果\n\n${trimmed}`;
}

// Centralizes OpenAI access, fallback and structural repair for every document tool.
export async function generateDocument({ toolId, values, userStyle }: GenerateInput) {
  const tool = getTool(toolId);
  if (!tool) {
    throw new Error("未找到对应的生成工具");
  }

  const config = getPromptConfig(tool.id);
  const fallback = config.fallbackOutputTemplate(values);
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.log(JSON.stringify({ event: "generate", docType: tool.id, success: true, isMock: true, time: new Date().toISOString() }));
    return {
      content: fallback,
      isMock: true
    };
  }

  try {
    const firstContent = normalizeMarkdown(
      await callOpenAI(apiKey, [
        { role: "system", content: buildSystemPrompt(tool.id) },
        { role: "user", content: buildUserPrompt(tool.id, values, userStyle) }
      ])
    );

    const firstValidation = validateOutput(tool.id, firstContent);
    let finalContent = firstContent;

    if (!firstValidation.isComplete) {
      try {
        const completedContent = normalizeMarkdown(
          await callOpenAI(apiKey, [
            { role: "system", content: buildSystemPrompt(tool.id) },
            { role: "user", content: buildCompletionPrompt(tool.id, values, firstContent) }
          ])
        );
        finalContent = completedContent || firstContent;
      } catch {
        finalContent = firstContent;
      }
    }

    console.log(JSON.stringify({ event: "generate", docType: tool.id, success: true, isMock: false, time: new Date().toISOString() }));
    return {
      content: repairOutput(tool.id, finalContent || fallback, values),
      isMock: false
    };
  } catch {
    console.log(JSON.stringify({ event: "generate", docType: tool.id, success: false, isMock: true, time: new Date().toISOString() }));
    return {
      content: fallback,
      isMock: true,
      warning: "AI 服务暂时不可用，已展示可提交示例稿。"
    };
  }
}
