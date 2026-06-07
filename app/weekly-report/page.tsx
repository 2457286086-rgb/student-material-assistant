import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";

export const metadata: Metadata = {
  title: "实习周报Pro - 大学生材料提交助手",
  description: "生成包含本周成果、问题解决、下周计划和导师点评占位的实习周报。"
};

export default function WeeklyReportPage() {
  return <ToolPage toolId="weekly-report" />;
}
