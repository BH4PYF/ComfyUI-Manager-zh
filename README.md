# ComfyUI-Manager-zh

**ComfyUI-Manager 界面简体中文汉化扩展**（外挂式）。

不修改 ComfyUI-Manager 的任何源文件，也不影响它在界面里的自更新 —— 只是在前端加了一层中文文案替换。

![主面板](docs/screenshot-main.jpg)

## 功能

- 把 ComfyUI-Manager 的界面文案实时替换为简体中文：
  - **主面板**：数据源 / 渠道 / 预览方式 / 分享 / 组件 / 更新 / 依赖等设置项、所有功能按钮、悬浮提示
  - **自定义节点管理器**：筛选下拉、表头、操作按钮（安装 / 更新 / 启用 / 禁用 / 卸载 / 重新安装 / 切换版本…）、状态栏、确认与失败弹窗
  - **模型管理器**、**快照管理器**、**节点使用分析器**、**组件构建器**、**分享对话框**
  - 各类提示框、确认框、Toast、`title` 提示与 `placeholder`
- 只翻译界面文案，**不改动任何逻辑**；节点名、节点包名、插件描述、原始报错等数据保持原文。
- 纯前端实现：一个 `__init__.py`（只声明 `WEB_DIRECTORY`）+ 一个 `js/manager-zh.js`，没有 Python 依赖。

| 自定义节点管理器 | 模型管理器 |
| --- | --- |
| ![自定义节点管理器](docs/screenshot-custom-nodes.jpg) | ![模型管理器](docs/screenshot-models.jpg) |

## 安装

要求：已安装 [ComfyUI-Manager](https://github.com/Comfy-Org/ComfyUI-Manager)。（本扩展只是文案汉化层，**必须**配合 ComfyUI-Manager 本体使用。）

### 方式一：在 ComfyUI-Manager 里通过 Git URL 安装（推荐）

1. 打开 ComfyUI → 管理器 → **通过 Git URL 安装**
2. 填入本仓库地址：

   ```
   https://github.com/BH4PYF/ComfyUI-Manager-zh
   ```

3. 安装完成后重启 ComfyUI，刷新浏览器即可看到中文界面。

### 方式二：手动 clone

```bash
cd ComfyUI/custom_nodes
git clone https://github.com/BH4PYF/ComfyUI-Manager-zh
```

重启 ComfyUI（或刷新浏览器）即可生效。

### 方式三：下载 ZIP

下载本仓库压缩包，解压后把 `ComfyUI-Manager-zh` 文件夹放到 `ComfyUI/custom_nodes/` 下，重启 ComfyUI。

## 适配版本

- 词库按 **ComfyUI-Manager V3.46**（上游提交 `1b93706`，2026-12-24）的界面文案编写。
- 已在 Windows + ComfyUI `0.50.0` + ComfyUI-Manager `V3.46` 实测主面板、自定义节点管理器、模型管理器、快照管理器、节点使用分析器、输入/确认弹窗。
- 其他版本大部分文案通用，但 Manager 更新后新增的文案可能暂时显示英文。

## 工作原理

`js/manager-zh.js` 在页面加载后启动 `MutationObserver`，监听 DOM 的文本与 `title` / `aria-label` / `placeholder` 属性变化：

1. 取文本节点的纯文本（保留首尾空白），先查**精确词条** `EXACT`，再按顺序匹配**正则规则** `RULES`（用于带版本号、数量、节点包名的动态句子）。
2. 命中则替换 `nodeValue` / 属性值；未命中保持原样。
3. 以下区域内的文本被视为数据，**不会翻译**：`.cn-nodes-name`（节点名）、`.cn-nodes-pack` / `.cn-pack-name`（节点包名）、`.cm-message-detail`（原始报错）、`.cb-node-label`，以及 `script` / `style` / `textarea` / `code` / `pre` 等。

## 增补 / 修改词条

打开 `js/manager-zh.js`：

- **固定文案**：加到 `EXACT` 对象里，例如

  ```js
  "Check Missing": "检查缺失",
  ```

- **带变量的文案**：加到 `RULES` 数组里（`String.prototype.replace` 语法，回调参数依次为 `(整段, 分组1, 分组2, ...)`），例如

  ```js
  [/^(\d[\d,]*) nodepacks?$/, "$1 个节点包"],
  [/^Checking dependencies of (.+) \.\.\.$/, "正在检查 $1 的依赖…"],
  ```

- 对照的英文原文可在 `ComfyUI/custom_nodes/ComfyUI-Manager/js/*.js` 中搜索（界面文案多为 `textContent`、`show_message({ title, text })` 或 HTML 模板里的文本）。
- 修改后刷新浏览器即可生效（无需重启 ComfyUI）。

欢迎提 Issue / PR 补充新版本文案或修正翻译。

## 临时关闭 / 卸载

- 临时关闭：把 `ComfyUI-Manager-zh` 文件夹改名或删除，刷新浏览器即恢复英文。
- 在 ComfyUI-Manager 中卸载本扩展即可。

## 说明与限制

- 本扩展**没有修改 ComfyUI-Manager 的代码**，ComfyUI-Manager 仓库保持干净，可在其界面中正常更新。
- 翻译粒度以「完整文本节点」为单位，极少数由多个标签拼接的句子（如「已选 3 个已安装」）语序与中文习惯略有差异，但保留原意。
- ComfyUI 核心界面、节点名称、节点包名称、注册表返回的插件简介、后端原始错误日志、公告栏内容等不翻译。

## License

[MIT](LICENSE)
