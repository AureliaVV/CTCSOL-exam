# 国际中文教师证书真题演练系统 - 长期记忆

## 项目概述

**项目名称**: 国际中文教师证书真题演练系统
**项目路径**: c:\Users\Administrator\WorkBuddy\20260326084208
**启动方式**: npm run dev
**访问地址**: http://localhost:5177 (本地访问)
**外部访问**: http://[电脑IP]:5177 (需要配置 host: 0.0.0.0)

## 技术栈

- **前端框架**: React + TypeScript
- **构建工具**: Vite
- **UI 框架**: Tailwind CSS
- **图标库**: Lucide React
- **状态管理**: Zustand
- **路由**: React Router v6
- **部署平台**: Vercel / Netlify (可选)

## 项目结构

```
c:\Users\Administrator\WorkBuddy\20260326084208\
├── app/                     # 旧版本的代码（已废弃）
├── src/                     # 主要源代码
│   ├── components/          # 可复用组件
│   │   ├── StudyResourcesCard.tsx  # 备考资源卡片组件
│   ├── data/                # 数据文件
│   │   └── questions.ts           # 真题数据
│   ├── pages/               # 页面组件
│   │   ├── HomePage.tsx            # 首页
│   │   ├── ModeSelectPage.tsx      # 模式选择页
│   │   ├── ExamPage.tsx            # 考试页
│   │   ├── ResultPage.tsx          # 结果页
│   │   ├── HistoryPage.tsx         # 历史记录页
│   │   └── StudyResourcesPage.tsx  # 备考资源页
│   ├── store/               # 状态管理
│   │   └── examStore.ts            # 考试状态管理
│   └── App.tsx              # 主应用组件（包含路由配置）
├── .workbuddy/             # WorkBuddy 相关文件
│   ├── artifacts/           # 生成的资源文件
│   │   ├── 高频考点分析.md
│   │   ├── 2026年模拟练习卷.md
│   │   └── 知识点复习提纲.md
│   ├── memory/              # 工作记忆
│   │   ├── MEMORY.md              # 长期记忆
│   │   └── 2026-03-26.md         # 工作记录
│   └── brain/               # 协作脑图（如果有）
├── public/                 # 静态资源
├── index.html              # 入口 HTML 文件
├── package.json            # 项目依赖
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
└── 备考资源.html           # 备考资源整合页面（独立文件）
```

## 核心功能

### 1. 真题演练系统

**功能模块**:
- 首页展示历年真题列表
- 支持两种练习模式：
  - 即时解析模式：答题后立即显示答案和解析
  - 标准计时模式：模拟真实考试场景
- 历史记录功能：查看之前的练习记录和分数

**数据源**: 
- 71 道真题（2021-2025）
- 存储在 `src/data/questions.ts` 中

### 2. 备考资源中心

**文件**: `备考资源.html` (独立文件)
**路由**: `/study-resources`

**内容包括**:
- 高频考点分析：7 个核心模块，按优先级排序
- 模拟练习卷：70 道题目，包含参考答案和解析
- 知识点复习提纲：9 大模块，100+ 重点知识点
- 易错点警示：7 个高频易错点及应对策略
- 复习建议：30 天复习时间分配和答题技巧

**访问方式**:
- 首页点击 "2026年3月备考资源中心" 卡片
- 直接访问 URL: `/study-resources`
- 打开独立的 HTML 文件：`备考资源.html`

### 3. 外部设备访问

**配置步骤**:
1. 修改 `vite.config.ts`，添加 `server.host: '0.0.0.0'`
2. 重启开发服务器：`npm run dev`
3. 查找电脑 IP 地址（使用 `ipconfig` 命令）
4. 在手机或其他设备上访问：`http://[电脑IP]:5177`

**注意事项**:
- 确保所有设备连接到同一个 Wi-Fi 网络
- 如果需要跨网络访问，可以使用 ngrok 等内网穿透工具
- 长期稳定访问建议部署到 Vercel 或 Netlify

## 用户偏好

**用户**: Administrator (用户 / 您)
**位置**: 中国
**环境**: Windows + PowerShell
**工作目录**: `c:\Users\Administrator\WorkBuddy\20260326084208`

**开发习惯**:
- 使用 React + TypeScript
- 使用 Tailwind CSS 进行样式设计
- 使用 Lucide React 图标库
- 喜欢现代化 UI 设计
- 注重响应式设计

**需求特点**:
- 需要通过手机和其他设备访问应用
- 希望先体验功能，再考虑长期运营
- 关注备考资源和学习效果
- 希望系统易于使用和维护

## 常见问题和解决方案

### Q1: 如何修改备考资源内容？

A: 备考资源主要存储在两个地方：
1. 独立 HTML 文件：`备考资源.html`（直接修改 HTML）
2. Markdown 文件：`.workbuddy/artifacts/` 目录下的三个文件

### Q2: 如何添加新的真题？

A: 编辑 `src/data/questions.ts` 文件，按照现有格式添加新的真题数据。

### Q3: 如何部署到生产环境？

A: 建议使用 Vercel 或 Netlify：
1. 将代码推送到 GitHub
2. 在 Vercel/Netlify 导入项目
3. 自动完成部署

### Q4: 如何备份备考资源？

A: 定期备份以下文件：
- `备考资源.html`
- `.workbuddy/artifacts/` 目录
- `src/data/questions.ts`

### Q5: 如何查看历史练习记录？

A: 在首页点击右上角的 "查看历史" 按钮，会跳转到历史记录页面。

## 重要文件路径

**源代码**:
- 首页: `src/pages/HomePage.tsx`
- 备考资源页: `src/pages/StudyResourcesPage.tsx`
- 主应用: `src/App.tsx`
- 真题数据: `src/data/questions.ts`
- 状态管理: `src/store/examStore.ts`

**资源文件**:
- 备考资源整合页: `备考资源.html`
- 高频考点分析: `.workbuddy/artifacts/高频考点分析.md`
- 模拟练习卷: `.workbuddy/artifacts/2026年模拟练习卷.md`
- 知识点复习提纲: `.workbuddy/artifacts/知识点复习提纲.md`

**配置文件**:
- Vite 配置: `vite.config.ts`
- TypeScript 配置: `tsconfig.json`
- 项目依赖: `package.json`

## 开发注意事项

1. **端口占用**: 确保端口 5177 没有被其他应用占用
2. **热更新**: 开发时使用 `npm run dev`，支持热更新
3. **类型检查**: 使用 TypeScript，注意类型定义
4. **响应式设计**: 使用 Tailwind CSS，注意不同屏幕尺寸的适配
5. **外部访问**: 需要配置 `server.host: '0.0.0.0'`

## 部署建议

**短期方案** (开发/测试):
- 使用 Vite 开发服务器
- 配置 host: '0.0.0.0' 允许外部访问
- 使用 ngrok 等工具进行内网穿透

**长期方案** (生产环境):
- 部署到 Vercel (免费、快速、HTTPS)
- 部署到 Netlify (免费、稳定)
- 部署到云服务器 (需要购买、完全控制)

## 未来改进方向

1. **用户系统**: 添加登录和注册功能
2. **学习进度**: 记录和同步学习进度
3. **AI 助手**: 集成 AI 提供个性化学习建议
4. **社区功能**: 用户交流和讨论
5. **更多资源**: 添加更多备考资源和练习题
6. **移动端优化**: 优化移动端用户体验

## 相关文档

- Vite 官方文档: https://vitejs.dev/
- React Router 文档: https://reactrouter.com/
- Tailwind CSS 文档: https://tailwindcss.com/
- Lucide React 文档: https://lucide.dev/
- Vercel 部署指南: https://vercel.com/docs
- Netlify 部署指南: https://docs.netlify.com/

## 更新日志

### 2026-03-26
- 创建了备考资源整合页面
- 添加了备考资源中心模块到首页
- 配置了外部设备访问支持
- 整理了高频考点、模拟练习卷、知识点复习提纲和易错点

---

**最后更新**: 2026年3月26日
**维护者**: Claude AI Assistant
