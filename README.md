# 图纸识图宝典

面向制造业新人、质检员的机械零件图纸识图教学 PWA（渐进式网页应用）。用图文 + 矢量图纸示例 + 随堂测验，帮助零基础学习者掌握看零件图纸的核心技能。

## 功能特性

- **6 大课程模块 · 31 节课**：识图基础、尺寸种类与标注、形位公差、表面粗糙度、二次元影像测量、综合识图与检验
- **重点覆盖**：定形/定位/总体尺寸、公差配合、二次元（影像测量仪）操作流程与 3-2-1 建坐标方法
- **12 张矢量 SVG 图纸示例**：三视图、公差带、PVD 框格、二次元流程等，缩放不失真
- **随堂测验**：每章 5~8 题 + 综合测验，即时判题解析、错题本
- **学习记录**：进度、成绩本地保存（localStorage）
- **PWA 支持**：可安装到手机主屏幕、离线使用

## 本地运行

```bash
python3 -m http.server 8080
```

浏览器打开 <http://localhost:8080>。

> PWA 的「安装」和 Service Worker 需要 HTTPS（localhost 除外），部署到 GitHub Pages 后即可正常使用。

## 部署到 GitHub Pages

1. 用本仓库创建一个 GitHub 仓库（建议名 `shitu-app`），设为 **Public**。
2. 在仓库 **Settings → Pages → Source** 选择 `main` 分支根目录，保存。
3. 等待片刻，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可。
4. 手机浏览器打开该网址 → 菜单 → 「添加到主屏幕」，即可像 App 一样使用。

## 目录结构

```
├── index.html            # 应用入口
├── manifest.webmanifest  # PWA 配置
├── sw.js                 # Service Worker（离线缓存）
├── css/style.css         # 移动端主题样式
├── js/
│   ├── data.js           # 课程内容数据
│   ├── svgs.js           # 教学 SVG 图示库
│   ├── quiz.js           # 测验题库
│   └── app.js            # 应用逻辑
└── icons/                # PWA 图标
```

本项目为纯静态前端，无任何第三方依赖。内容可自由扩充：在 `js/data.js` 添加课程，在 `js/quiz.js` 添加题目即可。
