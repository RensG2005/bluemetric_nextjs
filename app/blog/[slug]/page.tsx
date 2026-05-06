import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getPost, getAllPosts } from '@/lib/posts'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const allPosts = getAllPosts()
  const idx = allPosts.findIndex(p => p.slug === slug)
  const prev = idx < allPosts.length - 1 ? allPosts[idx + 1] : null
  const next = idx > 0 ? allPosts[idx - 1] : null

  return (
    <>
      <Nav />

      <article className="post-article">
        <div className="post-hero">
          <div className="container">
            <div className="post-meta-top">
              <span className="research-tag">{post.category}</span>
              <span className="post-date">{post.date}</span>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-byline">By {post.author}</div>
          </div>
        </div>

        {post.coverImage && (
          <div className="post-cover">
            <div className="container">
              <img src={post.coverImage} alt={post.title} />
            </div>
          </div>
        )}

        <div className="container">
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
        </div>
      </article>

      {(prev || next) && (
        <nav className="post-nav">
          <div className="container">
            <div className="post-nav-inner">
              {prev ? (
                <Link href={`/blog/${prev.slug}`} className="post-nav-link post-nav-prev">
                  <span className="post-nav-dir">← Previous</span>
                  <span className="post-nav-title">{prev.title}</span>
                </Link>
              ) : <span />}
              {next ? (
                <Link href={`/blog/${next.slug}`} className="post-nav-link post-nav-next">
                  <span className="post-nav-dir">Next →</span>
                  <span className="post-nav-title">{next.title}</span>
                </Link>
              ) : <span />}
            </div>
          </div>
        </nav>
      )}

      <div className="post-back">
        <div className="container">
          <Link href="/blog" className="back-link">← All Research</Link>
        </div>
      </div>

      <Footer />
    </>
  )
}
