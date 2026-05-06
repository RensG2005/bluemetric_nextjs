'use client'

import { useState, FormEvent } from 'react'

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error'

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', password: pw }),
    })
    if (res.ok) {
      onLogin()
    } else {
      setError('Incorrect password.')
    }
  }

  return (
    <div className="admin-login">
      <h1>Admin Access</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="pw">Password</label>
          <input
            id="pw"
            type="password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            autoFocus
          />
        </div>
        <button type="submit" className="btn-primary">Enter</button>
        {error && <p className="form-error">{error}</p>}
      </form>
    </div>
  )
}

function UploadForm() {
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [slug, setSlug] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('uploading')
    setErrorMsg('')

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        body: formData,
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error((body as { error?: string }).error ?? `Error ${res.status}`)
      }
      const result = await res.json() as { slug: string }
      setSlug(result.slug)
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed.')
    }
  }

  return (
    <div className="admin-wrap">
      <h1>Upload Blog Post</h1>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="title">Title *</label>
            <input id="title" name="title" type="text" required />
          </div>
          <div className="form-field">
            <label htmlFor="author">Author *</label>
            <input id="author" name="author" type="text" required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="date">Date *</label>
            <input id="date" name="date" type="date" required />
          </div>
          <div className="form-field">
            <label htmlFor="category">Category</label>
            <input id="category" name="category" type="text" placeholder="Monthly Market Intelligence" />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="body">Content (Markdown) *</label>
          <textarea id="body" name="body" required rows={16} style={{ fontFamily: 'monospace', fontSize: 13 }} />
        </div>
        <div className="form-field">
          <label htmlFor="images">Images (optional, first image used as cover)</label>
          <input id="images" name="images" type="file" accept="image/*" multiple />
        </div>

        <button type="submit" className="btn-primary" disabled={status === 'uploading'}>
          {status === 'uploading' ? 'Uploading…' : 'Publish Post'}
        </button>

        {status === 'success' && (
          <p className="form-success">
            Post published. <a href={`/blog/${slug}`}>View post →</a>
          </p>
        )}
        {status === 'error' && <p className="form-error">{errorMsg}</p>}
      </form>
    </div>
  )
}

export default function AdminClient({ authenticated: initialAuth }: { authenticated: boolean }) {
  const [authed, setAuthed] = useState(initialAuth)

  if (!authed) {
    return <LoginForm onLogin={() => setAuthed(true)} />
  }

  return <UploadForm />
}
