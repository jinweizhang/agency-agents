# Everzone NAS — 设计组件与设计规范

> 来源：[everzone-nas Figma 文件](https://www.figma.com/design/R8teUJjhKpj9KS2DDW8hzz/everzone-nas?node-id=87-676)  
> 提取时间：2026-07-09  
> 关联账号：zhangjinwei2010@gmail.com (Jinwei Zhang)

---

## 1. 文件概览

| 属性 | 值 |
|------|-----|
| 文件名 | everzone nas |
| File Key | `R8teUJjhKpj9KS2DDW8hzz` |
| 页面 | Page 1（主流程）、Page 2（精简版 onboarding） |
| 画板尺寸 | **1920 × 1080**（桌面）、**1280 × 1024**（紧凑） |
| 已发布组件 | 8 个图标组件 |
| Figma Variables | 未配置（颜色/间距为硬编码值） |
| Figma Styles | 未发布独立 Text/Color Styles |

**说明：** 当前设计以 Frame + Group 组织，尚未建立完整的 Figma Design System（Variables / Styles / Component Sets）。以下规范从现有画板中归纳提取，供开发落地参考。

---

## 2. 产品模块与页面流程

### 2.1 Page 1 — Section 1：设备初始化 & 账号注册

| 序号 | 画板名称 | 说明 |
|------|----------|------|
| 01 | 首次打开应用 | 应用启动页 |
| 02 | Set up new device - 获取权限 | 新设备权限申请 |
| 03 | Set up new device - 局域网扫描可用设备 | 扫描中 |
| 04 | 局域网内未发现设备 | 空状态 |
| 05 | 局域网内发现设备 | 设备列表 |
| 06 | 命名新设备 | 设备命名 + 协议勾选 |
| 07–11 | 账号注册（多状态） | 注册表单、密码显隐、校验错误、头像选择 |
| 15 | 初始账号 Recovery Key | 恢复密钥展示 |

### 2.2 Page 1 — Section 2：常态登录

| 序号 | 画板名称 | 说明 |
|------|----------|------|
| 24 | Sign in to existing device | 登录入口 |
| 25 | 设备 ID 登录 | |
| 26 | IP 地址登录 | |
| 27 | 密码可见 | |
| 28 | 扫码登录 | |
| 29 | 国家区域选择 | |
| 30–34 | more connection 系列 | 设备发现/连接 |
| 35–37 | 校验中 / 账号密码错误 / 连接失败 | 状态反馈 |

### 2.3 Page 1 — Section 3：邀请注册 H5

| 序号 | 画板名称 | 说明 |
|------|----------|------|
| 38–46 | 邀请注册 H5 全流程 | 空表单、选中态、报错、提交中、成功、失效、失败 |

### 2.4 Page 1 — Section 4：密码重置

| 序号 | 画板名称 | 说明 |
|------|----------|------|
| 47–64 | Forgot password / Recovery Key 重置 | 模式选择、申请提交、设备连接、新密码设置 |

### 2.5 Page 2 — Section 1

Page 2 为 Page 1 Section 1 的子集，聚焦 **06–15** 步骤的 1920×1080 版本，用于 onboarding 核心路径评审。

---

## 3. 设计组件清单

### 3.1 已发布 Figma 组件（图标）

基于 Remix Icon 命名规范，均为 **24×24** 矢量图标：

| 组件名 | 用途 |
|--------|------|
| `eye-off-line` | 隐藏密码 |
| `eye-line` | 显示密码 |
| `close-circle-line` | 清除/关闭（圆形） |
| `close-line` | 关闭 |
| `edit-line` | 编辑 |
| `add-line` | 添加 |
| `select-box-multiple-blank-line` | 多选/空白选择框 |
| `download-cloud-2-line` | 云下载 |

### 3.2 界面级组件（从画板归纳，待组件化）

| 组件 | 描述 | 关键规格 |
|------|------|----------|
| **Primary Button** | 主操作按钮（Next / Continue） | 高 48px，圆角 12px，背景 `#2563EB`，文字白色 16px |
| **Secondary Button** | 次要/描边按钮 | 高 48px，圆角 8–12px，白底或透明 |
| **Text Input** | 单行输入框 | 高 48px，圆角 12px，背景 `#F6F6F6`，内边距 12px |
| **Checkbox** | 协议勾选 | 16×16px，圆角 4px，未选中边框 `rgba(0,0,0,0.3)` |
| **Step Indicator** | 左侧步骤条（1–4 步） | 圆形序号 48×48px，步骤间距 16px，未完成 opacity 40% |
| **Form Label** | 表单标签 | 14px，`#666666`，行高 18px |
| **Link Text** | 协议链接 | 14px，`#2563EB`，下划线 |
| **Avatar Picker** | 头像选择/上传 | 含默认头像、本地上传、裁剪区域 |
| **Recovery Key Card** | 恢复密钥展示 | 等宽字体 22px，可复制 |
| **macOS Window Chrome** | 窗口控制栏 | 红黄绿按钮 `#FF5F57` / `#FFBD2E` / `#28C840` |
| **Device Card** | 局域网设备列表项 | 设备名 + IP/序列号 |
| **Error State** | 表单/连接错误 | 红色提示文案 + 图标 |
| **Empty State** | 未发现设备 | 插画 + 说明文字 + 重试按钮 |

### 3.3 布局模式

**Onboarding 双栏布局（1920×1080）**

```
┌─────────────────────────────────────────────────────────────┐
│  [macOS Chrome]                                              │
│  ┌──────────────────┬──────────────────────────────────┐  │
│  │  左侧：设备预览    │  右侧：表单区（宽 800px）            │  │
│  │  + 步骤指示器      │  标题 24px                         │  │
│  │  (深色背景)        │  表单字段                           │  │
│  │                  │  Primary Button（底对齐，宽 480px）   │  │
│  └──────────────────┴──────────────────────────────────┘  │
│  [Logo]                                                      │
└─────────────────────────────────────────────────────────────┘
```

- 内容区水平居中，左右分栏约 **800px + 800px**
- 表单内容区常用宽度：**480px**
- 主按钮宽度：**480px** 或 **240px**（视场景）

---

## 4. 设计规范（Design Tokens）

### 4.1 颜色

| Token | 色值 | 用途 |
|-------|------|------|
| `color-primary` | `#2563EB` | 主色、链接、主按钮 |
| `color-primary-dark` | `#243C6C` | 深色品牌色 |
| `color-primary-alt` | `#126CF5` | 辅助蓝 |
| `color-primary-subtle` | `#EEF6FF` | 浅蓝背景 |
| `color-text-primary` | `#111111` / `#111827` | 主文字 |
| `color-text-body` | `#1D2433` | 输入框文字 |
| `color-text-secondary` | `#666666` | 标签、说明 |
| `color-text-tertiary` | `#999999` | 辅助信息、序列号 |
| `color-text-muted` | `#64748B` | 弱化文字 |
| `color-text-disabled` | `#CCCCCC` | 禁用/可选说明 |
| `color-surface` | `#FFFFFF` | 卡片/面板背景 |
| `color-surface-subtle` | `#F6F6F6` | 输入框背景 |
| `color-surface-dark` | `#171F2E` | 深色面板 |
| `color-border` | `#D9D9D9` | 分割线、边框 |
| `color-warning` | `#F59E0B` | 警告 |
| `color-system-red` | `#FF5F57` | macOS 关闭按钮 |
| `color-system-yellow` | `#FFBD2E` | macOS 最小化 |
| `color-system-green` | `#28C840` | macOS 全屏 |

### 4.2 字体

| 字体 | 场景 |
|------|------|
| **SF Pro** | macOS 客户端 UI（英文界面主字体） |
| **Inter** | 标题、正文、按钮（跨平台） |
| **Noto Sans SC** | 中文界面（上传头像、裁剪等） |

#### 字号层级

| 层级 | 字体 | 字号 | 字重 | 行高 | 示例 |
|------|------|------|------|------|------|
| Display | Inter | 300px | 400–600 | ~363px | 流程分区大标题（设计稿标注用） |
| H1 | Inter / SF Pro | 24–30px | 590–700 | 28–40px | "Name your NAS" |
| H2 | Inter | 22–28px | 500–700 | 26–38px | "Nearby devices" |
| Body | SF Pro / Inter | 16px | 400–510 | 20px | 按钮文字、输入内容 |
| Label | SF Pro / Inter | 14px | 400 | 18px | "Device name"、协议文字 |
| Caption | Inter / SF Pro | 12–13px | 400 | 18px | 序列号、可选说明 |
| Mono | Inter | 22px | 600 | 26px | Recovery Key |

### 4.3 间距（Spacing）

从 Auto Layout 使用频率归纳：

| Token | 值 | 用途 |
|-------|-----|------|
| `space-1` | 4px | 紧凑元素间距 |
| `space-2` | 8px | 标签与输入框、图标与文字 |
| `space-2.5` | 10px | 中等间距 |
| `space-3` | 12px | 输入框内边距、常用 padding |
| `space-4` | 16px | 表单项间距、步骤间距 |
| `space-6` | 24px | 区块间距 |
| `space-7` | 28px | 大区块 |
| `space-10` | 40px | 标题与内容、按钮上边距 |

### 4.4 圆角（Border Radius）

| Token | 值 | 用途 |
|-------|-----|------|
| `radius-sm` | 4px | Checkbox |
| `radius-md` | 8px | 小按钮、标签 |
| `radius-lg` | 12px | 输入框、主按钮、卡片 |
| `radius-full` | 999px | 圆形/胶囊 |

### 4.5 组件尺寸

| 组件 | 高度 | 宽度 | 圆角 |
|------|------|------|------|
| Primary Button | 48px | 240 / 380 / 480px | 12px |
| Text Input | 48px | 480px（标准） | 12px |
| Checkbox | 16px | 16px | 4px |
| Step Circle | 48px | 48px | 50% |
| Icon | 24px | 24px | — |

---

## 5. 交互状态

| 状态 | 表现 |
|------|------|
| **默认** | 输入框 `#F6F6F6` 背景 |
| **选中/聚焦** | 邀请注册 H5 有独立「输入框选中态」画板 |
| **错误** | 密码不匹配、密码规则报错、账号已存在等独立画板 |
| **禁用/未完成步骤** | `opacity: 40%` |
| **悬浮** | 头像选择有「默认头像选择-悬浮」画板 |
| **加载中** | "设备连接、账号信息校验中"、"Submitting" |
| **成功/失败** | 独立结果页画板 |

---

## 6. 开发对接建议

### 6.1 CSS Variables 草案

```css
:root {
  /* Colors */
  --color-primary: #2563EB;
  --color-primary-dark: #243C6C;
  --color-text-primary: #111111;
  --color-text-secondary: #666666;
  --color-text-tertiary: #999999;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #F6F6F6;
  --color-border: #D9D9D9;

  /* Typography */
  --font-sans: 'SF Pro', 'Inter', system-ui, sans-serif;
  --font-cjk: 'Noto Sans SC', 'PingFang SC', sans-serif;
  --text-h1: 600 24px/28px var(--font-sans);
  --text-body: 400 16px/20px var(--font-sans);
  --text-label: 400 14px/18px var(--font-sans);
  --text-caption: 400 12px/18px var(--font-sans);

  /* Spacing */
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-10: 40px;

  /* Radius */
  --radius-md: 8px;
  --radius-lg: 12px;

  /* Components */
  --input-height: 48px;
  --button-height: 48px;
  --form-width: 480px;
}
```

### 6.2 待优化项（设计系统建设）

1. **建立 Figma Variables**：将 `#2563EB`、`#F6F6F6` 等硬编码色值转为语义化 Token
2. **组件化**：将 Button、Input、Checkbox、Step 等从 Group 升级为 Component + Variant
3. **统一字体**：SF Pro / Inter / Noto Sans SC 混用，需明确各语言场景优先级
4. **发布 Text Styles & Color Styles**：便于设计与开发同步
5. **响应式规范**：1280×1024 与 1920×1080 的断点切换规则需文档化

---

## 7. 本地配置

Figma API Token 已配置在 `.env.local`（已加入 `.gitignore`，不会提交到 Git）。

```bash
# 复制模板并填入你的 Token
cp .env.example .env.local

# 验证连接
source .env.local
curl -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" https://api.figma.com/v1/me
```

**安全提醒：** Personal Access Token 具有账号访问权限，请勿分享或提交到代码仓库。若 Token 已泄露，请立即在 Figma Settings → Security 中撤销并重新生成。

---

## 8. 参考资源

- Figma 文件：[everzone-nas](https://www.figma.com/design/R8teUJjhKpj9KS2DDW8hzz/everzone-nas)
- 示例屏幕代码导出：`design/everzone-nas/index.tsx`（06. 命名新设备）
