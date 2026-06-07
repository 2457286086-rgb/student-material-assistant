import { NextResponse } from "next/server";
import { z } from "zod";
import { generateDocument } from "@/lib/ai/generate";
import { getTool } from "@/lib/tools/definitions";

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 10;
const MAX_INPUT_LENGTH = 3000;
const ipHits = new Map<string, number[]>();

const requestSchema = z.object({
  toolId: z.string().optional(),
  values: z.record(z.string()).optional(),
  docType: z.string().optional(),
  userInput: z.string().optional(),
  userStyle: z.enum(["正式", "简洁", "详细"]).optional()
});

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (ipHits.get(ip) || []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (hits.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, hits);
    return true;
  }

  hits.push(now);
  ipHits.set(ip, hits);
  return false;
}

function getInputLength(values?: Record<string, string>, userInput?: string) {
  if (userInput) {
    return userInput.length;
  }

  return Object.values(values || {}).join("\n").length;
}

function buildValuesFromRawInput(tool: NonNullable<ReturnType<typeof getTool>>, userInput: string) {
  return {
    ...tool.example,
    rawInput: userInput
  };
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "请求过于频繁，请稍后重试。" }, { status: 429 });
    }

    const body = requestSchema.parse(await request.json());
    if (getInputLength(body.values, body.userInput) > MAX_INPUT_LENGTH) {
      return NextResponse.json({ error: "输入内容过长。" }, { status: 400 });
    }

    const toolId = body.toolId || body.docType;
    const tool = toolId ? getTool(toolId) : undefined;

    if (!tool) {
      return NextResponse.json({ error: "暂不支持该工具" }, { status: 404 });
    }

    const values = body.values || buildValuesFromRawInput(tool, body.userInput || "");
    const parsedValues = body.values ? tool.schema.parse(values) : values;
    const result = await generateDocument({
      toolId: tool.id,
      values: parsedValues,
      userStyle: body.userStyle
    });

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0]?.message || "请检查输入内容" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "生成失败，请稍后重试。" },
      { status: 500 }
    );
  }
}
