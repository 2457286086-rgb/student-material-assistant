import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";

export const metadata: Metadata = {
  title: "简历优化器 - 大学生材料提交助手",
  description: "优化简历亮点、自我介绍、项目经历和岗位匹配建议。"
};

export default function ResumeOptimizePage() {
  return <ToolPage toolId="resume-optimize" />;
}
