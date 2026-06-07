import { NextResponse } from "next/server";
import { z } from "zod";
import { generateDocument } from "@/lib/ai/generate";
import { getTool } from "@/lib/tools/definitions";

const requestSchema = z.object({
  toolId: z.string().optional(),
  values: z.record(z.string()).optional(),
  docType: z.string().optional(),
  userInput: z.string().optional(),
  userStyle: z.enum(["正式", "简洁", "详细"]).optional()
});

function buildValuesFromRawInput(tool: NonNullable<ReturnType<typeof getTool>>, userInput: string) {
  return {
    ...tool.example,
    rawInput: userInput
  };
}

export async function POST(request: Request) {
  try {
    const body = requestSchema.parse(await request.json());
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
