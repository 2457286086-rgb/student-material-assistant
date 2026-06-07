"use client";

import { useState } from "react";
import { Check, Copy, Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarkdownRenderer } from "@/components/tools/markdown-renderer";

type ResultPanelProps = {
  content: string;
  isMock?: boolean;
  warning?: string;
  onRetry: () => void;
  isLoading: boolean;
};

export function ResultPanel({ content, isMock, warning, onRetry, isLoading }: ResultPanelProps) {
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState("");

  const sections = parseSections(content);
  const selectedSectionContent = sections.find((section) => section.title === selectedSection)?.content || "";
  const title = sections[0]?.title || "生成结果";

  async function handleCopy(text: string, target: string) {
    await navigator.clipboard.writeText(text);
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 1600);
  }

  function exportWord() {
    const escapedContent = content
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title></head><body><pre style="font-family:SimSun,serif;white-space:pre-wrap;line-height:1.7;">${escapedContent}</pre></body></html>`;
    const blob = new Blob([html], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.replace(/[\\/:*?"<>|]/g, "") || "材料提交稿"}.doc`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-col items-start justify-between gap-3 space-y-0 sm:flex-row">
        <div>
          <CardTitle>生成结果</CardTitle>
          <div className="mt-2 inline-flex rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700">
            {isMock ? "演示模式（Mock）" : "真实AI生成"}
          </div>
          {(isMock || warning) && (
            <p className="mt-2 text-sm leading-6 text-amber-700">
              {warning || "当前未配置 OPENAI_API_KEY，正在展示示例结果。"}
            </p>
          )}
        </div>
        <div className="flex w-full flex-wrap justify-start gap-2 sm:w-auto sm:justify-end">
          <Button type="button" variant="outline" size="sm" onClick={exportWord}>
            <Download className="h-4 w-4" />
            导出Word
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={() => handleCopy(content, "full")}>
            {copiedTarget === "full" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedTarget === "full" ? "已复制" : "复制全部"}
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={onRetry} disabled={isLoading}>
            <RotateCcw className="h-4 w-4" />
            重新生成一版
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-3 flex flex-col gap-2 rounded-md border border-slate-200 bg-slate-50 p-3 sm:flex-row">
          <select
            className="h-10 min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-primary"
            value={selectedSection}
            onChange={(event) => setSelectedSection(event.target.value)}
          >
            <option value="">选择要复制的章节</option>
            {sections.map((section) => (
              <option key={section.title} value={section.title}>
                {section.title}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-10"
            disabled={!selectedSectionContent}
            onClick={() => handleCopy(selectedSectionContent, "section")}
          >
            {copiedTarget === "section" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedTarget === "section" ? "章节已复制" : "复制单章节"}
          </Button>
        </div>
        <div className="markdown-body rounded-md border border-slate-200 bg-white px-4 py-3">
          <MarkdownRenderer content={content} />
        </div>
      </CardContent>
    </Card>
  );
}

function parseSections(content: string) {
  const lines = content.split(/\r?\n/);
  const sections: Array<{ title: string; content: string }> = [];
  let currentTitle = "";
  let currentLines: string[] = [];

  for (const line of lines) {
    if (/^#{1,3}\s+/.test(line.trim())) {
      if (currentTitle) {
        sections.push({ title: currentTitle, content: currentLines.join("\n").trim() });
      }
      currentTitle = line.replace(/^#{1,3}\s+/, "").trim();
      currentLines = [line];
    } else {
      currentLines.push(line);
    }
  }

  if (currentTitle) {
    sections.push({ title: currentTitle, content: currentLines.join("\n").trim() });
  }

  return sections.length > 0 ? sections : [{ title: "全文", content }];
}
