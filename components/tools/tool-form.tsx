"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Loader2, WandSparkles } from "lucide-react";
import { type Resolver, useForm } from "react-hook-form";
import type { ToolDefinition } from "@/lib/tools/definitions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ResultPanel } from "@/components/tools/result-panel";

type FormValues = Record<string, string>;

type GenerateResponse = {
  content?: string;
  isMock?: boolean;
  warning?: string;
  error?: string;
};

type ToolFormProps = {
  tool: ToolDefinition;
};

export function ToolForm({ tool }: ToolFormProps) {
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [error, setError] = useState("");
  const [lastValues, setLastValues] = useState<FormValues | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const defaultValues = useMemo(
    () => Object.fromEntries(tool.fields.map((field) => [field.name, ""])),
    [tool.fields]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(tool.schema) as Resolver<FormValues>,
    defaultValues
  });

  useEffect(() => {
    const templateId = new URLSearchParams(window.location.search).get("template");
    const matchedTemplate = tool.templates.find((template) => template.id === templateId);

    if (matchedTemplate) {
      reset(matchedTemplate.values);
    }
  }, [reset, tool.templates]);

  async function generate(values: FormValues) {
    setError("");
    setLastValues(values);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolId: tool.id, values })
      });

      const data = (await response.json()) as GenerateResponse;

      if (!response.ok || data.error) {
        setError(data.error || "生成失败，请稍后重试。");
        return;
      }

      setResult(data);
    } catch {
      setError("网络连接异常，请稍后重试。");
    } finally {
      setIsGenerating(false);
    }
  }

  function fillExample() {
    reset(tool.example);
    setError("");
  }

  function applyTemplate(values: FormValues) {
    reset(values);
    setError("");
  }

  function retry() {
    if (lastValues) {
      void generate(lastValues);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
      <div className="space-y-5">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>填写信息</CardTitle>
            <CardDescription>先填关键内容即可，生成后可以继续修改。</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit(generate)}>
              {tool.fields.map((field) => {
                const message = errors[field.name]?.message;

                return (
                  <div key={field.name} className="space-y-2">
                    <Label htmlFor={field.name}>{field.label}</Label>
                    {field.type === "textarea" ? (
                      <Textarea id={field.name} placeholder={field.placeholder} {...register(field.name)} />
                    ) : (
                      <Input id={field.name} placeholder={field.placeholder} {...register(field.name)} />
                    )}
                    {message && <p className="text-xs text-red-600">{String(message)}</p>}
                  </div>
                );
              })}

              {error && <Alert>{error}</Alert>}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <Button type="button" variant="outline" className="w-full" onClick={fillExample}>
                  插入示例
                </Button>
                <Button type="submit" className="w-full" disabled={isGenerating}>
                  {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <WandSparkles className="h-4 w-4" />}
                  {isGenerating ? "正在生成正式稿" : "生成可提交版本"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>模板库</CardTitle>
            <CardDescription>先套一个常用模板，再替换成你的真实信息。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {tool.templates.map((template) => (
              <button
                key={template.id}
                type="button"
                className="flex w-full items-start gap-3 rounded-md border border-slate-200 bg-white p-4 text-left transition hover:border-sky-200 hover:bg-sky-50"
                onClick={() => applyTemplate(template.values)}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sky-50 text-sky-700">
                  <FileText className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-950">{template.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{template.description}</span>
                </span>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>使用说明</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm leading-6 text-slate-600">
              {tool.usage.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="min-h-[420px]">
        {result?.content ? (
          <ResultPanel
            content={result.content}
            isMock={result.isMock}
            warning={result.warning}
            onRetry={retry}
            isLoading={isGenerating}
          />
        ) : (
          <Card className="flex min-h-[420px] items-center justify-center border-dashed bg-white/80 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-sky-50 text-sky-700">
                <WandSparkles className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold text-slate-950">结果会显示在这里</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                你可以先插入示例或套用模板，再把生成结果复制到 Word。
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
