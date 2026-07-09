# Untitled — Everzone NAS 设计系统

> Figma 文件：[Untitled](https://www.figma.com/design/Da53RRWqbZpD0lSCdsdDq1/Untitled?node-id=0-1)  
> File Key: `Da53RRWqbZpD0lSCdsdDq1`

本文件从设计稿（22 个 onboarding 画板）中提取组件、颜色与 UI 规范，并通过插件写入 Figma 文件。

---

## 如何将规范写入 Figma 文件

Cloud Agent 环境无法直接调用 Figma MCP 写入（需 OAuth `mcp:connect`）。请任选以下方式：

### 方式 A：运行本地插件（推荐，约 1 分钟）

1. 在 Figma Desktop 打开 [Untitled 文件](https://www.figma.com/design/Da53RRWqbZpD0lSCdsdDq1/Untitled)
2. 菜单 **Plugins → Development → Import plugin from manifest…**
3. 选择仓库路径：`design/untitled-figma/plugin/manifest.json`
4. 运行插件 **Everzone Design System Builder**
5. 将自动创建页面 **`📐 Design System`**，包含：
   - Figma Variables（Color / Spacing / Radius）
   - 颜色色板文档
   - 字体规范
   - 间距与圆角
   - 组件样例（Button、Input、Checkbox）
   - UI 使用指南

### 方式 B：在 Cursor Desktop 连接 Figma MCP

1. **Settings → MCP → Figma → Authenticate**
2. 回到对话说「继续写入 Figma」，Agent 将执行 `use-figma-scripts/` 中的脚本

---

## 本地校验插件（无需 Figma Desktop）

Cloud Agent / CI 无法打开 Figma Desktop，因此提供一个基于 Node 的无头校验脚本，
它用最小化的 `figma.*` mock 执行 `plugin/code.js`，验证设计系统能被无错构建：

```bash
node design/untitled-figma/plugin/validate.mjs
```

通过时会打印创建的页面、Section、Variable Collection、颜色变量与组件数量。

---

## 源设计稿结构

| Section | 画板数 | 内容 |
|---------|--------|------|
| Section 1 | 22 | 设备初始化、账号注册、Recovery Key |

主要画板：01 首次打开 → 02 权限 → 06 命名设备 → 07–11 注册流程 → 15 Recovery Key

画板尺寸：**1920×1080**

---

## 颜色规范

| Token | 色值 | 用途 |
|-------|------|------|
| `color/primary` | `#2563EB` | 主色、主按钮、链接 |
| `color/primary-dark` | `#243C6C` | 深色品牌 |
| `color/primary-subtle` | `#EEF6FF` | 浅蓝背景 |
| `color/text-primary` | `#111111` | 主文字 |
| `color/text-body` | `#1D2433` | 输入内容 |
| `color/text-secondary` | `#666666` | 标签 |
| `color/text-tertiary` | `#999999` | 辅助信息 |
| `color/surface` | `#FFFFFF` | 面板背景 |
| `color/surface-subtle` | `#F6F6F6` | 输入框背景 |
| `color/border` | `#D9D9D9` | 边框 |
| `color/surface-dark` | `#171F2E` | 深色面板 |
| `color/system-red/yellow/green` | macOS 窗口按钮色 | |

完整 Token 见 [`tokens.json`](./tokens.json)

---

## 字体规范

| Token | 字体 | 字号 | 字重 | 行高 |
|-------|------|------|------|------|
| `text/h1` | SF Pro / Inter | 24px | 590 | 28px |
| `text/body` | SF Pro / Inter | 16px | 400 | 20px |
| `text/body-medium` | SF Pro / Inter | 16px | 510 | 20px |
| `text/label` | SF Pro / Inter | 14px | 400 | 18px |
| `text/caption` | SF Pro / Inter | 12px | 400 | 18px |
| `text/caption-zh` | Noto Sans SC | 14px | 400 | 18px |

---

## 间距与圆角

**Spacing:** 4 · 8 · 12 · 16 · 24 · 28 · 40 px  
**Radius:** 4 (checkbox) · 8 · 12 (button/input) · 999 (pill)

---

## UI 组件

| 组件 | 规格 |
|------|------|
| **Button/Primary** | 480×48px，圆角 12px，`#2563EB` 底，白字 16px |
| **Button/Secondary** | 240×48px，白底描边 |
| **Input/Text** | 480×48px，圆角 12px，`#F6F6F6` 底，padding 12px |
| **Checkbox** | 16×16px，圆角 4px |
| **Step Indicator** | 48×48px 圆形序号，未完成 opacity 40% |
| **Link** | 14px，`#2563EB`，下划线 |

---

## 布局规范

- **双栏布局**：左设备预览 + 步骤条，右表单区（宽 480px）
- **主按钮**：宽 480px，距表单区底部 40px
- **表单项间距**：16px（标签与输入框 8px）

---

## 文件清单

| 路径 | 说明 |
|------|------|
| `tokens.json` | 机器可读设计 Token |
| `plugin/code.js` | Figma 插件（写入设计系统到文件） |
| `use-figma-scripts/` | MCP 脚本（OAuth 连接后使用） |
