'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AnimateIn from '@/components/AnimateIn'
import { PostMeta } from '@/lib/posts'

interface Props {
  posts: PostMeta[]
}

export default function BlogClient({ posts }: Props) {
  const [activeYear, setActiveYear] = useState<string>('All')
  const [activeAuthor, setActiveAuthor] = useState<string>('All')

  const years = useMemo(() => {
    const ys = Array.from(new Set(posts.map(p => p.year).filter(Boolean))).sort((a, b) => b.localeCompare(a))
    return ['All', ...ys]
  }, [posts])

  const authors = useMemo(() => {
    const as = Array.from(new Set(posts.map(p => p.author).filter(Boolean))).sort()
    return ['All', ...as]
  }, [posts])

  const filtered = useMemo(() => posts.filter(p => {
    if (activeYear !== 'All' && p.year !== activeYear) return false
    if (activeAuthor !== 'All' && p.author !== activeAuthor) return false
    return true
  }), [posts, activeYear, activeAuthor])

  return (
    <>
      <Nav />

      <section className="page-hero">
        <div className="container">
          <AnimateIn type="fade-up">
            <div className="section-label">Research</div>
            <h1 className="page-hero-heading">Market Intelligence &amp; Insights</h1>
            <p className="page-hero-sub">
              Independent analysis and commentary from the Bluemetric investment committee.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="blog-section section">
        <div className="container">
          <div className="blog-filters">
            <div className="filter-group">
              <span className="filter-label">Year</span>
              <div className="filter-pills">
                {years.map(y => (
                  <button
                    key={y}
                    className={`filter-pill${activeYear === y ? ' active' : ''}`}
                    onClick={() => setActiveYear(y)}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
            {authors.length > 2 && (
              <div className="filter-group">
                <span className="filter-label">Author</span>
                <div className="filter-pills">
                  {authors.map(a => (
                    <button
                      key={a}
                      className={`filter-pill${activeAuthor === a ? ' active' : ''}`}
                      onClick={() => setActiveAuthor(a)}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {filtered.length === 0 ? (
            <p className="no-results">No posts match the selected filters.</p>
          ) : (
            <div className="research-grid">
              {filtered.map((post, i) => (
                <AnimateIn key={post.slug} type="fade-up" delay={i * 40}>
                  <Link href={`/blog/${post.slug}`} className="research-card">
                    {post.coverImage && (
                      <div className="research-card-img">
                        <img src={post.coverImage} alt={post.title} loading="lazy" />
                      </div>
                    )}
                    <div className="research-card-body">
                      <span className="research-tag">{post.category}</span>
                      <h3>{post.title}</h3>
                      {post.excerpt && <p>{post.excerpt}</p>}
                      <div className="research-meta">
                        <span>{post.author}</span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </Link>
                </AnimateIn>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}
