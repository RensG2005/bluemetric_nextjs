import { NextRequest, NextResponse } from 'next/server'
import { savePost } from '@/lib/posts'
import path from 'path'
import fs from 'fs'

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80)
}

function verifyAuth(req: NextRequest): boolean {
  const cookie = req.headers.get('cookie') ?? ''
  const match = cookie.match(/(?:^|;\s*)admin_auth=([^;]+)/)
  if (!match) return false
  return match[1] === process.env.ADMIN_PASSWORD
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get('content-type') ?? ''

  if (contentType.includes('application/json')) {
    const body = await req.json() as { action?: string; password?: string }
    if (body.action === 'login') {
      if (!body.password || body.password !== process.env.ADMIN_PASSWORD) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
      const res = NextResponse.json({ ok: true })
      res.cookies.set('admin_auth', body.password, {
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 8,
        path: '/',
      })
      return res
    }
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
  }

  if (!verifyAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const formData = await req.formData()
  const title = (formData.get('title') as string)?.trim()
  const author = (formData.get('author') as string)?.trim()
  const date = (formData.get('date') as string)?.trim()
  const category = (formData.get('category') as string)?.trim() || 'Monthly Market Intelligence'
  const body = (formData.get('body') as string)?.trim()

  if (!title || !author || !date || !body) {
    return NextResponse.json({ error: 'title, author, date, and body are required.' }, { status: 400 })
  }

  const imageFiles = formData.getAll('images') as File[]
  const savedImages: string[] = []

  const publicImagesDir = path.join(process.cwd(), 'public', 'images')
  if (!fs.existsSync(publicImagesDir)) fs.mkdirSync(publicImagesDir, { recursive: true })

  for (const file of imageFiles) {
    if (!file.size) continue
    const ext = file.name.split('.').pop() ?? 'jpg'
    const imgName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const imgPath = path.join(publicImagesDir, imgName)
    const buffer = Buffer.from(await file.arrayBuffer())
    fs.writeFileSync(imgPath, buffer)
    savedImages.push(`/images/${imgName}`)
  }

  const slug = slugify(title)
  const year = date.slice(0, 4)

  savePost(slug, { title, author, date, year, category, images: savedImages }, body)

  const hookUrl = process.env.VERCEL_DEPLOY_HOOK_URL
  if (hookUrl) {
    await fetch(hookUrl, { method: 'POST' }).catch(() => {})
  }

  return NextResponse.json({ ok: true, slug })
}
