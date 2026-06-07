import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, Clock, Copy, FileText, ShieldAlert, Sparkles } from "lucide-react";
import { tools } from "@/lib/tools/definitions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const fasterPoints = [
  { icon: FileText, title: "按材料格式输出", text: "直接生成有标题、章节、表格的正式稿，不用自己重新组织。" },
  { icon: Clock, title: "少填信息也能成稿", text: "只收集交作业、交周报、投简历最关键的字段。" },
  { icon: Copy, title: "复制到 Word 即用", text: "结果用 Markdown 排版，粘贴后容易继续调整格式。" }
];

const audiences = ["课程作业需要策划书的学生", "正在写实习周报和总结的实习生", "准备投递实习或校招的求职者"];
const steps = ["选择材料类型", "插入示例或填写关键信息", "生成正式稿并复制提交"];

export function HomePage() {
  return (
    <main>
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-sky-100 bg-white px-3 py-1.5 text-sm text-sky-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              周报 / 策划书 / 实践报告 / 简历
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
                大学生材料提交助手
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                一键生成周报、策划书、实践报告和简历。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/marketing-plan">
                  生成第一份材料
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="#tools">查看工具</Link>
              </Button>
            </div>
            <div className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                生成内容请结合真实经历修改后再提交。请勿输入身份证号、手机号、银行卡号、密码等敏感信息。
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
            <div className="rounded-md bg-slate-50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">生成结果预览</span>
                <span className="rounded-sm bg-emerald-100 px-2 py-1 text-xs text-emerald-700">可复制</span>
              </div>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="h-4 w-3/5 rounded bg-slate-300" />
                <div className="h-3 w-full rounded bg-slate-200" />
                <div className="h-3 w-11/12 rounded bg-slate-200" />
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="h-12 rounded border border-slate-200 bg-white" />
                  <div className="h-12 rounded border border-slate-200 bg-white" />
                  <div className="h-12 rounded border border-slate-200 bg-white" />
                </div>
                <div className="h-3 w-10/12 rounded bg-slate-200" />
                <div className="h-3 w-8/12 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">核心工具</h2>
            <p className="mt-2 text-sm text-slate-600">聚焦大学生最常见、最急用的四类提交材料。</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card key={tool.id} className="shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
                <CardHeader>
                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-md bg-sky-50 text-sky-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle>{tool.title}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={tool.href}>
                      使用工具
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-3">
        <h2 className="text-2xl font-bold text-slate-950">为什么比直接问 AI 更快</h2>
        </div>
        {fasterPoints.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <Icon className="mb-4 h-5 w-5 text-sky-700" />
              <h3 className="font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          );
        })}
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-3">
          <ClipboardList className="h-5 w-5 text-sky-700" />
          <h2 className="text-2xl font-bold text-slate-950">模板中心</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => {
            const template = tool.templates[0];
            return (
              <div key={tool.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-slate-950">{template.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{template.description}</p>
                <Button asChild variant="outline" className="mt-4 w-full">
                  <Link href={`${tool.href}?template=${template.id}`}>
                    一键套用
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">适合谁用</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">把常见材料从“想半天怎么开头”推进到“先有一版能交”。</p>
        </div>
        <div className="grid gap-3">
          {audiences.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span className="text-sm text-slate-700">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-950">使用流程</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-sky-600 text-sm font-semibold text-white">
                {index + 1}
              </div>
              <h3 className="font-semibold text-slate-950">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {index === 0 && "从策划书、周报、实践报告、简历中选择你现在要提交的材料。"}
                {index === 1 && "用模板快速起步，只替换成你的真实经历和要求。"}
                {index === 2 && "生成后复制标题或全文，粘贴到 Word 做最后格式调整。"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-950">常见问题</h2>
        <div className="mt-4 grid gap-3">
          {[
            ["没有 OpenAI API Key 可以用吗？", "可以。本地没有配置 OPENAI_API_KEY 时，会自动展示 mock 示例结果，页面不会报错。"],
            ["生成内容能直接提交吗？", "可以作为可提交初稿使用，建议你按学校或公司格式补充封面、姓名、日期等信息。"],
            ["会保存我的输入吗？", "当前 MVP 不做数据库存储，生成请求只用于当次生成。"]
          ].map(([question, answer]) => (
            <div key={question} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-slate-950">{question}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
