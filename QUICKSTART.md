# 🚀 快速开始指南

## 第一步：配置环境变量

1. 创建 `.env.local` 文件：

```bash
cp .env.local.example .env.local
```

2. 编辑 `.env.local`，填入你的 API 密钥：

```env
DASHSCOPE_API_KEY=sk-your-dashscope-key
BLOB_READ_WRITE_TOKEN=vercel_blob_your-token
```

### 获取 DashScope API Key

1. 访问：https://dashscope.console.aliyun.com/apiKey
2. 登录阿里云账号
3. 创建 API Key
4. 复制到 `.env.local`

### 获取 Vercel Blob Token

**本地开发**：
1. 访问：https://vercel.com/dashboard
2. 创建项目 → Storage → Blob
3. 创建 Blob Store
4. 复制 Token 到 `.env.local`

**部署到 Vercel（推荐）**：
- 自动配置，无需手动设置

## 第二步：安装依赖

```bash
npm install
```

## 第三步：启动开发服务器

```bash
npm run dev
```

访问：http://localhost:3000

## 第四步：使用应用

1. 📤 拖拽或点击上传你的照片
2. ✨ 点击"开始生成"按钮
3. ⏱️ 等待 30-60 秒 AI 处理
4. 🎨 使用对比滑块查看效果
5. 💾 点击"下载图片"保存结果

## 🚀 部署到 Vercel

```bash
npm i -g vercel
vercel
```

记得在 Vercel Dashboard 设置 `DASHSCOPE_API_KEY` 环境变量！

## ⚠️ 常见问题

**Q: 提示 "AI 服务调用失败"？**
A: 检查 `DASHSCOPE_API_KEY` 是否正确，确认账号有足够配额

**Q: 提示 "任务超时"？**
A: 网络问题或图片太大，建议使用小于 5MB 的图片

**Q: Blob 上传失败？**
A: 检查 `BLOB_READ_WRITE_TOKEN` 配置，或部署到 Vercel

## 📚 更多帮助

查看 `README_SETUP.md` 了解详细技术文档。

---

💡 提示：第一次使用建议先用小图片测试！

