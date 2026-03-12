# 🌍 全球旅游景点推荐网站

一个收录全球 300+ 个知名旅游景点的推荐网站，涵盖七大洲、200+ 个国家和地区。

## ✨ 功能特点

- **300+ 景点**: 收录全球最著名的旅游景点
- **智能搜索**: 支持按景点名、国家、地区搜索
- **多重筛选**: 按大洲、景点类型筛选
- **响应式设计**: 适配手机、平板、电脑
- **详细信息**: 每个景点包含详细介绍、最佳季节、游玩建议等
- **美观界面**: 现代化设计，流畅动画效果

## 📊 数据覆盖

| 类别 | 数量 |
|------|------|
| 景点总数 | 300+ |
| 覆盖国家 | 200+ |
| 大洲 | 7 |
| 景点类型 | 6 |

### 景点类型
- 🏔️ 自然景观
- 🏛️ 历史古迹
- 🏙️ 城市地标
- 🏖️ 海滩度假
- 🎭 文化体验
- 🪂 冒险活动

## 🚀 部署到 GitHub Pages

### 方法一：使用 GitHub Desktop（推荐新手）

1. 在 GitHub 上创建新仓库（例如：`travel-guide`）
2. 下载并安装 [GitHub Desktop](https://desktop.github.com/)
3. 将此文件夹添加到 GitHub Desktop
4. 推送到 GitHub 仓库
5. 进入仓库 Settings → Pages
6. Source 选择 `main` 分支，点击 Save
7. 等待几分钟，网站就会上线

### 方法二：使用 Git 命令行

```bash
# 进入项目目录
cd travel-guide

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 全球旅游景点推荐网站"

# 在 GitHub 创建仓库后，添加远程仓库
git remote add origin https://github.com/你的用户名/你的仓库名.git

# 推送
git branch -M main
git push -u origin main
```

### 方法三：直接上传（最简单）

1. 在 GitHub 创建新仓库
2. 点击 "uploading an existing file"
3. 将此文件夹的所有文件拖入上传
4. 提交后进入 Settings → Pages 启用

## 📁 项目结构

```
travel-guide/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # 主要逻辑
├── data/
│   └── destinations.js # 景点数据
└── README.md           # 说明文档
```

## 🎨 自定义

### 修改配色
编辑 `css/style.css` 中的 CSS 变量：

```css
:root {
    --primary-color: #2563eb;    /* 主色调 */
    --secondary-color: #10b981;  /* 次要颜色 */
    --accent-color: #f59e0b;     /* 强调色 */
}
```

### 添加新景点
编辑 `data/destinations.js`，按照现有格式添加：

```javascript
{
  name: "景点名称",
  country: "国家",
  region: "地区",
  continent: "大洲",
  type: "类型",
  description: "简短描述",
  bestSeason: "最佳季节",
  duration: "建议游玩时间",
  difficulty: "难度",
  fullDescription: "完整描述",
  highlights: ["亮点 1", "亮点 2"],
  tips: ["贴士 1", "贴士 2"]
}
```

## 🌐 访问

部署成功后，网站地址格式为：
```
https://你的用户名.github.io/你的仓库名/
```

## 📝 技术栈

- HTML5
- CSS3
- JavaScript (原生)
- GitHub Pages (托管)

## 🎯 使用场景

- 旅行计划参考
- 地理知识学习
- 旅游爱好者交流
- 网站开发学习案例

## 📄 许可证

MIT License - 可自由使用和修改

## 🙏 致谢

数据来源：公开旅游信息
本网站仅供学习和参考使用

---

**祝你旅途愉快！** ✈️🗺️
