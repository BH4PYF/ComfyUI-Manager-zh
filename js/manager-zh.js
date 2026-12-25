/*
 * ComfyUI-Manager 简体中文汉化补丁
 * ------------------------------------------------------------
 * 纯前端 DOM 文案替换层：不修改 ComfyUI-Manager 的任何源文件，
 * 因此 Manager 依然可以正常 git pull / 在界面里更新。
 *
 * 覆盖范围：ComfyUI-Manager 主面板、自定义节点管理器、模型管理器、
 * 快照管理器、组件构建器、节点使用分析器、分享对话框以及
 * Manager 弹出的提示框 / Toast / 工具提示。
 */

const SKIP_TAGS = new Set([
	"SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE", "KBD", "SAMP", "SVG", "CANVAS", "MATH"
]);

// 这些区域里的文本是节点名、节点包名、原始报错等数据，绝不翻译
const SKIP_SELECTOR = [
	".cn-nodes-name",
	".cn-nodes-pack",
	".cn-preview",
	".cm-message-detail",
	".cn-pack-name",
	".cb-node-label",
	"[data-cm-zh-skip]"
].join(",");

const ATTRS = ["placeholder", "title", "aria-label"];

/* ============================ 精确词条 ============================ */

const EXACT = {
	// ---------- 通用 ----------
	"Close": "关闭",
	"Cancel": "取消",
	"Confirm": "确认",
	"Save": "保存",
	"Copy": "复制",
	"Restart": "重启",
	"Stop": "停止",
	"Back": "返回",
	"Refresh": "刷新",
	"Refresh Required": "需要刷新",
	"Search": "搜索",
	"Filter": "筛选",
	"Select": "选择",
	"Select Version": "选择版本",
	"Loading...": "加载中...",
	"Please select a version.": "请选择一个版本。",
	"Unknown Error": "未知错误",
	"N/A": "无",
	"Copied": "已复制",
	"No Results": "无结果",
	"Selected": "已选",
	"Close": "关闭",

	// ---------- 顶部菜单 / 主面板 ----------
	"Manager": "管理器",
	"ComfyUI Manager": "ComfyUI 管理器",
	"Update ComfyUI": "更新 ComfyUI",
	"Switch ComfyUI": "切换 ComfyUI 版本",
	"Update All": "全部更新",
	"Update All Nodepacks": "更新全部节点包",
	"Updating...": "更新中...",
	"Updating ComfyUI...": "正在更新 ComfyUI...",
	"Custom Nodes Manager": "自定义节点管理器",
	"Install Missing Custom Nodes": "安装缺失的自定义节点",
	"Custom Nodes In Workflow": "工作流中的自定义节点",
	"Node Usage Analyzer": "节点使用分析器",
	"Model Manager": "模型管理器",
	"Install via Git URL": "通过 Git URL 安装",
	"Snapshot Manager": "快照管理器",
	"Install PIP packages": "安装 PIP 包",
	"Community Manual": "社区手册",
	"Workflow Gallery": "工作流画廊",
	"Nodes Info": "节点信息",
	"EXPERIMENTAL": "实验性功能",
	"none selected": "未选择",
	"ComfyUI Docs": "ComfyUI 文档",
	"Comfy Custom Node How To": "自定义节点制作指南",
	"ComfyUI Guide To Making Custom Nodes": "ComfyUI 自定义节点开发指南",
	"ComfyUI Examples": "ComfyUI 示例",
	"Share your art": "分享你的作品",
	"Open 'youml.com'": "打开 youml.com",
	"Unload Models": "卸载模型",
	"Free model and node cache": "释放模型与节点缓存",
	"Show favorite nodepack list": "显示收藏的节点包列表",
	"Toggle Manager Menu Visibility": "显示/隐藏管理器菜单",
	"Toggle Custom Nodes Manager Visibility": "显示/隐藏自定义节点管理器",
	"Save As Component": "保存为组件",
	"Share": "分享",

	// 设置项
	"DB": "数据源",
	"Preview method": "预览方式",
	"Channel": "渠道",
	"Component": "组件",
	"Update": "更新",
	"Dependency": "依赖",
	"Channel (1day cache)": "渠道（1 天缓存）",
	"Local": "本地",
	"Channel (remote)": "渠道（远程）",
	"Auto": "自动",
	"TAESD (slow)": "TAESD（慢）",
	"Latent2RGB (fast)": "Latent2RGB（快）",
	"None (very fast)": "无（极快）",
	"Use workflow version": "使用工作流中的版本",
	"Use higher version": "使用更高版本",
	"Use my version": "使用我的版本",
	"ComfyUI Stable Version": "ComfyUI 稳定版",
	"ComfyUI Nightly Version": "ComfyUI 每夜版",
	"Do not check": "不检查",
	"Ask before changes": "更改前询问",
	"Configure where to retrieve node/model information. If set to 'local,' the channel is ignored, and if set to 'channel (remote),' it fetches the latest information each time the list is opened.":
		"配置节点/模型信息的获取来源。设为“本地”时忽略渠道；设为“渠道（远程）”时每次打开列表都会获取最新信息。",
	"Configure how latent variables will be decoded during preview in the sampling process.":
		"配置采样过程中预览时潜变量的解码方式。",
	"Configure the channel for retrieving data from the nodepack list (including missing nodes) or the model list.":
		"配置用于获取节点包列表（含缺失节点）或模型列表数据的渠道。",
	"Hide the share button in the main menu or set the default action upon clicking it. Additionally, configure the default share site when sharing via the context menu's share button.":
		"隐藏主菜单中的分享按钮，或设置点击它时的默认动作；同时配置通过右键菜单分享时默认使用的站点。",
	"When loading the workflow, configure which version of the component to use.":
		"加载工作流时，配置要使用的组件版本。",
	"Sets the policy to be applied when performing an update.": "设置执行更新时采用的策略。",
	"Before an install, check whether it changes Python packages that are already installed.":
		"安装前检查是否会更改已安装的 Python 包。",
	"Preview method setting. Select how latent variables are decoded during preview.":
		"预览方式设置。选择预览时潜变量的解码方式。",
	"Preview method setting (disabled - managed by ComfyUI). Use Settings > Execution > Live preview method instead.":
		"预览方式设置（已禁用——由 ComfyUI 管理）。请改用 设置 > 执行 > 实时预览方式。",
	"This feature is now provided natively by ComfyUI. Please use 'Settings > Execution > Live preview method' instead.":
		"此功能现已由 ComfyUI 原生提供。请改用“设置 > 执行 > 实时预览方式”。",
	"This feature is now provided natively by ComfyUI.\nPlease use 'Settings > Execution > Live preview method' instead.":
		"此功能现已由 ComfyUI 原生提供。\n请改用“设置 > 执行 > 实时预览方式”。",
	"Please enter the URL of the Git repository to install": "请输入要安装的 Git 仓库地址",
	"Another task is already in progress. Please stop the ongoing task first.":
		"已有任务正在进行中，请先停止当前任务。",
	"Remaining tasks will stop after completing the current task.":
		"当前任务完成后，其余排队任务将会停止。",
	"ComfyUI is already up to date.": "ComfyUI 已是最新版本。",
	"ComfyUI has been updated to the latest nightly version.": "ComfyUI 已更新到最新的每夜版。",
	"ComfyUI was updated to the latest nightly version.": "ComfyUI 已更新到最新的每夜版。",
	"Updated": "已更新",
	"Not updated": "未更新",
	"Failed to fetch ComfyUI versions.": "获取 ComfyUI 版本列表失败。",
	"Failed to switch ComfyUI version.": "切换 ComfyUI 版本失败。",
	"ComfyUI is outdated. New style menu based features are disabled.":
		"ComfyUI 版本过旧，基于新式菜单的功能已禁用。",
	"settings": "设置",

	// ---------- common.js：提示框 / 状态消息 ----------
	"No connection to ComfyUI": "无法连接到 ComfyUI",
	"ComfyUI does not answer, so this cannot be done now.": "ComfyUI 没有响应，暂时无法执行该操作。",
	"Check that ComfyUI is running, then try again.": "请检查 ComfyUI 是否正在运行，然后重试。",
	"Not allowed": "操作被拒绝",
	"ComfyUI is outdated": "ComfyUI 版本过旧",
	"Update ComfyUI to use the Manager.": "请先更新 ComfyUI，再使用管理器。",
	"The security level of the Manager does not allow this action.": "管理器的安全级别不允许此操作。",
	"security_level in config.ini of the Manager decides what is allowed.":
		"由管理器 config.ini 中的 security_level 决定允许哪些操作。",
	"It needs both of these:": "需要同时满足以下两项：",
	"in config.ini of the Manager, in the [default] section": "位于管理器 config.ini 的 [default] 部分",
	"ComfyUI listens on 127.0.0.1 when it starts without --listen": "ComfyUI 不带 --listen 参数启动时监听 127.0.0.1",
	"ComfyUI reads both when it starts. Stop ComfyUI, change them, then start it again.":
		"ComfyUI 启动时会读取这两项配置。请停止 ComfyUI，修改后重新启动。",
	"Are you sure you'd like to reboot the server?": "确定要重启服务器吗？",
	"'Models' and 'Execution Cache' have been cleared.": "已清除“模型”和“执行缓存”。",
	"Models' have been unloaded.": "模型已卸载。",
	"An error occurred while trying to unload models.": "卸载模型时出错。",
	"Unloading of models failed. Installed ComfyUI may be an outdated version.":
		"卸载模型失败，当前安装的 ComfyUI 版本可能过旧。",
	"Invalid package list": "无效的包列表",
	"A package list cannot contain '&'.": "包列表中不能包含 '&'。",
	"Pip packages scheduled": "已安排安装 PIP 包",
	"They are installed when ComfyUI starts again.": "它们将在 ComfyUI 下次启动时安装。",
	"Pip packages not scheduled": "未能安排安装 PIP 包",
	"Invalid Git URL": "无效的 Git URL",
	"Enter the address of a Git repository, such as https://github.com/owner/repo.":
		"请输入 Git 仓库地址，例如 https://github.com/owner/repo。",
	"Installing nodepack": "正在安装节点包",
	"Cloning the repository. This can take a minute.": "正在克隆仓库，这可能需要一分钟。",
	"If git asks for a login, check the address: the repository does not exist or is private.":
		"如果 git 要求登录，请检查地址：仓库不存在或为私有仓库。",
	"Nodepack already installed": "节点包已安装",
	"The nodepack is already installed, so nothing was changed.": "该节点包已经安装，未做任何更改。",
	"Nodepack installed": "节点包安装成功",
	"The nodepack was installed from its Git URL.": "已通过 Git URL 安装该节点包。",
	"Restart ComfyUI to load it.": "重启 ComfyUI 以加载它。",
	"Restart ComfyUI to install them.": "重启 ComfyUI 以安装它们。",
	"Nodepack not installed": "节点包安装失败",
	"Nodepack not uninstalled": "节点包卸载失败",
	"The queue did not start, so nothing was uninstalled.": "队列未启动，因此没有卸载任何内容。",
	"Setting not saved": "设置未保存",

	// ---------- 自定义节点管理器 ----------
	"All": "全部",
	"Installed": "已安装",
	"Enabled": "已启用",
	"Disabled": "已禁用",
	"Import Failed": "导入失败",
	"Invalid Installation": "无效安装",
	"Invalid installation": "无效安装",
	"Not Installed": "未安装",
	"Non-ComfyRegistry": "非 ComfyRegistry",
	"In Workflow": "当前工作流",
	"Used In Any Workflow": "任意工作流中使用",
	"Installed and Unused": "已安装未使用",
	"Missing": "缺失",
	"Favorites": "收藏",
	"Enable": "启用",
	"Disable": "禁用",
	"Try update": "尝试更新",
	"Try fix": "尝试修复",
	"Reinstall": "重新安装",
	"Install": "安装",
	"Try install": "尝试安装",
	"Uninstall": "卸载",
	"Switch Ver": "切换版本",
	"ID": "ID",
	"Title": "标题",
	"Version": "版本",
	"Action": "操作",
	"Nodes": "节点数",
	"Description": "描述",
	"Author": "作者",
	"Last Update": "最后更新",
	"Check Update": "检查更新",
	"Check Missing": "检查缺失",
	"Used In Workflow": "当前工作流中使用",
	"Restart Required": "需要重启",
	"Restart required": "需要重启",
	"IMPORT FAILED ↗": "导入失败 ↗",
	"INVALID INSTALLATION ↗": "无效安装 ↗",
	"Added to Workflow": "已添加到工作流",
	"Conflict with enabled packs": "与已启用的节点包冲突",
	"Potential conflict if installed/enabled with": "安装/启用后可能与以下节点包冲突",
	"Dependencies not checked": "未检查依赖",
	"Change installed packages?": "更改已安装的 Python 包？",
	"Install anyway": "仍然安装",
	"Downgrade": "降级",
	"Upgrade": "升级",
	"Version not known": "版本未知",
	"Lines not checked": "未检查的行",
	"Not checked": "未检查",
	"Versions not loaded": "版本列表加载失败",
	"Version not switched": "版本未切换",
	"Versions not switched": "版本未切换",
	"Import failed": "导入失败",
	"The error message could not be read.": "无法读取错误信息。",
	"This nodepack is not in the list.": "该节点包不在列表中。",
	"This nodepack was not installed through ComfyUI-Manager, or its installation is damaged, so the Manager cannot update it. Reinstalling deletes its folder and installs the nodepack again.":
		"该节点包不是通过 ComfyUI-Manager 安装的，或其安装已损坏，因此管理器无法更新它。重新安装会删除其文件夹并重新安装该节点包。",
	"To fix it, click Reinstall in the Action column of its row.":
		"要修复它，请点击该行“操作”列中的“重新安装”。",
	"Nodepacks not found": "未找到节点包",
	"The workflow uses nodepacks that ComfyRegistry does not list.":
		"该工作流使用了 ComfyRegistry 中未列出的节点包。",
	"To apply the installed/updated/disabled/enabled nodepack, please restart ComfyUI. And refresh browser.":
		"要应用已安装/更新/禁用/启用的节点包，请重启 ComfyUI 并刷新浏览器。",
	"To apply the uninstalled nodepacks, please restart ComfyUI and refresh browser.":
		"要应用已卸载的节点包，请重启 ComfyUI 并刷新浏览器。",
	"This author has been active for more than six months in GitHub": "该作者在 GitHub 上活跃已超过六个月",
	"The versions of the nodepack could not be read from ComfyRegistry.":
		"无法从 ComfyRegistry 读取该节点包的版本列表。",
	"Installing these nodepacks changes Python packages that are already installed.":
		"安装这些节点包会更改已安装的 Python 包。",
	"Other nodepacks that use these packages can stop working.":
		"其他使用这些包的节点包可能会停止工作。",
	"They can change Python packages that are already installed.":
		"它们可能会更改已安装的 Python 包。",

	// ---------- 模型管理器 ----------
	"Base": "基础模型",
	"Type": "类型",
	"Name": "名称",
	"Size": "大小",
	"Save Path": "保存路径",
	"Filename": "文件名",
	"Install": "安装",
	"Model not installed": "模型安装失败",
	"Models not installed": "模型安装失败",
	"Failed to get external model list.": "获取外部模型列表失败。",
	"Loading external model list ...": "正在加载外部模型列表…",
	"Refresh Required": "需要刷新",
	"To apply the installed model, please click the 'Refresh' button.":
		"要应用已安装的模型，请点击“刷新”按钮。",
	"Download file": "下载文件",

	// ---------- 快照管理器 ----------
	"Datetime": "日期时间",
	"Restore": "恢复",
	"Remove": "移除",
	"Save snapshot": "保存快照",
	"Snapshot list not loaded": "快照列表加载失败",
	"Snapshot not removed": "快照移除失败",
	"Snapshot not restored": "快照恢复失败",
	"Snapshot not saved": "快照保存失败",
	"Snapshot Manager": "快照管理器",
	"RESTART": "重启",
	"To apply the snapshot, please": "要应用该快照，请",

	// ---------- 组件构建器 ----------
	"ComfyUI Components": "ComfyUI 组件",
	"ComfyUI-Manager: Component Builder": "ComfyUI-Manager：组件构建器",
	"Enable author mode": "启用作者模式",
	"Packname:": "包名：",
	"Packname: Manual": "包名：手动输入",
	"Nodename :": "节点名：",
	"Author :": "作者：",
	"Category :": "分类：",
	"Version :": "版本：",
	"Node name cannot be empty\n": "节点名不能为空\n",
	"Node prefix cannot be empty\n": "节点前缀不能为空\n",
	"Invalid version string: ": "无效的版本号：",
	"Component saved": "组件已保存",
	"Component not saved": "组件保存失败",
	"Components saved": "组件已保存",
	"Components loaded": "组件已加载",
	"If you are not the author, it is not recommended to change the version, as it may cause component update issues.":
		"如果您不是作者，不建议修改版本，否则可能导致组件更新出现问题。",
	"Empty components: policy ignored": "空组件：忽略策略",
	"This components are already pasted: ignored": "这些组件已经粘贴过：已忽略",
	"input author (e.g. Dr.Lt.Data)": "输入作者（例如 Dr.Lt.Data）",
	"input category (e.g. util/pipe)": "输入分类（例如 util/pipe）",
	"input node name (e.g. MAKE_BASIC_PIPE)": "输入节点名（例如 MAKE_BASIC_PIPE）",
	"input node prefix (e.g. mypack)": "输入节点前缀（例如 mypack）",
	"input pack name (e.g. mypack)": "输入包名（例如 mypack）",
	"input version (e.g. 1.0)": "输入版本号（例如 1.0）",
	"Cancel": "取消",

	// ---------- 节点使用分析器 ----------
	"Used in": "使用位置",
	"Nodepack": "节点包",
	"Model": "模型",
	"Tasks done": "任务完成",
	"No workflows were found for analysis.": "没有找到可分析的工作流。",
	"Failed to get nodepack list.": "获取节点包列表失败。",
	"Analyzing node usage ...": "正在分析节点使用情况…",
	"Uninstall Selected": "卸载所选",
	"Filter keywords...": "输入筛选关键词...",
	"Model not installed": "模型安装失败",

	// ---------- 分享对话框（YouML / Matrix） ----------
	"Choose a platform to share your workflow": "选择分享工作流的平台",
	"Homeserver": "服务器地址",
	"Username": "用户名",
	"Password": "密码",
	"Credits (optional)": "署名（可选）",
	"Title (optional)": "标题（可选）",
	"Description (optional)": "描述（可选）",
	"Saved password (leave empty to use it)": "已保存的密码（留空则使用）",
	"This will be used to give credits": "用于署名致谢",
	"ex: My awesome art": "例如：我的超赞作品",
	"ex: Trying out a new workflow... ": "例如：试试新的工作流... ",
	"Sharing...": "分享中...",
	"Shared!": "已分享！",
	"Your art has been shared in the ComfyUI Matrix server's #share channel!":
		"你的作品已分享到 ComfyUI Matrix 服务器的 #share 频道！",
	"Your art has been shared in the ComfyUI Matrix server": "你的作品已分享到 ComfyUI Matrix 服务器",
	"Select an image to share": "选择一张要分享的图片",
	"Scroll to see all outputs": "滚动查看所有输出",
	"Share your workflow to YouML.com": "将你的工作流分享到 YouML.com",
	"Queue Prompt to see the outputs and select a thumbnail": "点击“执行”生成输出后，选择一张缩略图",
	"Choose one from the outputs (scroll to see all)": "从输出中选择一张（可滚动查看全部）",
	"Workflow info": "工作流信息",
	"YouML API Token": "YouML API 令牌",
	"Get your API Token": "获取 API 令牌",
	"Copy & paste your API token": "复制并粘贴你的 API 令牌",
	"API token is required": "必须填写 API 令牌",
	"Name (required)": "名称（必填）",
	"Description (optional, markdown supported)": "描述（可选，支持 Markdown）",
	"Title is required": "必须填写标题",
	"Thumbnail is required": "必须选择缩略图",
	"Thumbnail": "缩略图",
	"Uploading thumbnail...": "正在上传缩略图...",
	"Uploading workflow...": "正在上传工作流...",
	"Thumbnail upload failed:": "缩略图上传失败：",
	"Failed to get snapshot": "获取快照失败",
	"File size is too large (max 20MB)": "文件过大（最大 20MB）",
	"Workflow has been shared.": "工作流已分享。",
	"Workflow has been shared, but thumbnail upload failed. You can create a thumbnail on YouML later.":
		"工作流已分享，但缩略图上传失败。你可以稍后在 YouML 上创建缩略图。",
	"Error sharing workflow:": "分享工作流出错：",
	"Error uploading thumbnail:": "上传缩略图出错：",
	"visit it on YouML": "在 YouML 上查看",
	"The share room is on matrix.org; only an account of matrix.org can share.":
		"分享房间位于 matrix.org，只有 matrix.org 的账号才能分享。",
	"🌐 Website": "🌐 官网",
	"Matrix Server": "Matrix 服务器",
	"No disabled nodepack with this address was found. Check it in the Custom Nodes Manager.":
		"未找到使用该地址的已禁用节点包，请在自定义节点管理器中检查。",

	// ---------- 其它补充 ----------
	"None": "无（隐藏）",
	"unknown": "未知",
	"Restart ComfyUI to apply the updates.": "重启 ComfyUI 以应用更新。",
	"You are already up to date.": "您已经是最新版本。",
	"This feature is now provided natively by ComfyUI.": "此功能现已由 ComfyUI 原生提供。",
	"*Version :": "*版本：",
	"*Prefix :": "*前缀：",
	"Packname :": "包名：",
	"Invalid version string:": "无效的版本号：",
	"Nodepack not working": "节点包无法正常工作",
	"Enable nodepack?": "启用节点包？",
	"Enable and restart": "启用并重启",
	"Enabling nodepack": "正在启用节点包",
	"ComfyUI restarts after it is enabled.": "启用后 ComfyUI 会重启。",
	"Look for IMPORT FAILED on its row in the Custom Nodes Manager.":
		"请在自定义节点管理器中查找其所在行的“导入失败”标记。",
	"Nodepack not switched": "节点包版本切换失败"
};

/* ============================ 正则规则 ============================ */

const VERB_EN = {
	"Install": "安装",
	"Installing": "安装",
	"Update": "更新",
	"Updating": "更新",
	"Uninstall": "卸载",
	"Uninstalling": "卸载",
	"Enable": "启用",
	"Enabling": "启用",
	"Disable": "禁用",
	"Disabling": "禁用",
	"Reinstall": "重新安装",
	"Reinstalling": "重新安装",
	"Try fix": "尝试修复",
	"Try install": "尝试安装",
	"Try update": "尝试更新",
	"Switch Ver": "切换版本",
	"Fix": "修复"
};

const DONE_EN = {
	installed: "安装",
	enabled: "启用",
	disabled: "禁用",
	updated: "更新",
	fixed: "修复",
	reinstalled: "重新安装",
	uninstalled: "卸载"
};

const MODE_ZH = { cache: "缓存", "1day cache": "1 天缓存", local: "本地", remote: "远程", default: "默认", channel: "渠道" };

function modeZh(m) {
	return MODE_ZH[m] || m;
}

function packTitle(s) {
	return s.replace(/^(\d[\d,]*) nodepacks?$/, "$1 个节点包");
}

const RULES = [
	// 标题：ComfyUI Manager V3.46
	[/^ComfyUI Manager (V[\d.]+)$/, "ComfyUI 管理器 $1"],

	// 队列进度与状态
	[/^in progress\.\. \((\d+)\/(\d+)\)$/, "进行中…（$1/$2）"],
	[/^(\d[\d,]*) nodepacks?$/, "$1 个节点包"],
	[/^(\d[\d,]*) (?:external )?models$/, "$1 个模型"],
	[/^(\d[\d,]*) installed packages$/, "$1 个已安装包"],
	[/^(\d[\d,]*) nodes?$/, "$1 个节点"],
	[/^(\d[\d,]*) conflicts?$/, "$1 个冲突"],
	[/^(\d[\d,]*) potential conflicts?$/, "$1 个潜在冲突"],
	[/^(\d+) of (\d+) models were installed\.$/, "已安装 $1/$2 个模型。"],
	[/^(\d[\d,]*) editable packages \(none can be uninstalled\)$/, "$1 个可编辑包（均无法卸载）"],

	// 正在进行的操作：${label} ${name} ...
	[/^(Install(?:ing)?|Updat(?:e|ing)|Uninstall(?:ing)?|Enabl(?:e|ing)|Disabl(?:e|ing)|Reinstall(?:ing)?|Try fix|Try install|Try update|Switch Ver|Fix) (.+) \.\.\.$/,
		(m, verb, name) => `正在${VERB_EN[verb] || verb} ${name} …`],
	[/^(安装|更新|卸载|启用|禁用|重新安装|尝试修复|尝试安装|尝试更新|切换版本) (.+) \.\.\.$/, (m, verb, name) => `正在${verb} ${name} …`],
	[/^(.+?) (\d[\d,]*) nodepack\(s\) successfully$/, (m, label, n) => `已成功${VERB_EN[label] || label} ${n} 个节点包`],
	[/^Install (\d[\d,]*) models successfully$/, "已成功安装 $1 个模型"],
	[/^Uninstall (\d[\d,]*) nodepack\(s\) successfully$/, "已成功卸载 $1 个节点包"],
	[/^Uninstalled (\d[\d,]*) nodepack\(s\) successfully$/, "已成功卸载 $1 个节点包"],
	[/^\[ComfyUI-Manager\] All nodepack tasks in the queue have been completed\.\n(\d+)\/(\d+)$/, "[ComfyUI-Manager] 队列中的所有节点包任务已完成。\n$1/$2"],
	[/^\[ComfyUI-Manager\] There are already tasks in progress\. Please try again after it is completed\. \((\d+)\/(\d+)\)$/,
		"[ComfyUI-Manager] 已有任务正在进行中，请等待其完成后再试。（$1/$2）"],

	// 加载状态
	[/^Loading node mappings \((.+)\) \.\.\.$/, (m, mode) => `正在加载节点映射（${modeZh(mode)}）…`],
	[/^Loading missing nodes \((.+)\) \.\.\.$/, (m, mode) => `正在加载缺失节点（${modeZh(mode)}）…`],
	[/^Loading nodepacks \((.+)\) \.\.\.$/, (m, mode) => `正在加载节点包（${modeZh(mode)}）…`],
	[/^Loading workflow usage analysis \.\.\.$/, "正在加载工作流使用情况分析…"],
	[/^Checking updates \.\.\.$/, "正在检查更新…"],
	[/^Checking updates \((\d+)\/(\d+)\) \.\.\.$/, "正在检查更新（$1/$2）…"],
	[/^Checking dependencies of (.+) \.\.\.$/, "正在检查 $1 的依赖…"],
	[/^Channel: (.+) \(Incomplete list\)$/, "渠道：$1（不完整列表）"],
	[/^Channel: (.+)$/, "渠道：$1"],

	// 失败标题：Nodepack(s) not xxx
	[/^Nodepack not (installed|enabled|disabled|updated|fixed|reinstalled|uninstalled)$/, (m, st) => `节点包${DONE_EN[st]}失败`],
	[/^Nodepacks not (installed|enabled|disabled|updated|fixed|reinstalled|uninstalled)$/, (m, st) => `节点包${DONE_EN[st]}失败`],
	[/^Model not (installed|uninstalled)$/, (m, st) => `模型${DONE_EN[st] || st}失败`],
	[/^Models not (installed|uninstalled)$/, (m, st) => `模型${DONE_EN[st] || st}失败`],

	// 导入失败 / 依赖提示
	[/^'(.+)' failed to load when ComfyUI started\. No error message was recorded\.$/, "“$1”在 ComfyUI 启动时加载失败，未记录错误信息。"],
	[/^'(.+)' failed to load when ComfyUI started\.$/, "“$1”在 ComfyUI 启动时加载失败。"],
	[/^'(.+)' changes Python packages that are already installed\.$/, "安装“$1”会更改已安装的 Python 包。"],
	[/^What some requirements of (.+) install is not known\.$/, "无法确定 $1 的部分依赖会安装什么。"],
	[/^The (nodepacks?) can be installed without the check\.$/, "可以不检查依赖直接安装该节点包。"],
	[/^Installing '(.+)' changes Python packages that are already installed\.$/, "安装“$1”会更改已安装的 Python 包。"],
	[/^Not found nodepack: (.+)$/, "未找到节点包：$1"],
	[/^(.+) is turned off$/, (m, feature) => `${EXACT[feature] || feature}功能已关闭`],
	[/^(.+) is turned off\.$/, (m, feature) => `${EXACT[feature] || feature}功能已关闭。`],
	[/^a file or a URL, version not known$/, "文件或 URL，版本未知"],
	[/^(.+): lines not checked$/, "$1：未检查的行"],

	// 相对时间
	[/^just now$/, "刚刚"],
	[/^a minute ago$/, "1 分钟前"],
	[/^in a minute$/, "1 分钟后"],
	[/^an hour ago$/, "1 小时前"],
	[/^in an hour$/, "1 小时后"],
	[/^yesterday$/, "昨天"],
	[/^tomorrow$/, "明天"],
	[/^last week$/, "上周"],
	[/^in a week$/, "1 周后"],
	[/^last month$/, "上个月"],
	[/^in a month$/, "1 个月后"],
	[/^in (\d+) minutes?$/, "$1 分钟后"],
	[/^in (\d+) hours?$/, "$1 小时后"],
	[/^in (\d+) days?$/, "$1 天后"],
	[/^in (\d+) weeks?$/, "$1 周后"],
	[/^in (\d+) months?$/, "$1 个月后"],
	[/^(\d+) minutes? ago$/, "$1 分钟前"],
	[/^(\d+) hours? ago$/, "$1 小时前"],
	[/^(\d+) days? ago$/, "$1 天前"],
	[/^(\d+) weeks? ago$/, "$1 周前"],
	[/^(\d+) months? ago$/, "$1 个月前"],

	// 分享相关
	[/^🏞️ Share Output$/, "🏞️ 分享输出"],
	[/^ComfyUI Manager (V[\d.]+)$/, "ComfyUI 管理器 $1"],

	// 确认框 / 提示消息（含动态名称）
	[/^Are you sure uninstall (.+)\?$/, (m, title) => `确定要卸载 ${packTitle(title)} 吗？`],
	[/^Reinstall (.+)\? This deletes its folder and installs the nodepack again\.$/, (m, title) => `确定要重新安装 ${packTitle(title)} 吗？这会删除其文件夹并重新安装该节点包。`],
	[/^Reinstall (.+)\? This deletes their folders and installs the nodepacks again\.$/, (m, title) => `确定要重新安装 ${packTitle(title)} 吗？这会删除它们的文件夹并重新安装这些节点包。`],
	[/^Restore snapshot '(.+)'$/, "恢复快照“$1”"],
	[/^Failed to load data: (.+)$/, "加载数据失败：$1"],
	[/^ComfyUI version is switched to (.+)$/, "ComfyUI 版本已切换到 $1"],
	[/^ComfyUI was updated to (.+)\.$/, "ComfyUI 已更新到 $1。"],
	[/^ComfyUI has been updated to (.+)$/, "ComfyUI 已更新到 $1"],
	[/^'(.+)' is saved into this file:$/, "“$1”已保存到以下文件："],
	[/^Packname: (.+)$/, "包名：$1"],
	[/^'(.+)' needs the nodepack '(.+)'\. It is installed and enabled, so it may have failed to load, or it does not fit this version of ComfyUI\.$/,
		"“$1”需要节点包“$2”。该节点包已安装并启用，因此可能加载失败，或与当前 ComfyUI 版本不兼容。"],
	[/^'(.+)' needs the nodepack '(.+)', which is disabled\.$/, "“$1”需要节点包“$2”，但它已被禁用。"],
	[/^'(.+)' says: (.+)$/, "“$1”说：$2"],
	[/^Enabling '(.+)'\. ComfyUI restarts when it is done\.$/, "正在启用“$1”。完成后 ComfyUI 会重启。"],
	[/^Failed to filtering group nodes: (.+)$/, "筛选组节点失败：$1"]
];

/* ============================ 翻译引擎 ============================ */

function lookupCore(core) {
	if (Object.prototype.hasOwnProperty.call(EXACT, core)) {
		return EXACT[core];
	}
	for (let i = 0; i < RULES.length; i++) {
		const rule = RULES[i];
		rule[0].lastIndex = 0;
		if (!rule[0].test(core)) {
			continue;
		}
		const out = typeof rule[1] === "function" ? core.replace(rule[0], rule[1]) : core.replace(rule[0], rule[1]);
		if (out !== core) {
			return out;
		}
	}
	return null;
}

function translateRaw(raw) {
	if (!raw || raw.length > 600) {
		return null;
	}
	if (!/[A-Za-z]/.test(raw)) {
		return null;
	}
	const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
	const core = m[2];
	if (!core) {
		return null;
	}
	let out = lookupCore(core);
	if (out == null) {
		// 去掉首尾冒号等再试一次（例如 "Version :" 形式差异）
		const alt = core.replace(/\s*:$/, "");
		if (alt !== core) {
			out = lookupCore(alt);
			if (out != null) {
				out = out.replace(/：$/, "") + "：";
			}
		}
	}
	if (out == null || out === core) {
		return null;
	}
	return m[1] + out + m[3];
}

function shouldSkip(el) {
	if (!el || el.nodeType !== 1) {
		return false;
	}
	if (SKIP_TAGS.has(el.tagName)) {
		return true;
	}
	if (el.isContentEditable) {
		return true;
	}
	try {
		if (el.closest(SKIP_SELECTOR)) {
			return true;
		}
	} catch (e) {
		// ignore
	}
	return false;
}

// 选择栏里的量词片段（“已选 3 个模型 / 个包”）需要结合上下文，避免误伤其它位置的 "models"
function selectionFragment(el, core) {
	try {
		if (el.closest(".cn-manager-selection, .cmm-manager-selection, .nu-manager-selection")) {
			if (core === "models") {
				return "个模型";
			}
			if (core === "packages (none can be uninstalled)") {
				return "个包（均无法卸载）";
			}
		}
	} catch (e) {
		// ignore
	}
	return null;
}

function translateTextNode(node) {
	const parent = node.parentElement;
	if (!parent || shouldSkip(parent)) {
		return;
	}
	const v = node.nodeValue;
	if (!v || v.length < 2) {
		return;
	}
	const m = v.match(/^(\s*)([\s\S]*?)(\s*)$/);
	const frag = m && m[2] ? selectionFragment(parent, m[2]) : null;
	if (frag !== null) {
		node.nodeValue = m[1] + frag + m[3];
		return;
	}
	const nv = translateRaw(v);
	if (nv !== null && nv !== v) {
		node.nodeValue = nv;
	}
}

function translateAttr(el, attr) {
	if (shouldSkip(el)) {
		return;
	}
	const v = el.getAttribute && el.getAttribute(attr);
	if (!v) {
		return;
	}
	const nv = translateRaw(v);
	if (nv !== null && nv !== v) {
		el.setAttribute(attr, nv);
	}
}

function translateElementTree(root) {
	if (!root) {
		return;
	}
	if (root.nodeType === 3) {
		translateTextNode(root);
		return;
	}
	if (root.nodeType !== 1 && root.nodeType !== 11) {
		return;
	}
	if (root.nodeType === 1) {
		if (shouldSkip(root)) {
			return;
		}
		for (let i = 0; i < ATTRS.length; i++) {
			if (root.hasAttribute && root.hasAttribute(ATTRS[i])) {
				translateAttr(root, ATTRS[i]);
			}
		}
	}
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
		acceptNode(node) {
			if (node.nodeType === 1) {
				return shouldSkip(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
			}
			return NodeFilter.FILTER_ACCEPT;
		}
	});
	let n;
	while ((n = walker.nextNode())) {
		if (n.nodeType === 3) {
			translateTextNode(n);
		}
	}
	// 属性单独扫描（TreeWalker 的 FILTER_SKIP 不会跳过子树，适合这里遍历元素）
	if (root.querySelectorAll) {
		const all = root.querySelectorAll("[placeholder],[title],[aria-label]");
		for (let i = 0; i < all.length; i++) {
			const el = all[i];
			if (shouldSkip(el)) {
				continue;
			}
			for (let j = 0; j < ATTRS.length; j++) {
				if (el.hasAttribute(ATTRS[j])) {
					translateAttr(el, ATTRS[j]);
				}
			}
		}
	}
}

let scheduled = false;
const pendingText = new Set();
const pendingEls = new Set();
const pendingAttrs = [];

function flush() {
	scheduled = false;
	for (const node of pendingText) {
		try {
			translateTextNode(node);
		} catch (e) { /* ignore */ }
	}
	pendingText.clear();
	for (const el of pendingEls) {
		try {
			if (el.isConnected) {
				translateElementTree(el);
			}
		} catch (e) { /* ignore */ }
	}
	pendingEls.clear();
	for (let i = 0; i < pendingAttrs.length; i++) {
		const [el, attr] = pendingAttrs[i];
		try {
			translateAttr(el, attr);
		} catch (e) { /* ignore */ }
	}
	pendingAttrs.length = 0;
}

function schedule() {
	if (scheduled) {
		return;
	}
	scheduled = true;
	if (typeof queueMicrotask === "function") {
		queueMicrotask(flush);
	} else {
		Promise.resolve().then(flush);
	}
}

function onMutations(records) {
	for (let i = 0; i < records.length; i++) {
		const rec = records[i];
		if (rec.type === "characterData") {
			pendingText.add(rec.target);
		} else if (rec.type === "childList") {
			const added = rec.addedNodes;
			for (let j = 0; j < added.length; j++) {
				const n = added[j];
				if (n.nodeType === 3) {
					pendingText.add(n);
				} else if (n.nodeType === 1) {
					pendingEls.add(n);
				}
			}
		} else if (rec.type === "attributes") {
			if (rec.attributeName && ATTRS.includes(rec.attributeName)) {
				pendingAttrs.push([rec.target, rec.attributeName]);
			}
		}
	}
	if (pendingText.size || pendingEls.size || pendingAttrs.length) {
		schedule();
	}
}

function startObserver() {
	if (window.__cmZhObserverStarted) {
		return;
	}
	window.__cmZhObserverStarted = true;
	// 中文比英文短，但窄屏下按钮宽度受限会把“管理器”竖排折行，这里强制单行显示
	try {
		const style = document.createElement("style");
		style.textContent = [
			'button[title="ComfyUI 管理器"], button[aria-label="ComfyUI 管理器"] { white-space: nowrap; flex-shrink: 0; }',
			'button[title="ComfyUI 管理器"] span, button[aria-label="ComfyUI 管理器"] span { white-space: nowrap; }'
		].join("\n");
		document.head.appendChild(style);
	} catch (e) { /* ignore */ }
	translateElementTree(document.body);
	const observer = new MutationObserver(onMutations);
	observer.observe(document.documentElement, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true,
		attributeFilter: ATTRS
	});
	window.__cmZh = { EXACT, RULES, translateRaw, lookupCore };
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", startObserver, { once: true });
} else {
	startObserver();
}
