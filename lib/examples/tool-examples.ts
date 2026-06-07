import type { ToolId } from "@/lib/tools/definitions";

export type ToolTemplate = {
  id: string;
  title: string;
  description: string;
  values: Record<string, string>;
};

export const toolExamples: Record<ToolId, Record<string, string>> = {
  "marketing-plan": {
    productName: "轻醒咖啡校园快闪店",
    campaignTheme: "期末醒脑补给站",
    targetAudience: "18-24岁在校大学生，主要是期末复习、考研自习和社团活动人群，关注性价比与社交分享。",
    campaignTime: "2026年6月中旬，为期7天",
    budget: "8000元",
    sellingPoints: "低糖轻负担、提神效果稳定、校园优惠价、杯套可打卡、买二送一适合宿舍拼单。"
  },
  "weekly-report": {
    workDone: "整理小红书和抖音平台竞品内容，协助完成6篇推文初稿，参与618活动数据整理，制作基础数据周报。",
    problems: "刚开始不熟悉后台数据指标，对阅读量、互动率和转化数据的关系理解不够深入；部分需求变化较快，需要提高沟通确认效率。",
    nextPlan: "继续跟进618活动复盘，学习数据看板使用方法，优化选题表，提升内容标题和封面建议质量。",
    position: "新媒体运营实习生"
  },
  "social-practice": {
    practiceTheme: "社区垃圾分类宣传与居民认知调研",
    practicePlace: "杭州市西湖区某社区",
    practiceTime: "2026年7月10日-7月16日",
    practiceContent: "走访社区居民，发放垃圾分类认知问卷，协助社区工作人员开展宣传活动，整理居民反馈并参与志愿服务。",
    practiceGains: "提升了沟通表达和资料整理能力，对基层社区治理、公众参与和环保宣传有了更具体的理解。"
  },
  "resume-optimize": {
    name: "李同学",
    school: "华东某大学",
    major: "市场营销",
    targetRole: "产品运营实习生",
    projects: "参与校园二手交易小程序调研，负责问卷设计和用户访谈，整理80份有效问卷；运营学院公众号两个月，参与选题、排版和数据复盘。",
    skills: "Excel、PPT、问卷调研、用户访谈、基础数据分析、公众号排版、剪映。"
  }
};

export const toolTemplates: Record<ToolId, ToolTemplate[]> = {
  "marketing-plan": [
    {
      id: "default",
      title: "营销策划书模板",
      description: "课程作业、社团活动、校园品牌活动都能先套用。",
      values: toolExamples["marketing-plan"]
    }
  ],
  "weekly-report": [
    {
      id: "default",
      title: "实习周报模板",
      description: "把流水账整理成学校或企业可提交的正式周报。",
      values: toolExamples["weekly-report"]
    }
  ],
  "social-practice": [
    {
      id: "default",
      title: "社会实践报告模板",
      description: "适合暑期实践、社区调研、志愿服务等实践材料。",
      values: toolExamples["social-practice"]
    }
  ],
  "resume-optimize": [
    {
      id: "default",
      title: "简历模板",
      description: "面向实习投递，突出项目、技能和岗位匹配度。",
      values: toolExamples["resume-optimize"]
    }
  ]
};
