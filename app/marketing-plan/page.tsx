import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";

export const metadata: Metadata = {
  title: "营销策划书Pro - 大学生材料提交助手",
  description: "生成包含SWOT、竞品分析、风险预案和效果预测的营销策划书。"
};

export default function MarketingPlanPage() {
  return <ToolPage toolId="marketing-plan" />;
}
