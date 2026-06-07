import { z } from "zod";
import type { ToolId } from "@/lib/tools/definitions";

const requiredText = (label: string) =>
  z.string().trim().min(1, `${label}不能为空`).max(1200, `${label}内容过长，请适当精简`);

export const toolSchemas: Record<ToolId, z.AnyZodObject> = {
  "marketing-plan": z.object({
    productName: requiredText("品牌/产品名称"),
    campaignTheme: requiredText("活动主题"),
    targetAudience: requiredText("目标人群"),
    campaignTime: requiredText("活动时间"),
    budget: requiredText("活动预算"),
    sellingPoints: requiredText("核心卖点")
  }),
  "weekly-report": z.object({
    workDone: requiredText("本周做了什么"),
    problems: requiredText("遇到的问题"),
    nextPlan: requiredText("下周计划"),
    position: requiredText("实习岗位")
  }),
  "social-practice": z.object({
    practiceTheme: requiredText("实践主题"),
    practicePlace: requiredText("实践地点"),
    practiceTime: requiredText("实践时间"),
    practiceContent: requiredText("实践内容"),
    practiceGains: requiredText("实践收获")
  }),
  "resume-optimize": z.object({
    name: requiredText("姓名"),
    school: requiredText("学校"),
    major: requiredText("专业"),
    targetRole: requiredText("目标岗位"),
    projects: requiredText("项目经历"),
    skills: requiredText("技能")
  })
};
