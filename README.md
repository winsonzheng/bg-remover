# AI 背景移除工具

基于 Next.js + Remove.bg API 的在线背景移除网站

## 功能特性

- ✨ 一键移除图片背景
- 🎨 实时预览对比
- 📥 支持下载处理后的图片
- ⚡ 无需后端服务器，纯 Vercel 部署
- 📱 响应式设计，支持移动端

## 技术栈

- **前端**: Next.js 15 + TypeScript + Tailwind CSS
- **API**: Remove.bg API
- **部署**: Vercel

## 快速开始

### 1. 获取 Remove.bg API Key

访问 [Remove.bg API](https://www.remove.bg/api) 注册并获取 API Key

免费额度：50 次/月

### 2. 配置环境变量

创建 `.env.local` 文件：

```bash
REMOVEBG_API_KEY=your_api_key_here
```

### 3. 安装依赖

```bash
npm install
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:3000`

## 部署到 Vercel

### 方法一：通过 Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

### 方法二：通过 GitHub

1. 推送代码到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 在 Vercel 项目设置中添加环境变量：
   - `REMOVEBG_API_KEY`: 你的 API Key

### 环境变量配置

在 Vercel Dashboard → Settings → Environment Variables 添加：

| Key | Value |
|-----|-------|
| `REMOVEBG_API_KEY` | 你的 Remove.bg API Key |

## API 使用说明

### Remove.bg 定价

- **免费版**: 50 次/月
- **订阅版**: 
  - 500 次/月 - $9/月
  - 5000 次/月 - $49/月
  - 无限次 - $199/月

### API 限制

- 最大文件大小: 12 MB
- 支持格式: JPG, PNG, WebP
- 最大分辨率: 25 megapixels

## 项目结构

```
bg-remover/
├── app/
│   ├── api/
│   │   └── remove-bg/
│   │       └── route.ts      # API 路由（调用 Remove.bg）
│   ├── page.tsx              # 主页面
│   └── layout.tsx
├── .env.local                # 环境变量（本地）
├── .gitignore
└── README.md
```

## 功能扩展建议

1. **用户体验**：
   - 添加拖拽上传
   - 显示剩余 API 额度
   - 添加图片裁剪功能
   - 支持批量处理

2. **商业化**：
   - 用户登录系统
   - 付费会员（更多额度）
   - 自定义背景颜色/图片
   - 历史记录（需要数据库）

3. **性能优化**：
   - 添加图片压缩（减少 API 调用成本）
   - 使用 Next.js Image 优化
   - 添加 loading 动画

## 常见问题

**Q: API Key 泄露怎么办？**  
A: 在 Remove.bg 后台重新生成新的 Key，并更新 Vercel 环境变量

**Q: 免费额度用完了？**  
A: 可以注册多个账号，或升级付费计划

**Q: 如何降低 API 调用成本？**  
A: 
- 限制上传图片大小
- 添加用户登录，限制每日使用次数
- 使用图片压缩减少处理时间

## License

MIT

## 相关链接

- [Remove.bg API 文档](https://www.remove.bg/api)
- [Next.js 文档](https://nextjs.org/docs)
- [Vercel 部署指南](https://vercel.com/docs)
