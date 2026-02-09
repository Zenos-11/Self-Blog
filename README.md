# Galaxy Blog 🌌

一个未来感十足的个人博客系统，带有炫酷的星系粒子动效和鼠标跟随交互。

## ✨ 特性

- 🌌 **星系粒子背景** - 随鼠标移动的动态粒子系统，营造深空氛围
- 🔍 **实时搜索** - 支持标题、内容、标签的全文搜索
- 🏷️ **标签分类** - 技术、读书、人生、思考、教程等多种分类
- 💬 **评论系统** - 基于 LocalStorage 的本地评论功能
- 📱 **响应式设计** - 完美适配桌面和移动端
- 🎨 **未来感UI** - 霓虹配色、玻璃态效果、流畅动画

## 🚀 快速开始

### 1. 直接打开

直接用浏览器打开 `index.html` 即可查看效果。

### 2. 本地服务器

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js (http-server)
npx http-server

# 使用 PHP
php -S localhost:8000
```

然后在浏览器访问 `http://localhost:8000`

## 📁 项目结构

```
galaxy-blog/
├── index.html          # 主页面
├── js/
│   ├── data.js        # 文章数据
│   ├── galaxy.js      # 星系粒子系统
│   └── app.js         # 应用逻辑
└── README.md          # 说明文档
```

## 🎨 自定义

### 修改文章数据

编辑 `js/data.js` 中的 `articles` 数组：

```javascript
const articles = [
    {
        id: 1,
        title: "你的文章标题",
        excerpt: "文章摘要",
        content: "<p>文章内容，支持HTML</p>",
        tag: "tech",           // 标签类型
        tagName: "技术",        // 标签显示名称
        date: "2025-01-15",    // 发布日期
        views: 1234            // 浏览量
    },
    // 更多文章...
];
```

### 修改配色

编辑 `index.html` 中的 CSS 变量：

```css
:root {
    --space-black: #0a0a0f;
    --nebula-purple: #6b21a8;
    --cosmic-cyan: #0891b2;
    --stellar-pink: #ec4899;
    /* 更多颜色... */
}
```

### 调整粒子效果

编辑 `js/galaxy.js` 中的参数：

```javascript
// 粒子数量
const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 12000);

// 鼠标影响半径
const maxDistance = 200;

// 粒子颜色
getRandomGalaxyColor() {
    const colors = [
        { r: 34, g: 211, b: 238 },   // Cyan
        { r: 168, g: 85, b: 247 },    // Purple
        // 添加更多颜色...
    ];
}
```

## 📱 功能说明

### 搜索
- 顶部搜索框支持实时搜索
- 搜索范围：标题、摘要、标签

### 标签过滤
- 点击标签可筛选文章
- 支持的标签：全部、技术、读书、人生、思考、教程

### 文章阅读
- 点击文章卡片或"阅读全文"打开文章
- 支持 ESC 键关闭文章

### 评论系统
- 填写昵称和内容即可发布评论
- 评论保存在浏览器本地存储中
- 刷新页面评论不会丢失

## 🎯 技术栈

- **HTML5** - 语义化标签
- **CSS3** - 动画、渐变、玻璃态效果
- **Vanilla JavaScript** - 无框架依赖
- **Canvas API** - 粒子系统渲染
- **LocalStorage** - 评论数据持久化

## 🌟 特色设计

### 字体选择
- **Orbitron** - 标题和装饰文字，科技感十足
- **Space Grotesk** - 正文，现代几何风格
- **Noto Sans SC** - 中文支持

### 动画效果
- 页面加载淡入动画
- 文章卡片悬停效果
- 标签波纹点击效果
- 搜索框聚焦光晕
- 模态框滑入动画

### 交互细节
- 鼠标跟随粒子吸引效果
- 粒子间连线（靠近鼠标时增强）
- 平滑滚动
- 键盘快捷键（ESC 关闭文章）

## 📝 注意事项

1. **评论数据**：目前评论存储在浏览器 LocalStorage 中，清除浏览器数据会导致评论丢失
2. **图片支持**：可在文章内容中使用 HTML `<img>` 标签
3. **代码高亮**：使用 `<pre><code>` 标签包裹代码

## 🚧 未来计划

- [ ] 添加暗色/亮色主题切换
- [ ] 支持文章导出为 PDF
- [ ] 集成 Giscus 或其他评论系统
- [ ] 添加阅读进度条
- [ ] 支持 Markdown 解析
- [ ] 添加搜索历史记录

## 📄 许可证

MIT License - 自由使用、修改和分发

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**享受你的星河之旅！** 🚀✨
