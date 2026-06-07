import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";

export const metadata: Metadata = {
  title: "社会实践报告生成器 - 大学生材料提交助手",
  description: "生成包含封面、摘要、实践背景、过程、数据分析和收获体会的社会实践报告。"
};

export default function SocialPracticePage() {
  return <ToolPage toolId="social-practice" />;
}
