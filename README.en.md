<p align="center">
  <img src="public/logo.png" alt="easymd" width="112">
</p>

<div align="center">

# easymd

[简体中文](./README.md) · **English**

**Format Markdown for WeChat Official Accounts and Zhihu.** Preview a draft, adjust the CSS and copy the formatted article into the publishing editor. Export HTML, images or PDF, or use a skill or MCP client to automate formatting.

[Open editor](https://easymd.vercel.app/) · [Quick start](#quick-start) · [Agent integration](#agent-integration) · [Documentation](#documentation)

</div>

## Quick start

Open the [online editor](https://easymd.vercel.app/) and paste this Markdown.

```markdown
## This week's reading group

> On Friday afternoon we'll discuss the first chapter.

Read `chapter-1.md` and bring a question.
```

Check the heading, blockquote and inline code in the preview. Use the WeChat copy button and paste the result into a draft. Check the formatting again in the publishing editor before you publish.

## Examples

- **Reuse a house style.** Import a custom `.css` file, save it as an option and try it on your next article.
- **Share a review copy.** Export a PDF or image and check that long paragraphs, quotations and code blocks fit.
- **Ask an agent.** Connect one of the clients below and send this request.

```text
Format this Markdown article as HTML for a WeChat Official Account.
Keep the wording, heading hierarchy and code blocks intact. Show me a preview first.
```

## Features and outputs

The live editor previews long-form Markdown. Copy directly to WeChat or try the Zhihu copy option, which is still being refined. You can also save HTML, images and PDF files or use print preview. Custom styles and multiple agent integrations share the same formatting pipeline.

## Scope

The editor focuses on WeChat Official Accounts and Zhihu. Use the toolbar for editing and MCP for automation. The legacy REST API and its Scalar page, PWA installation, file associations and command palette have been removed.

## Local development

From the repository directory, start the development server with pnpm.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:2663`.

## Agent integration

| Integration | Entry point | Suitable clients |
| --- | --- | --- |
| Skill | [`skills/easymd/`](./skills/easymd) | Codex, Claude Code, DeepSeek Harness and other skill hosts |
| Local MCP | `npx -y easymd-mcp` ([`agents/mcp/`](./agents/mcp)) | Claude Desktop, Cursor, Cline and other stdio MCP clients |
| Remote MCP | `https://easymd.vercel.app/mcp` | HTTP MCP clients |
| DSH bundle | `easymd-dsh` ([`agents/dsh/`](./agents/dsh)) | DeepSeek Harness, with five native tools and a skill for offline use |

Maintainers can build and package both integrations locally.

```bash
pnpm agent:build
pnpm dsh:pack
pnpm mcp:pack
```

The separate `pnpm agent:publish` command publishes both packages. See [agent integration](./docs/agents.md) and [DeepSeek Harness](./docs/dsh.md).

## Tech stack

TanStack Start, React 19, Vite 7, Tailwind CSS 4, shadcn/ui, TypeScript and pnpm.

## Documentation

[Features](./docs/features.md) · [Architecture](./docs/architecture.md) · [UI design](./docs/design.md) · [Agent integration](./docs/agents.md) · [DeepSeek Harness](./docs/dsh.md)

Once the app is running, visit `/docs/skill` and `/docs/mcp` for configuration details.

Based on the open-source project [miantiao-me/bm.md](https://github.com/miantiao-me/bm.md).

## License

[AGPL-3.0](./LICENSE). The software is provided without warranty. You may copy, distribute and modify it under the terms of the license.

## About the author

<p align="center">
  <a href="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp"><img src="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp" width="800" alt="Contact card for 川柏同学 with GitHub handle Rimagination and a WeChat QR code. Open the full-size image."></a>
</p>

## Star History

<p align="center">
  <a href="https://www.star-history.com/?repos=Rimagination%2Feasymd&amp;type=date&amp;legend=top-left">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Rimagination%2Feasymd&amp;type=date&amp;legend=top-left&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Rimagination%2Feasymd&amp;type=date&amp;legend=top-left&amp;theme=light" width="720" alt="GitHub star history for Rimagination/easymd">
    </picture>
  </a>
</p>

[Open the interactive Star History chart](https://www.star-history.com/?repos=Rimagination%2Feasymd&type=date&legend=top-left)
