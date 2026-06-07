# 部署说明

## 本地运行步骤

1. 安装依赖：

```bash
npm install
```

2. 创建本地环境变量文件：

```bash
cp .env.example .env.local
```

3. 填写 `.env.local` 中的 `OPENAI_API_KEY`。

4. 启动开发服务：

```bash
npm run dev
```

5. 本地访问：

```text
http://localhost:3000
```

## 生产构建检查

部署前建议执行：

```bash
npm run lint
npm run build
```

当前项目为标准 Next.js App Router 项目，无需自定义 Vercel 配置即可部署。

## Vercel 部署步骤

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 登录 Vercel，点击 `Add New Project`。
3. 选择该项目仓库并导入。
4. Framework Preset 选择 `Next.js`。
5. Build Command 使用默认值：

```bash
npm run build
```

6. Output Directory 保持默认，不需要填写。
7. 在 Vercel 项目的 `Settings -> Environment Variables` 中配置环境变量。
8. 点击 Deploy。

## OpenAI API 配置步骤

1. 准备 OpenAI API Key。
2. 在本地 `.env.local` 或 Vercel 环境变量中添加：

```bash
OPENAI_API_KEY=你的OpenAI_API_Key
OPENAI_MODEL=gpt-4o-mini
OPENAI_BASE_URL=
```

3. 如果没有配置 `OPENAI_API_KEY`，项目会自动返回 mock 示例内容，不会导致页面报错。

## 环境变量说明

| 变量名 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `OPENAI_API_KEY` | 否 | 无 | OpenAI API Key。未配置时使用 mock 输出。 |
| `OPENAI_MODEL` | 否 | `gpt-4o-mini` | 服务端生成文档时使用的模型。 |
| `OPENAI_BASE_URL` | 否 | 无 | 兼容 OpenAI 格式的第三方接口地址。使用官方 OpenAI 时留空。 |

## Vercel 兼容性检查

- 环境变量只在服务端 API 路由中读取，没有暴露到浏览器端。
- 项目不依赖数据库、登录、支付或后台服务。
- 项目没有运行时写文件逻辑。
- Next.js 配置保持默认兼容 Vercel。
- `work/`、`.next/`、`node_modules/` 和本地 `.env` 文件已加入 `.gitignore`。
