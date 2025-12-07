# 🎨 照片漫画化 - AI 风格转换应用

一个基于 Next.js 和阿里云通义万相 API 的照片转二次元漫画风格应用。

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## ✨ 功能特性

- 🎨 **多种艺术风格**：支持 10 种不同的转换风格（二次元、3D童话、国画古风等）
- 🖼️ **实时对比**：左右并排对比原图和生成效果
- 📱 **响应式设计**：完美支持手机、平板和桌面端
- ⚡ **快速生成**：15-20 秒即可完成转换
- 🎬 **流畅动画**：精美的交互动画效果
- 💾 **一键下载**：轻松保存生成的作品

## 🎨 支持的风格

| 风格 | 描述 |
|------|------|
| 🎨 复古漫画 | 经典漫画风格 |
| 🧸 3D童话 | 立体童话效果 |
| ✨ 二次元 | 动漫风格 |
| 🌸 小清新 | 清新自然 |
| 🤖 未来科技 | 科技感十足 |
| 🏮 国画古风 | 中国古典风格 |
| ⚔️ 将军百战 | 战争史诗风格 |
| 🎪 炫彩卡通 | 色彩鲜艳的卡通 |
| 🎋 清雅国风 | 典雅的中国风 |
| 🧧 喜迎新年 | 新年主题风格 |

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd anime-web
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

创建 `.env.local` 文件：

```env
# 阿里云 DashScope API Key
DASHSCOPE_API_KEY=sk-your-api-key-here

# Vercel Blob Storage Token (可选)
BLOB_READ_WRITE_TOKEN=your-blob-token-here
```

**获取 API Key**：
- 阿里云 DashScope: https://dashscope.console.aliyun.com/apiKey
- Vercel Blob: https://vercel.com/dashboard (部署后自动配置)

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 📦 技术栈

- **框架**: [Next.js 16](https://nextjs.org/) - React 服务端渲染框架
- **语言**: [TypeScript](https://www.typescriptlang.org/) - 类型安全
- **样式**: [Tailwind CSS](https://tailwindcss.com/) - 原子化 CSS
- **动画**: [Framer Motion](https://www.framer.com/motion/) - 流畅动画
- **上传**: [react-dropzone](https://react-dropzone.js.org/) - 拖拽上传
- **AI**: [阿里云通义万相](https://help.aliyun.com/zh/dashscope/) - 图像生成
- **存储**: [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) - 图片存储
- **图片处理**: [Sharp](https://sharp.pixelplumbing.com/) - 图片压缩优化

## 📁 项目结构

```
anime-web/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # API 路由 - 图片生成逻辑
│   ├── page.tsx                  # 主页面
│   ├── layout.tsx                # 根布局
│   └── globals.css               # 全局样式
├── components/
│   └── ComparisonSlider.tsx      # 对比展示组件
├── public/
│   └── uploads/                  # 本地图片存储（开发环境）
├── .env.local                    # 环境变量（需自行创建）
├── next.config.ts                # Next.js 配置
└── package.json                  # 依赖配置
```

## 🎯 使用流程

1. **上传照片** - 拖拽或点击上传照片
2. **选择风格** - 从 10 种风格中选择喜欢的
3. **开始生成** - 点击按钮，等待 15-20 秒
4. **查看对比** - 左右并排对比原图和生成效果
5. **下载保存** - 一键下载生成的艺术作品

## 🔧 API 说明

### POST /api/generate

生成漫画风格图片

**请求**：
- Content-Type: `multipart/form-data`
- Body:
  - `file`: 图片文件
  - `styleIndex`: 风格索引（0-9）

**响应**：
```json
{
  "success": true,
  "originalUrl": "https://...",
  "resultUrl": "https://..."
}
```

## 🌐 部署

### 部署到 Vercel（推荐）

1. 推送代码到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 配置环境变量 `DASHSCOPE_API_KEY`
4. 自动部署完成

Vercel Blob 会自动配置，无需手动设置。

### 环境变量配置

在 Vercel Dashboard → Settings → Environment Variables 添加：

- `DASHSCOPE_API_KEY`: 你的阿里云 API Key

## ⚙️ 配置说明

### 图片质量调整

在 `app/api/generate/route.ts` 中可以调整：

```typescript
const maxSize = 1536;  // 图片最大尺寸（像素）
const quality = 85;    // JPEG 质量（1-100）
```

### 风格自定义

在 `app/page.tsx` 中的 `STYLE_OPTIONS` 数组可以调整风格选项。

## 📝 注意事项

- ⚠️ 不要将 `.env.local` 提交到 Git
- 📏 建议上传小于 5MB 的图片
- ⏱️ 生成通常需要 15-30 秒
- 💰 注意阿里云 API 的调用配额

## 🐛 故障排查

**API Key 无效**
- 检查 `.env.local` 中的 `DASHSCOPE_API_KEY` 是否正确
- 确认已开通通义万相服务

**生成超时**
- 检查网络连接
- 尝试上传更小的图片
- 重新生成

**图片无法加载**
- 检查 `next.config.ts` 中的图片域名配置
- 确认 Vercel Blob 或本地存储正常

## 📄 开源协议

MIT License

## 🙏 致谢

- [Next.js](https://nextjs.org/)
- [阿里云通义万相](https://dashscope.aliyun.com/)
- [Vercel](https://vercel.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ using Next.js and Alibaba Cloud AI**
