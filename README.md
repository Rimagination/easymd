<p align="center">
  <img src="public/logo.png" alt="easymd" width="112">
</p>

<div align="center">

# easymd

**简体中文** · [English](./README.en.md)

**微信公众号与知乎 Markdown 排版工具。** 粘贴一篇 Markdown 草稿，预览标题、引用和代码块的样式，再复制到目标平台。支持自定义 CSS、导出 HTML 和 PDF，也可以由 Agent 通过 MCP 调用。

[在线编辑](https://easymd.vercel.app/) · [快速开始](#快速开始) · [Agent 与 MCP](#agent-集成) · [开发文档](#文档)

</div>

## 快速开始

打开[在线编辑器](https://easymd.vercel.app/)，粘贴下面这段 Markdown。

```markdown
## 本周读书会

> 周五下午讨论第一章。

请提前阅读 `chapter-1.md`，带一个问题来。
```

在预览区核对二级标题、引用和行内代码。选择公众号复制按钮，把内容粘贴进草稿箱。发布前再核对一次平台中的样式。

## 排版案例

- **沿用栏目样式**。导入自己的 `.css`，保存后用同一套样式预览下一篇稿件。
- **交给同事审阅**。导出 PDF 或图片，检查长段落、引用和代码块是否完整。
- **让 Agent 排版**。接入下方任一支持的客户端后，可以这样说。

```text
把这份 Markdown 排成适合微信公众号的 HTML，保留原文、标题层级和代码块，先给我预览。
```

## 特性

- 实时编辑与预览，适合长文排版
- 一键复制为微信公众号格式
- 保留知乎复制入口，便于继续完善适配
- 支持导出 HTML、图片、PDF 和打印预览
- 支持导入自定义 `.css` 样式并保存为可选排版样式
- 支持 MCP 协议，方便 AI Agent 调用排版能力
- 一套管线，多种 Agent 形态：skill、本地 MCP、远程 MCP、DSH bundle

## 当前取舍

- 已移除额外内容平台适配，聚焦微信公众号与知乎
- 已移除旧接口文档页，保留 MCP 配置入口
- 已移除 PWA、安装到桌面和文件关联能力
- 已移除命令面板，保留普通按钮栏操作

## 本地开发

在仓库目录中用 pnpm 启动开发服务器。

```bash
pnpm install
pnpm dev
```

访问 `http://localhost:2663`。

## Agent 集成

同一套 Markdown 管线，按宿主的能力选择形态：

| 形态       | 入口                                                 | 适用宿主                                         |
| ---------- | ---------------------------------------------------- | ------------------------------------------------ |
| Skill      | [`skills/easymd/`](./skills/easymd)                  | Codex、Claude Code、DSH 等读 skill 的 Agent      |
| 本地 MCP   | `npx -y easymd-mcp`（[`agents/mcp/`](./agents/mcp)） | Claude Desktop、Cursor、Cline、任何 MCP 客户端   |
| 远程 MCP   | `https://easymd.vercel.app/mcp`                      | 支持 HTTP MCP 的客户端                           |
| DSH bundle | `easymd-dsh`（[`agents/dsh/`](./agents/dsh)）        | DeepSeek Harness：5 个原生工具 + skill，离线可用 |

```bash
pnpm agent:build   # 构建两种产物
pnpm dsh:pack      # 打包 DSH bundle
pnpm mcp:pack      # 打包 stdio MCP server
pnpm agent:publish # 发布两个包
```

细节见 [docs/agents.md](./docs/agents.md) 与 [docs/dsh.md](./docs/dsh.md)。

## 技术栈

- TanStack Start
- React 19
- Vite 7
- Tailwind CSS 4
- shadcn/ui
- TypeScript
- pnpm

## 文档

- [功能说明](./docs/features.md)
- [架构设计](./docs/architecture.md)
- [UI 设计](./docs/design.md)
- [Agent 集成](./docs/agents.md)
- [DeepSeek Harness](./docs/dsh.md)
- AI 使用入口：运行项目后查看 `/docs/skill` 与 `/docs/mcp`

本项目基于 [miantiao-me/bm.md](https://github.com/miantiao-me/bm.md) 二次开发，感谢原项目的开源基础。

## 许可证

本项目以 [AGPL-3.0](./LICENSE) 发布。软件按许可证原样提供，不附带任何担保；你可以在许可证条款下复制、分发和修改本项目。

## 作者名片

<p align="center">
  <a href="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp"><img src="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp" width="800" alt="川柏同学的名片，含 GitHub 账号 Rimagination 和微信二维码。点击查看原图。"></a>
</p>

## Star History

<p align="center">
  <a href="https://www.star-history.com/?repos=Rimagination%2Feasymd&amp;type=date&amp;legend=top-left">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Rimagination%2Feasymd&amp;type=date&amp;legend=top-left&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Rimagination%2Feasymd&amp;type=date&amp;legend=top-left&amp;theme=light" width="720" alt="GitHub Star 变化曲线 · Rimagination/easymd">
    </picture>
  </a>
</p>

[查看交互版 Star History](https://www.star-history.com/?repos=Rimagination%2Feasymd&type=date&legend=top-left)
