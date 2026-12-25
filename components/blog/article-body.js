import Link from 'next/link'
import { ALL_BLOGS, isPublished } from '@/lib/data/blogs'
import CaseNote from '@/components/blog/case-note'

// Server-rendered Markdown subset used by every article (no client JavaScript needed, so the full
// text is in the HTML that crawlers receive). Supported syntax:
//   ## H2 / ### H3, paragraphs, "- " bullet lists, "1. " numbered lists,
//   **bold**, *italic*, [link text](/path or https://…),
//   | tables | (first row = header, second row = --- separator),
//   > callout lines (consecutive lines join into one box),
//   {{case-note}} on its own line → the approved case-study note (renders nothing until approved).
//
// Internal links to /blog/<slug> are checked at build time: an unknown slug fails the build, and a
// link from a published article to a draft renders as plain text until the draft is published.

export const slugify = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function resolveBlogLink(href, fromDraft) {
  const m = /^\/blog\/([^/#?]+)/.exec(href)
  if (!m) return 'link'
  if (!ALL_BLOGS.some(b => b.slug === m[1])) throw new Error(`Article links to unknown blog slug: ${href}`)
  return fromDraft || isPublished(m[1]) ? 'link' : 'text'
}

function inline(text, ctx, keyPrefix) {
  const parts = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\*(.+?)\*/g
  let m; let last = 0; let k = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const key = `${keyPrefix}-${k++}`
    if (m[1]) {
      const [label, href] = [m[1], m[2]]
      if (/^https?:\/\//.test(href)) {
        parts.push(<a key={key} href={href} target="_blank" rel="noopener" className="text-primary underline underline-offset-4">{label}</a>)
      } else if (resolveBlogLink(href, ctx.draft) === 'text') {
        parts.push(<span key={key}>{label}</span>)
      } else {
        parts.push(<Link key={key} href={href} className="text-primary underline underline-offset-4">{label}</Link>)
      }
    } else if (m[3]) parts.push(<strong key={key} className="text-heading font-semibold">{inline(m[3], ctx, key)}</strong>)
    else if (m[4]) parts.push(<em key={key} className="italic">{m[4]}</em>)
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

const cells = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim())

export default function ArticleBody({ body, draft = false }) {
  const ctx = { draft }
  const lines = body.split('\n')
  const nodes = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const key = `n${i}`
    if (line.startsWith('## ')) {
      const t = line.slice(3).trim()
      nodes.push(<h2 key={key} id={slugify(t)} className="scroll-mt-28 text-3xl md:text-4xl font-semibold tracking-tight text-gradient mt-14 mb-4">{t}</h2>)
      i++
    } else if (line.startsWith('### ')) {
      const t = line.slice(4).trim()
      nodes.push(<h3 key={key} id={slugify(t)} className="scroll-mt-28 text-xl md:text-2xl font-semibold text-heading mt-8 mb-3">{inline(t, ctx, key)}</h3>)
      i++
    } else if (line.trim() === '{{case-note}}') {
      nodes.push(<CaseNote key={key} />)
      i++
    } else if (line.trim().startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i]); i++ }
      const [head, , ...rest] = rows
      nodes.push(
        <div key={key} className="my-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left text-[14px] text-body">
            <thead className="bg-secondary text-heading"><tr>{cells(head).map((c, j) => <th key={j} scope="col" className="px-4 py-3 font-semibold">{inline(c, ctx, `${key}h${j}`)}</th>)}</tr></thead>
            <tbody>{rest.map((r, ri) => <tr key={ri} className="border-t border-border">{cells(r).map((c, j) => <td key={j} className="px-4 py-3 align-top">{inline(c, ctx, `${key}r${ri}c${j}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )
    } else if (line.startsWith('> ')) {
      const block = []
      while (i < lines.length && lines[i].startsWith('> ')) { block.push(lines[i].slice(2)); i++ }
      nodes.push(<aside key={key} className="my-6 rounded-2xl border border-border bg-card p-5 text-[15px] text-body leading-relaxed">{block.map((b, j) => <p key={j} className={j ? 'mt-2' : ''}>{inline(b, ctx, `${key}q${j}`)}</p>)}</aside>)
    } else if (/^\d+\. /.test(line) || line.startsWith('- ')) {
      const ordered = /^\d+\. /.test(line)
      const items = []
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : lines[i].startsWith('- '))) {
        items.push(<li key={i}>{inline(lines[i].replace(ordered ? /^\d+\. / : /^- /, ''), ctx, `${key}l${i}`)}</li>)
        i++
      }
      const Tag = ordered ? 'ol' : 'ul'
      nodes.push(<Tag key={key} className={`${ordered ? 'list-decimal' : 'list-disc'} pl-6 space-y-2 my-4 text-[16px] text-body leading-relaxed`}>{items}</Tag>)
    } else if (line.trim() === '') {
      i++
    } else {
      nodes.push(<p key={key} className="my-4 text-[16px] text-body leading-relaxed">{inline(line.trim(), ctx, key)}</p>)
      i++
    }
  }
  return <div>{nodes}</div>
}

/** H2 headings of a body, for the table of contents. */
export const headingsOf = body => body.split('\n').filter(l => l.startsWith('## ')).map(l => l.slice(3).trim())
