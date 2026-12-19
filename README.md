# DSH 输入框精简插件（dsh-composer-tweaks）

为 DeepSeek Harness Desktop 做的会话输入框（composer）外观精简：纯客户端 CSS + DOM 装饰，不改 DSH 源码、不拦截事件。与 `dsh-prompt-enhancer` 配套但相互独立。

## 改动内容

1. **模型触发器：只显示 DeepSeek 小鲸鱼 + 推理强度字母**
   - 原样保留触发器按钮与点击行为：点击「小鲸鱼 + 字母」仍打开原有 `[data-model-menu]` 下拉（模型 / 推理等级 / 智能体团队协作），选项与模型切换逻辑不变。
   - 隐藏触发器内原文字/图标/chevron，注入 `span.dsh-cmt-model`：22×16 蓝色小鲸鱼 SVG（与 GUI 品牌鲸鱼同路径，颜色为 DeepSeek 品牌蓝 `#4D6BFE`）+ 12px 粗体强度字母。
   - 强度映射：`Low → L`、`Medium → M`、`High → H`、`Max → M`（当前 DSH 的推理等级为 Low / High / Max，对应 L / H / M；`xhigh` 等未知值也归 M，其余值取首字母大写）。
   - 通过 MutationObserver + `requestAnimationFrame` 节流跟随 React 重渲染更新字母，切换强度后即时反映。
2. **隐藏权限下拉**
   - `[data-composer-card] [data-slot="conversation.input.permission"] { display: none !important }`。
   - 适合默认使用完全权限、几乎不切换权限的使用方式；权限设置本身未被修改；其他位置的权限相关 UI 不受影响。

## 位置与交互

- 输入框右下角工具组：`[提示词增强 ✨ 图标（见 dsh-prompt-enhancer）] [🐳 L/H/M → 点击打开模型菜单] [麦克风] [发送]`。
- 修改后工具行左侧仅剩 `+` 与 `选择 Agent`（会话内为模式/计划等原有元素），不再出现「完全权限」下拉。
- 小鲸鱼和字母是触发器按钮的子元素，整块都可点击；hover / 键盘 / 无障碍标签沿用原按钮（`aria-label` 仍为「选择模型，当前 …，推理等级 …」，屏幕阅读器信息不丢失）。

## 安装

1. 把仓库放到任意目录，例如 `~/dsh-plugins/dsh-composer-tweaks`。
2. 在 profile（默认 `desktop`）的 `package.json` 增加依赖 `"dsh-composer-tweaks": "link:<仓库绝对路径>"`，并在 `dsh.profile.bundles` 增加对应条目，或使用 `plugin_manager({action:'install_bundle', target:'<仓库绝对路径>'})`。
3. 客户端改动后向 profile `cordis.patch.yml` 追加一行注释触发 HMR（约数秒），刷新页面生效。
4. 用 `plugin_manager list_bundles` 确认 `enabled` / `installed` 为 true。

## 文件

`package.json`、`index.js`（空宿主入口）、`client.js`、`cordis.patch.yml`、`README.md`。

## 已知限制 / 注意

- 属于演示层装饰：若 DSH 升级后输入框 DOM 类名/结构变化（如 `triggerEffort` 类名或 `[data-composer-card]` 属性），需要同步调整 `client.js` 选择器。
- 隐藏权限下拉后，GUI 内不再能临时切换权限；如需恢复，禁用本插件并刷新即可（原控件未被删除，只是 CSS 隐藏）。
- 模型名不再直接显示在触发器上（只显示鲸鱼 + 强度字母）；完整模型名仍保留在按钮 `aria-label` 与下拉菜单中。
- 不修改任何 DSH 配置或插件源码，也不读写会话/业务数据。

## 回滚

1. `plugin_manager({action:'set_bundle', target:'dsh-composer-tweaks', enabled:false})`（或 `remove_bundle`），刷新页面即可恢复原模型文字显示与权限下拉；
2. 或从 profile 备份恢复 `package.json`、`cordis.patch.yml`、`pnpm-lock.yaml` 后重启 DSH。
