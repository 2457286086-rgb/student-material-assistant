import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "大学生材料提交助手",
  description: "快速生成营销策划书、实习周报、社会实践报告和简历优化稿。"
};

export default function Page() {
  return <HomePage />;
}
