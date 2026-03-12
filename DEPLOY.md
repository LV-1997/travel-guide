# 🚀 快速部署指南

## 方式一：使用 GitHub 网站（最简单，无需安装任何工具）

### 步骤 1：创建 GitHub 仓库
1. 访问 https://github.com
2. 登录你的 GitHub 账号（没有的话先注册）
3. 点击右上角 **+** → **New repository**
4. 填写仓库名，例如：`travel-guide`
5. 选择 **Public**（公开）
6. **不要**勾选 "Initialize this repository with a README"
7. 点击 **Create repository**

### 步骤 2：推送代码到 GitHub
在 GitHub 仓库页面，找到 **"push an existing repository from the command line"** 部分，复制命令并运行：

```bash
cd "C:\Users\HongYunVM\.openclaw\workspace\travel-guide"
git remote add origin https://github.com/你的用户名/travel-guide.git
git branch -M main
git push -u origin main
```

**注意**：将 `你的用户名` 替换为你的 GitHub 用户名

### 步骤 3：启用 GitHub Pages
1. 在 GitHub 仓库页面，点击 **Settings**（设置）
2. 左侧菜单找到 **Pages**
3. 在 **Build and deployment** 下：
   - Source: 选择 **Deploy from a branch**
   - Branch: 选择 **main**，文件夹选择 **/(root)**
4. 点击 **Save**

### 步骤 4：访问你的网站
等待 1-2 分钟，页面刷新后会显示你的网站地址，格式为：
```
https://你的用户名.github.io/travel-guide/
```

点击链接即可访问你的网站！🎉

---

## 方式二：使用 GitHub Desktop（图形界面，适合新手）

### 步骤 1：安装 GitHub Desktop
1. 访问 https://desktop.github.com/
2. 下载并安装 GitHub Desktop
3. 登录你的 GitHub 账号

### 步骤 2：添加本地仓库
1. 打开 GitHub Desktop
2. 点击 **File** → **Add local repository**
3. 选择 `C:\Users\HongYunVM\.openclaw\workspace\travel-guide`
4. 点击 **Add repository**

### 步骤 3：发布到 GitHub
1. 点击右上角 **Publish repository**
2. 填写仓库名（例如：travel-guide）
3. 确保 **Keep this code private** 未勾选（GitHub Pages 需要公开仓库）
4. 点击 **Publish repository**

### 步骤 4：启用 GitHub Pages
1. 在 GitHub Desktop 中点击 **View on GitHub**
2. 进入 Settings → Pages
3. 按照方式一的步骤 3 启用 Pages

---

## 方式三：使用 Git 命令行（适合有经验的用户）

```bash
# 1. 进入项目目录
cd "C:\Users\HongYunVM\.openclaw\workspace\travel-guide"

# 2. 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/travel-guide.git

# 3. 重命名分支为 main
git branch -M main

# 4. 推送到 GitHub
git push -u origin main

# 5. 在 GitHub 仓库 Settings → Pages 中启用 Pages
```

---

## ❓ 常见问题

### Q: 推送时需要密码怎么办？
A: GitHub 现在使用 Personal Access Token (PAT)：
1. 访问 https://github.com/settings/tokens
2. 点击 **Generate new token** → **Generate new token (classic)**
3. 勾选 **repo** 权限
4. 生成后复制 token（只显示一次！）
5. 推送密码时粘贴这个 token

### Q: 网站没有立即显示？
A: GitHub Pages 需要 1-5 分钟部署时间，耐心等待。可以在 Actions 标签查看部署进度。

### Q: 如何更新网站？
A: 修改文件后，运行：
```bash
git add .
git commit -m "更新内容"
git push
```

### Q: 可以自定义域名吗？
A: 可以！在 Settings → Pages → Custom domain 中设置。

---

## 🎉 完成！

部署成功后，你就可以通过链接分享你的全球旅游景点推荐网站了！

网站特色：
- ✅ 300+ 全球知名景点
- ✅ 搜索和筛选功能
- ✅ 响应式设计（手机/平板/电脑）
- ✅ 详细景点信息
- ✅ 完全免费托管

**祝你使用愉快！** 🌍✈️
