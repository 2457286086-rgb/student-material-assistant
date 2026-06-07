import type { z } from "zod";
import {
  BriefcaseBusiness,
  CalendarCheck,
  ClipboardList,
  FilePenLine,
  type LucideIcon
} from "lucide-react";
import { toolExamples, toolTemplates, type ToolTemplate } from "@/lib/examples/tool-examples";
import { toolSchemas } from "@/lib/schemas/tool-schemas";

export type ToolId = "marketing-plan" | "weekly-report" | "social-practice" | "resume-optimize";

export type FieldType = "input" | "textarea";

export type ToolField = {
  name: string;
  label: string;
  placeholder: string;
  type: FieldType;
};

export type ToolDefinition = {
  id: ToolId;
  title: string;
  shortTitle: string;
  href: string;
  description: string;
  icon: LucideIcon;
  fields: ToolField[];
  example: Record<string, string>;
  templates: ToolTemplate[];
  usage: string[];
  outputSections: string[];
  schema: z.AnyZodObject;
};

export const tools: ToolDefinition[] = [
  {
    id: "marketing-plan",
    title: "营销策划书Pro",
    shortTitle: "营销策划书",
    href: "/marketing-plan",
    description: "生成包含竞品分析、SWOT、风险预案和效果预测的完整策划书。",
    icon: FilePenLine,
    fields: [
      { name: "productName", label: "品牌/产品名称", placeholder: "例如：轻醒咖啡校园快闪店", type: "input" },
      { name: "campaignTheme", label: "活动主题", placeholder: "例如：期末醒脑补给站", type: "input" },
      { name: "targetAudience", label: "目标人群", placeholder: "例如：18-24岁在校大学生，备考和熬夜学习人群", type: "textarea" },
      { name: "campaignTime", label: "活动时间", placeholder: "例如：2026年6月中旬，为期7天", type: "input" },
      { name: "budget", label: "活动预算", placeholder: "例如：8000元", type: "input" },
      { name: "sellingPoints", label: "核心卖点", placeholder: "例如：低糖、提神、校园价、可打卡分享", type: "textarea" }
    ],
    example: toolExamples["marketing-plan"],
    templates: toolTemplates["marketing-plan"],
    usage: [
      "适合课程作业、比赛初稿、社团活动方案。",
      "预算和人群不用写得很完整，先给出关键限制即可。",
      "生成后可直接复制到 Word，再补学校格式和封面。"
    ],
    outputSections: ["标题", "前言", "摘要", "营销目标", "环境分析", "SWOT分析", "竞品分析", "营销战略", "4P策略", "行动方案", "预算表", "风险预案", "效果预测", "总结"],
    schema: toolSchemas["marketing-plan"]
  },
  {
    id: "weekly-report",
    title: "实习周报Pro",
    shortTitle: "实习周报",
    href: "/weekly-report",
    description: "把零散工作记录整理成含成果、方案和导师点评占位的正式周报。",
    icon: CalendarCheck,
    fields: [
      { name: "workDone", label: "本周做了什么", placeholder: "例如：整理竞品资料、协助运营活动、制作数据周报", type: "textarea" },
      { name: "problems", label: "遇到的问题", placeholder: "例如：不熟悉数据口径、沟通需求变更较多", type: "textarea" },
      { name: "nextPlan", label: "下周计划", placeholder: "例如：继续跟进活动复盘，学习后台数据导出", type: "textarea" },
      { name: "position", label: "实习岗位", placeholder: "例如：新媒体运营实习生", type: "input" }
    ],
    example: toolExamples["weekly-report"],
    templates: toolTemplates["weekly-report"],
    usage: [
      "适合每周实习系统提交、学校实习记录、导师检查。",
      "输入可以是流水账，工具会自动整理成正式表达。",
      "如需月总结，可在本周内容里写近几周主要工作。"
    ],
    outputSections: ["本周成果", "遇到问题", "解决方案", "下周计划", "导师点评", "正式提交版"],
    schema: toolSchemas["weekly-report"]
  },
  {
    id: "social-practice",
    title: "社会实践报告生成器",
    shortTitle: "社会实践报告",
    href: "/social-practice",
    description: "生成包含封面、摘要、过程、数据分析和收获体会的社会实践报告。",
    icon: ClipboardList,
    fields: [
      { name: "practiceTheme", label: "实践主题", placeholder: "例如：社区垃圾分类宣传与居民认知调研", type: "input" },
      { name: "practicePlace", label: "实践地点", placeholder: "例如：杭州市西湖区某社区", type: "input" },
      { name: "practiceTime", label: "实践时间", placeholder: "例如：2026年7月10日-7月16日", type: "input" },
      { name: "practiceContent", label: "实践内容", placeholder: "例如：走访居民、发放问卷、协助宣传垃圾分类知识", type: "textarea" },
      { name: "practiceGains", label: "实践收获", placeholder: "例如：提升沟通能力，理解基层治理和公众参与的重要性", type: "textarea" }
    ],
    example: toolExamples["social-practice"],
    templates: toolTemplates["social-practice"],
    usage: [
      "适合暑期社会实践、课程实践报告、学院实践材料。",
      "实践内容可以先写成流水账，生成后会整理成正式报告。",
      "封面信息可复制到 Word 后再补姓名、学号、学院等。"
    ],
    outputSections: ["封面", "摘要", "实践背景", "实践过程", "数据分析", "收获体会", "总结"],
    schema: toolSchemas["social-practice"]
  },
  {
    id: "resume-optimize",
    title: "简历优化器",
    shortTitle: "简历优化",
    href: "/resume-optimize",
    description: "面向目标岗位润色项目经历、技能表达和自我介绍，减少空泛措辞。",
    icon: BriefcaseBusiness,
    fields: [
      { name: "name", label: "姓名", placeholder: "例如：李同学", type: "input" },
      { name: "school", label: "学校", placeholder: "例如：华东某大学", type: "input" },
      { name: "major", label: "专业", placeholder: "例如：市场营销", type: "input" },
      { name: "targetRole", label: "目标岗位", placeholder: "例如：产品运营实习生", type: "input" },
      { name: "projects", label: "项目经历", placeholder: "例如：校园二手交易小程序调研、社团公众号运营", type: "textarea" },
      { name: "skills", label: "技能", placeholder: "例如：Excel、PPT、问卷调研、数据分析、剪映", type: "textarea" }
    ],
    example: toolExamples["resume-optimize"],
    templates: toolTemplates["resume-optimize"],
    usage: [
      "适合投递实习、校招初稿优化、把经历写得更像岗位语言。",
      "项目经历尽量写清楚你做了什么、用了什么方法、有什么结果。",
      "生成后建议结合真实数据再微调，避免夸大。"
    ],
    outputSections: ["简历亮点", "自我介绍", "优化版经历", "岗位匹配建议", "面试表达建议", "可直接复制版本"],
    schema: toolSchemas["resume-optimize"]
  }
];

export const toolMap = Object.fromEntries(tools.map((tool) => [tool.id, tool])) as Record<ToolId, ToolDefinition>;

export function getTool(id: string) {
  return toolMap[id as ToolId];
}
