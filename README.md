# DSH 输入框精简插件（dsh-composer-tweaks）

为 DeepSeek Harness Desktop 做的会话输入框（composer）外观精简：纯客户端 CSS + DOM 装饰，不改 DSH 源码、不拦截事件。与 `dsh-prompt-enhancer` 配套但相互独立。

## 改动内容

1. **模型触发器：只显示 DeepSeek 小鲸鱼，颜色按推理强度进度填充**
   - 原样保留触发器按钮与点击行为：点击「小鲸鱼」仍打开原有 `[data-model-menu]` 下拉（模型 / 推理等级 / 智能体团队协作），选项与模型切换逻辑不变。
   - 隐藏触发器内原文字/图标/chevron，注入 `span.dsh-cmt-model`：22×16 小鲸鱼 SVG 叠两层——底层为灰色（`#ADB2B8`，`opacity: .38`，更淡）鲸鱼，上层为品牌蓝（`#4D6BFE`）鲸鱼并用 `clip-path: inset(上 0 0 0)` 按进度**从下往上**填充（液位/电量式）；不再显示 L/H/M 字母。
   - 进度映射（三档）：`Low → 1/3`（33.33%）、`High → 2/3`（66.67%）、`Max → 3/3`（100%）；取不到推理等级时只显示灰色鲸鱼。切换强度后填充比例即时变化（带 0.18s 过渡）。
   - **蓝色鱼身内带波浪水纹**：蓝色层不是纯色块，内部叠了一条半透明波浪带 + 两条细波纹，用 `<clipPath>` 裁进鲸鱼轮廓（只在鱼身内部可见，不会溢到灰底或外面）；波浪带 2.1s 正向、波纹 3.4s 反向循环滚动，水位越高水纹越多；`prefers-reduced-motion` 下自动静止。
   - 通过 MutationObserver + `requestAnimationFrame` 节流跟随 React 重渲染更新进度，切换强度后即时反映。
2. **隐藏权限下拉**
   - `[data-composer-card] [data-slot="conversation.input.permission"] { display: none !important }`。
   - 适合默认使用完全权限、几乎不切换权限的使用方式；权限设置本身未被修改；其他位置的权限相关 UI 不受影响。

## 位置与交互

- 输入框右下角工具组：`[提示词增强 ✨ 图标（见 dsh-prompt-enhancer）] [🐳 进度填充 → 点击打开模型菜单] [麦克风] [发送]`。
- 修改后工具行左侧仅剩 `+` 与 `选择 Agent`（会话内为模式/计划等原有元素），不再出现「完全权限」下拉。
- 小鲸鱼是触发器按钮的子元素，整块都可点击；hover / 键盘 / 无障碍标签沿用原按钮（`aria-label` 仍为「选择模型，当前 …，推理等级 …」，屏幕阅读器信息不丢失）；hover 提示为「推理强度：High（2/3）· 点击切换模型/等级」。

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
- 模型名与等级文本不再直接显示在触发器上（只显示鲸鱼进度填充）；完整模型名与等级仍保留在按钮 `aria-label`、悬停提示与下拉菜单中。
- 进度映射按当前 DSH 的三档（Low / High / Max）实现；若接入的模型使用其他等级名/更多档位，图标填充兼容性需后续补充。
- 不修改任何 DSH 配置或插件源码，也不读写会话/业务数据。

## 回滚

1. `plugin_manager({action:'set_bundle', target:'dsh-composer-tweaks', enabled:false})`（或 `remove_bundle`），刷新页面即可恢复原模型文字显示与权限下拉；
2. 或从 profile 备份恢复 `package.json`、`cordis.patch.yml`、`pnpm-lock.yaml` 后重启 DSH。
