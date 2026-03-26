# 🚀 国际中文教师证书真题演练系统 - 部署指南

## 部署目标

将项目部署到公网，让外部用户可以通过手机和电脑访问。

---

## 📋 前提条件

1. **项目代码已提交到 Git 仓库**
2. **拥有 GitHub 账号**
3. **Node.js 版本：18.x 或更高**

---

## 🎯 推荐方案：Vercel 部署（免费、快速、HTTPS）

### 步骤 1：推送到 GitHub

```bash
# 初始化 Git 仓库（如果还没有）
cd C:\Users\Administrator\WorkBuddy\20260326084208
git init
git add .
git commit -m "Initial commit: 国际中文教师证书真题演练系统"

# 推送到 GitHub
# 需要在 GitHub 创建新仓库，然后：
git remote add origin https://github.com/你的用户名/你的仓库名.git
git branch -M main
git push -u origin main
```

### 步骤 2：部署到 Vercel

1. **访问 Vercel 官网**
   - 打开浏览器访问：https://vercel.com
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add New" → "Project"
   - 选择刚才创建的 GitHub 仓库
   - 点击 "Import"

3. **配置项目**
   ```
   Framework Preset: Vite
   Root Directory: ./ (保持默认)
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

4. **点击 "Deploy"**
   - 等待约 1-2 分钟
   - 部署完成后，Vercel 会提供一个 URL，例如：
     `https://国际中文教师证书真题演练系统.vercel.app`

### 步骤 3：配置自定义域名（可选）

1. **在 Vercel 项目设置中**
   - 点击 "Settings" → "Domains"
   - 添加您的域名，例如：`exams.chineseteacher.com`
   
2. **配置 DNS**
   - 登录域名提供商（如阿里云、腾讯云）
   - 添加 CNAME 记录：
     ```
     名称：exams
     类型：CNAME
     值：cname.vercel-dns.com
     ```

---

## 🌐 备选方案：Netlify 部署（免费、稳定）

### 步骤 1：推送到 GitHub（同上）

### 步骤 2：部署到 Netlify

1. **访问 Netlify 官网**
   - 打开浏览器访问：https://netlify.com
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add new site" → "Import an existing project"
   - 选择 GitHub 仓库
   - 点击 "Import site"

3. **配置构建设置**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **点击 "Deploy site"**
   - 等待约 1-2 分钟
   - 部署完成后，Netlify 会提供一个 URL，例如：
     `https://international-chinese-teacher-exams.netlify.app`

---

## 📱 移动端适配测试

部署完成后，需要在手机上测试：

### 测试清单

- [ ] 首页加载速度
- [ ] 模拟考试功能
- [ ] 备考资源中心访问
- [ ] 备考资源 PDF 下载
- [ ] 真题练习功能
- [ ] 响应式布局在不同屏幕尺寸下的表现

### 测试方法

1. **使用浏览器开发者工具**
   - 在 Chrome 中按 F12
   - 点击 "Toggle device toolbar" (Ctrl+Shift+M)
   - 选择不同的设备尺寸进行测试

2. **使用真实设备**
   - 将手机和电脑连接到同一 Wi-Fi
   - 在手机浏览器中输入部署后的 URL

---

## 🔐 安全考虑

### HTTPS 配置

Vercel 和 Netlify 都会自动配置 HTTPS，无需额外操作。

### 敏感信息保护

1. **API 密钥**
   - 不要在代码中硬编码 API 密钥
   - 使用环境变量存储敏感信息

2. **用户数据**
   - 如果涉及用户登录和数据存储，需要配置数据库
   - 考虑使用 Supabase、Firebase 等 BaaS 服务

---

## 📊 监控和分析

### Vercel Analytics

1. 在 Vercel 项目设置中启用 Analytics
2. 可以查看：
   - 页面访问量
   - 访问者地理位置
   - 设备类型分布
   - 性能指标

### 自定义分析

可以集成 Google Analytics 或百度统计：

```html
<!-- 在 index.html 中添加 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXX');
</script>
```

---

## 🔄 持续集成/持续部署 (CI/CD)

### GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm install
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: ./
```

---

## 📞 支持和维护

### 常见问题

**Q: 部署后页面显示 404 错误？**
A: 检查 `vite.config.ts` 中的 `base` 配置，确保路径正确。

**Q: 静态资源加载失败？**
A: 确保所有资源路径使用相对路径，不要使用绝对路径。

**Q: 如何更新部署？**
A: 只需推送代码到 GitHub，Vercel/Netlify 会自动触发重新部署。

### 联系方式

- 技术支持：support@example.com
- 项目文档：https://docs.example.com
- 问题反馈：https://github.com/你的用户名/你的仓库名/issues

---

## 📝 更新日志

### v1.0.0 (2026-03-26)

- ✅ 初始版本上线
- ✅ 真题练习功能
- ✅ 备考资源中心
- ✅ 响应式设计
- ✅ 移动端适配

---

## 🎉 下一步计划

- [ ] 添加用户登录功能
- [ ] 实现学习进度同步
- [ ] 集成 AI 学习助手
- [ ] 开发社区问答功能
- [ ] 支持离线下载备考资源

---

**祝您的项目部署顺利！** 🚀
