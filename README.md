# 材料提交助手

面向中国大学生、实习生、求职者的文档生成 MVP。第一版包含：

- 营销策划书生成器
- 实习周报/总结生成器
- 简历优化器

## 本地运行步骤

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。

## 本地验证命令

```bash
npm run lint
npm run build
npm run start
```

`npm run dev` 用于开发调试；`npm run build` 用于确认生产编译；`npm run start` 会启动生产构建后的服务。

## 环境变量

复制 `.env.example` 为 `.env.local`：

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
```

如果没有配置 `OPENAI_API_KEY`，接口会返回内置 mock 示例结果，页面不会报错。

## 页面路由

- `/`：首页
- `/marketing-plan`：营销策划书生成器
- `/weekly-report`：实习周报/总结生成器
- `/social-practice`：社会实践报告生成器
- `/resume-optimize`：简历优化器
- `/api/generate`：统一生成接口

## 项目结构

```text
app/
  api/generate/route.ts
  marketing-plan/page.tsx
  weekly-report/page.tsx
  resume-optimize/page.tsx
components/
  home/
  tools/
  ui/
lib/
  ai/
  examples/
  prompts/
  schemas/
  tools/
```

新增工具时，优先在 `lib/tools/definitions.ts` 添加工具元信息，再分别在 `lib/schemas`、`lib/examples`、`lib/prompts` 中补充校验、示例、模板和提示词配置。
