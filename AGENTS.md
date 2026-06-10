# AGENTS.md

## 语言与提交

- 与用户沟通、解释问题、总结变更时统一使用中文。
- Git 提交信息统一使用中文，简洁说明本次变更目的。
- 代码、变量名、函数名、文件名保持项目现有英文风格，不为了中文化而改名。

## 项目概览

这是一个基于 React、Vite 和 Three.js 的乐高风格拼搭与像素积木生成工具。

主要能力：

- 预设积木图纸浏览。
- 分步拼搭和零件查看。
- Three.js 3D 模型预览。
- 图片转像素积木。
- STL/模型相关导出。

## 常用命令

安装依赖：

```bash
npm install
```

启动开发服务：

```bash
npm run dev
```

默认本地地址：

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

## 代码结构

- `src/App.jsx`：主界面、视图切换和核心交互。
- `src/components/ThreePreview.jsx`：Three.js 预览组件。
- `src/data/blueprints.js`：积木图纸、分类、配色和示例数据。
- `src/utils/imageProcessing.js`：图片转像素积木逻辑。
- `src/utils/modelFactory.js`：3D 模型和导出模型生成逻辑。
- `tools/`：项目辅助脚本，修改前先确认是否仍被使用。

## 开发约定

- 优先沿用当前项目的 React 函数组件、Hooks 和普通 CSS 写法。
- 保持界面为实际可用工具，不新增营销型落地页。
- 新增交互应同时考虑桌面端和窄屏布局，避免文字和控件重叠。
- Three.js 相关改动需要确认画布非空、模型可见、相机视角合理。
- 图片处理逻辑应优先使用 Canvas 和项目现有工具函数，避免引入不必要的大依赖。


## Git 与远程

- 当前远程仓库为 `origin`，地址是 `https://github.com/Huhtutu/LEGO.git`。
- 提交前查看 `git status --short`，确认没有混入无关文件。
- 不要提交 `node_modules/`、`dist/`、日志文件
- 如需删除远程中误提交的文件，应通过正常删除、提交、推送完成，不使用破坏性重写历史，除非用户明确要求。

## 验证要求

- 功能改动后优先运行：

```bash
npm run build
```

- 前端视觉或 3D 改动后，尽量启动开发服务并在浏览器中检查主要页面。
- 如果未能运行验证命令，需要在最终回复中说明原因。
