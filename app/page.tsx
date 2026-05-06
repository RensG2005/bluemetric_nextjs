import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AnimateIn from '@/components/AnimateIn'
import Brandmark from '@/components/Brandmark'
import { getAllPosts } from '@/lib/posts'

export default function HomePage() {
  const posts = getAllPosts().slice(0, 4)

  return (
    <>
      <Nav />

      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <AnimateIn type="fade-up">
            <p className="hero-eyebrow">Independent Wealth Engineering</p>
            <h1 className="hero-heading">We engineer wealth.<br />Independently.</h1>
            <p className="hero-sub">
              Structuring, protecting, and growing the financial legacy of ultra-high-net-worth families and Family Offices since 2015.
            </p>
            <div className="hero-actions">
              <Link href="/services" className="btn-primary">Our Services</Link>
              <Link href="/contact" className="btn-ghost">Get in Touch</Link>
            </div>
          </AnimateIn>
        </div>
        <div className="hero-scroll-hint">
          <span />
        </div>
      </section>

      <div className="brandmark-divider">
        <Brandmark size={72} opacity={0.12} />
      </div>

      <section className="about section">
        <div className="container">
          <AnimateIn type="fade-up">
            <div className="section-label">About Bluemetric</div>
            <h2 className="section-heading">Wealth engineering for families who think in generations.</h2>
          </AnimateIn>
          <AnimateIn type="fade-up" delay={100}>
            <p className="about-lead">
              Bluemetric is an independent wealth engineering firm. We do not sell products, manage assets, or earn commissions. Our only mandate is your family's financial architecture — designed to endure.
            </p>
          </AnimateIn>
          <div className="pillars">
            {[
              {
                n: '01',
                title: 'Independence',
                body: 'No products, no commissions, no conflicts of interest. We are compensated solely by our clients, which means our advice is always in your interest.',
              },
              {
                n: '02',
                title: 'Engineering Mindset',
                body: 'We treat wealth as a system: a set of interconnected structures, flows, and risk exposures that must be optimised together — not asset by asset.',
              },
              {
                n: '03',
                title: 'Long-Term Horizon',
                body: 'The families we work with think in decades and generations. Our frameworks are built for permanence, not the next quarter.',
              },
            ].map((p, i) => (
              <AnimateIn key={p.n} type="fade-up" delay={i * 80}>
                <div className="pillar">
                  <span className="pillar-num">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy">
        <div className="container">
          <AnimateIn type="fade-in">
            <blockquote className="philosophy-quote">
              "Real wealth is not measured in assets under management. It is measured in the clarity, control, and confidence a family has over its financial future."
            </blockquote>
            <p className="philosophy-attr">— Bluemetric Investment Committee</p>
          </AnimateIn>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="latest-insights section">
          <div className="container">
            <AnimateIn type="fade-up">
              <div className="section-header-row">
                <div>
                  <div className="section-label">Latest Research</div>
                  <h2 className="section-heading">Market Intelligence &amp; Insights</h2>
                </div>
                <Link href="/blog" className="see-all-link">View all research →</Link>
              </div>
            </AnimateIn>
            <div className="research-grid">
              {posts.map((post, i) => (
                <AnimateIn key={post.slug} type="fade-up" delay={i * 60}>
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
          </div>
        </section>
      )}

      <section className="cta-section">
        <div className="container">
          <AnimateIn type="fade-up">
            <div className="cta-inner">
              <h2>Ready to engineer your wealth?</h2>
              <p>We work with a select number of families each year. If you believe Bluemetric is the right partner, we would welcome a confidential first conversation.</p>
              <Link href="/contact" className="btn-primary">Schedule a Conversation</Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <Footer />
    </>
  )
}
