import type { Element, Root } from 'hast'
import type { Plugin } from 'unified'
import { SKIP, visit } from 'unist-util-visit'

function getImgAlt(node: Element): string {
  if (node.tagName === 'img') {
    return String(node.properties?.alt || '').trim()
  }
  for (const child of node.children) {
    if (child.type === 'element' && child.tagName === 'img') {
      return String(child.properties?.alt || '').trim()
    }
  }
  return ''
}

function isImageLink(node: Element): boolean {
  if (node.tagName !== 'a')
    return false
  const children = node.children.filter(c => c.type === 'element' || (c.type === 'text' && c.value.trim()))
  return children.length === 1 && children[0].type === 'element' && children[0].tagName === 'img'
}

function createFigure(className: string, children: Element['children']): Element {
  return {
    type: 'element',
    tagName: 'figure',
    properties: { className: [className] },
    children,
  }
}

function createFigcaption(text: string): Element {
  return {
    type: 'element',
    tagName: 'figcaption',
    properties: {},
    children: [{ type: 'text', value: text }],
  }
}

function prepareClassicBlocks(tree: Root) {
  visit(tree, 'element', (node, index, parent) => {
    if (!parent || index === undefined || !['p', 'section'].includes(node.tagName))
      return
    const content = node.children.filter(c => c.type !== 'text' || c.value.trim())
    const first = content[0]
    // Keep a labeled repository URL copyable before the footnote pass.
    if (first?.type === 'text' && /^仓库地址[：:]?$/.test(first.value.trim())) {
      const last = content.at(-1)
      if (last?.type !== 'element' || last.tagName !== 'a' || content.length > 3)
        return
      const middle = content[1]
      if (content.length === 3 && !(middle.type === 'element' && middle.tagName === 'br'))
        return
      const href = String(last.properties.href || '')
      if (!/^https?:\/\//i.test(href) || last.children.length !== 1 || last.children[0].type !== 'text' || last.children[0].value !== href)
        return
      node.properties.className = ['repository-address']
      node.children = [first, { type: 'element', tagName: 'br', properties: {}, children: [] }, ...last.children]
      return
    }
    if (!content.length || !content.every(c => c.type === 'element' && (c.tagName === 'img' || isImageLink(c))))
      return

    let next = index + 1
    while (parent.children[next]?.type === 'text') {
      const space = parent.children[next]
      if (space.type !== 'text' || space.value.trim())
        break
      next++
    }
    const after = parent.children[next]
    const caption = after?.type === 'element' && after.tagName === 'p' ? after : undefined
    const em = caption?.children[0]
    const explicit = caption?.children.length === 1 && em?.type === 'element' && em.tagName === 'em'
    if (!explicit && (node.properties.style || node.tagName === 'section'))
      return

    const figure = createFigure(content.length > 1 ? 'figure-row' : 'figure-image', content)
    if (explicit) {
      figure.children.push({ ...createFigcaption(''), children: em.children })
      parent.children.splice(next, 1)
    }
    else if (content.length === 1 && first.type === 'element') {
      const alt = getImgAlt(first)
      if (alt)
        figure.children.push(createFigcaption(alt))
    }
    parent.children[index] = figure
    return SKIP
  })
}

const rehypeFigureWrapper: Plugin<[{ classic?: boolean }?], Root> = ({ classic } = {}) => {
  return (tree) => {
    if (classic)
      prepareClassicBlocks(tree)
    visit(tree, 'element', (node: Element, index, parent) => {
      if (!parent || typeof index !== 'number')
        return
      if (classic && (node.tagName === 'section' || node.tagName === 'p') && node.properties.style
        && node.children.every(c => c.type === 'text' ? !c.value.trim() : c.type === 'element' && c.tagName === 'img'))
        return SKIP
      const parentEl = parent as Element

      if (isImageLink(node)) {
        if (parentEl.tagName === 'figure')
          return

        const alt = getImgAlt(node)
        const figureChildren: Element['children'] = alt ? [node, createFigcaption(alt)] : [node]
        parent.children.splice(index, 1, createFigure('figure-image', figureChildren))
        return SKIP
      }

      if (node.tagName === 'img') {
        if (parentEl.tagName === 'figure')
          return
        if (parentEl.tagName === 'picture')
          return
        if (parentEl.tagName === 'a')
          return

        const alt = String(node.properties?.alt || '').trim()
        const figureChildren: Element['children'] = alt ? [node, createFigcaption(alt)] : [node]
        parent.children.splice(index, 1, createFigure('figure-image', figureChildren))
        return SKIP
      }

      if (node.tagName === 'table') {
        if (parentEl.tagName === 'figure')
          return
        const classNames = node.properties?.className
        const classList = Array.isArray(classNames) ? classNames : typeof classNames === 'string' ? classNames.split(/\s+/) : []
        if (classList.includes('frontmatter-table'))
          return

        parent.children.splice(index, 1, createFigure('figure-table', [node]))
        return SKIP
      }
    })
  }
}

export default rehypeFigureWrapper
