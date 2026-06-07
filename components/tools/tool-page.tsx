"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ToolForm } from "@/components/tools/tool-form";
import { Button } from "@/components/ui/button";
import { getTool, type ToolId } from "@/lib/tools/definitions";

type ToolPageProps = {
  toolId: ToolId;
};

export function ToolPage({ toolId }: ToolPageProps) {
  const tool = getTool(toolId);
  const Icon = tool.icon;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button asChild variant="ghost" size="sm" className="-ml-2 mb-4">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>
        </Button>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-sky-50 text-sky-700">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold leading-tight text-slate-950">{tool.title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{tool.description}</p>
          </div>
        </div>
      </div>
      <ToolForm tool={tool} />
    </main>
  );
}
