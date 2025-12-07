# 照片漫画化 - 设置指南

这是一个使用 Next.js 14 和阿里云通义万相 API 构建的照片转二次元漫画风格应用。

## 🚀 快速开始

### 1. 安装依赖

```bash
cd anime-web
npm install
```

### 2. 配置环境变量

复制 `.env.local.example` 到 `.env.local` 并填写：

```bash
cp .env.local.example .env.local
```

然后编辑 `.env.local`：

```env
# 阿里云 DashScope API Key
DASHSCOPE_API_KEY=sk-xxxxxxxxxxxxxxxx

# Vercel Blob Token (本地开发需要)
BLOB_READ_WRITE_TOKEN=vercel_blob_xxxxxxxx
```

#### 获取阿里云 API Key：

1. 访问 [阿里云 DashScope 控制台](https://dashscope.console.aliyun.com/apiKey)
2. 登录/注册阿里云账号
3. 创建 API Key
4. 复制 Key 到 `.env.local`

#### 获取 Vercel Blob Token：

**方式 1: 部署到 Vercel（推荐）**
- 部署后自动配置，无需手动设置

**方式 2: 本地开发**
1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 创建项目
3. 进入 Storage → Blob
4. 创建 Blob Store
5. 复制 Token 到 `.env.local`

### 3. 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 📦 技术栈

- **框架**: Next.js 14 (App Router)
- **UI**: Tailwind CSS + Framer Motion
- **存储**: Vercel Blob Storage
- **AI**: 阿里云通义万相 (wanx-style-repaint-v1)
- **上传**: react-dropzone
- **类型**: TypeScript

## 🎨 功能特性

- ✨ 拖拽上传图片
- 🎭 AI 转换为二次元漫画风格
- 🔄 实时对比滑块查看效果
- 🌙 暗黑模式 + 磨砂玻璃质感
- 🎬 流畅的动画效果
- 📱 响应式设计

## 📁 项目结构

```
anime-web/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # API 路由 - 处理图片上传和 AI 生成
│   ├── page.tsx                  # 主页面 - 上传和展示界面
│   ├── layout.tsx                # 根布局
│   └── globals.css               # 全局样式
├── components/
│   └── ComparisonSlider.tsx      # 对比滑块组件
├── .env.local                    # 环境变量（需自行创建）
└── package.json                  # 依赖配置
```

## 🔧 API 说明

### POST /api/generate

上传图片并生成漫画风格版本。

**请求**：
- Content-Type: multipart/form-data
- Body: file (图片文件)

**响应**：
```json
{
  "success": true,
  "originalUrl": "https://...",
  "resultUrl": "https://..."
}
```

## 🎯 使用流程

1. **上传图片**: 拖拽或点击上传区域选择图片
2. **AI 处理**: 系统自动上传到 Vercel Blob，调用阿里云 API 生成
3. **查看结果**: 使用对比滑块查看原图和漫画版本
4. **下载保存**: 点击"下载图片"保存结果

## ⚡ 性能优化

- 异步任务处理（最长 60 秒）
- 每 2 秒轮询任务状态
- 图片自动优化和压缩
- Next.js Image 组件优化加载

## 🚀 部署到 Vercel

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

部署后需要在 Vercel Dashboard 中设置环境变量：
- `DASHSCOPE_API_KEY`: 你的阿里云 API Key
- Blob Storage 会自动配置

## 📝 注意事项

1. **API Key 安全**: 不要将 `.env.local` 提交到 Git
2. **文件大小**: 建议上传小于 5MB 的图片
3. **处理时间**: 通常需要 30-60 秒生成
4. **API 配额**: 注意阿里云 API 的调用限制

## 🐛 故障排查

**问题**: "未提供文件"
- 检查是否正确选择了图片文件

**问题**: "AI 服务调用失败"
- 检查 `DASHSCOPE_API_KEY` 是否正确
- 确认阿里云账号有足够的配额

**问题**: "任务超时"
- 网络问题或服务繁忙，请重试
- 尝试上传更小的图片

**问题**: Blob 上传失败
- 检查 `BLOB_READ_WRITE_TOKEN` 配置
- 确认 Vercel 项目已创建 Blob Store

## 📚 相关链接

- [Next.js 文档](https://nextjs.org/docs)
- [阿里云通义万相](https://help.aliyun.com/zh/dashscope/developer-reference/api-details-9)
- [Vercel Blob](https://vercel.com/docs/storage/vercel-blob)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

## 📄 许可

MIT License

