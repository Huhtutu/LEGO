# LEGO Pixel Builder

一个基于 React、Vite 和 Three.js 的乐高风格拼搭与像素积木生成工具。项目提供预设积木图纸浏览、分步拼搭查看、3D 模型预览、图片转像素积木以及 STL 导出能力，适合用来做乐高 mock、创客内容演示或积木拼搭方案原型。

## 功能概览

- 预设图纸库：内置动物、载具、机甲、植物等分类模型。
- 分步拼搭：按步骤查看当前所需零件和拼搭进度。
- 3D 预览：使用 Three.js 渲染积木模型，可查看成品效果。
- 图片转积木：上传图片后按网格尺寸和颜色数量生成像素积木图。
- 导出能力：支持导出模型相关文件，便于后续打印、分享或继续加工。

## 技术栈

- React 19
- Vite 7
- Three.js
- Lucide React

## 本地启动

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

默认会启动在本机地址：

```text
http://127.0.0.1:5173
```

构建生产版本：

```bash
npm run build
```

预览生产构建：

```bash
npm run preview
```

## 目录说明

- `src/App.jsx`：主界面和主要交互逻辑。
- `src/components/ThreePreview.jsx`：3D 积木预览组件。
- `src/data/blueprints.js`：预设图纸、颜色和分类数据。
- `src/utils/imageProcessing.js`：图片转像素积木处理逻辑。
- `src/utils/modelFactory.js`：3D/STL 模型生成逻辑。

## Codex 宠物资产说明

Codex 桌面宠物资产不属于当前项目源码，应放在全局 Codex 配置目录：

```text
C:\Users\gjq17\.codex\pets
```

本项目已在 `.gitignore` 中忽略 `marmalade-pet-run/`、`hajimi-pet.json` 和 `hajimi-spritesheet.webp`，避免后续再次误提交到项目仓库。
