import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

const contentDir = path.join(process.cwd(), 'content')

export interface PostMeta {
  slug: string
  title: string
  author: string
  date: string
  year: string
  category: string
  excerpt: string
  coverImage: string | null
  images: string[]
}

export interface Post extends PostMeta {
  contentHtml: string
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(contentDir)) return []
  const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.md'))
  const posts = files.map(filename => {
    const slug = filename.replace(/\.md$/, '')
    const raw = fs.readFileSync(path.join(contentDir, filename), 'utf8')
    const { data, content } = matter(raw)
    const year = data.year?.toString() ?? data.date?.toString().slice(0, 4) ?? ''
    const images: string[] = Array.isArray(data.images) ? data.images : []
    const excerptRaw = content.replace(/^#+\s.+$/gm, '').replace(/!\[.*?\]\(.*?\)/g, '').replace(/\*\*/g, '').trim()
    const excerpt = excerptRaw.split('\n').find(l => l.trim().length > 40)?.trim().slice(0, 160) ?? ''
    return {
      slug,
      title: data.title ?? slug,
      author: data.author ?? '',
      date: data.date ? String(data.date) : '',
      year,
      category: data.category ?? 'Monthly Market Intelligence',
      excerpt,
      coverImage: images[0] ?? null,
      images,
    }
  })
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export async function getPost(slug: string): Promise<Post | null> {
  const filePath = path.join(contentDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  const processed = await remark().use(remarkHtml, { sanitize: false }).process(content)
  const contentHtml = processed.toString()
  const year = data.year?.toString() ?? data.date?.toString().slice(0, 4) ?? ''
  const images: string[] = Array.isArray(data.images) ? data.images : []
  const excerptRaw = content.replace(/^#+\s.+$/gm, '').replace(/!\[.*?\]\(.*?\)/g, '').replace(/\*\*/g, '').trim()
  const excerpt = excerptRaw.split('\n').find(l => l.trim().length > 40)?.trim().slice(0, 160) ?? ''
  return {
    slug,
    title: data.title ?? slug,
    author: data.author ?? '',
    date: data.date ? String(data.date) : '',
    year,
    category: data.category ?? 'Monthly Market Intelligence',
    excerpt,
    coverImage: images[0] ?? null,
    images,
    contentHtml,
  }
}

export function savePost(slug: string, frontmatter: Record<string, unknown>, body: string): void {
  if (!fs.existsSync(contentDir)) fs.mkdirSync(contentDir, { recursive: true })
  const fm = Object.entries(frontmatter)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join('\n')
  const content = `---\n${fm}\n---\n\n${body}`
  fs.writeFileSync(path.join(contentDir, `${slug}.md`), content, 'utf8')
}
