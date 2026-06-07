import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "大学生材料提交助手",
  description: "快速生成营销策划书、实习周报、社会实践报告和简历优化稿。"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-slate-950">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-sky-600 text-white">
                <FileText className="h-5 w-5" />
              </span>
              材料提交助手
            </Link>
            <div className="hidden items-center gap-5 text-sm text-slate-600 sm:flex">
              <Link className="hover:text-slate-950" href="/marketing-plan">营销策划书</Link>
              <Link className="hover:text-slate-950" href="/weekly-report">实习周报</Link>
              <Link className="hover:text-slate-950" href="/social-practice">实践报告</Link>
              <Link className="hover:text-slate-950" href="/resume-optimize">简历优化</Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="mt-8 border-t border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-500 sm:px-6 lg:px-8">
            <p className="font-medium text-slate-700">材料提交助手</p>
            <p>面向学生和求职者的可提交文档生成工具。</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
