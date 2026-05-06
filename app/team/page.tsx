import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = {
  title: 'Team',
  description: 'The Bluemetric team — independent wealth engineers serving ultra-high-net-worth families.',
}

const leadership = [
  {
    name: 'Marcus van der Berg',
    title: 'Founding Partner',
    bio: 'Marcus founded Bluemetric in 2015 after two decades at Goldman Sachs Private Wealth Management and ABN AMRO MeesPierson. He has advised some of the largest family offices in the Netherlands and Belgium on wealth architecture and succession. He holds an MSc in Finance from Erasmus University and is a Registered Investment Adviser with the AFM.',
  },
  {
    name: 'Sophie Hartmann',
    title: 'Partner, Investment Oversight',
    bio: 'Sophie leads Bluemetric\'s investment oversight practice, bringing 18 years of institutional investment experience from PGGM and ING Investment Management. Her expertise spans manager selection, alternative investments, and risk-adjusted portfolio construction. She holds a CFA charter and an MSc in Econometrics from the University of Amsterdam.',
  },
  {
    name: 'Thomas Renard',
    title: 'Partner, Family Office Advisory',
    bio: 'Thomas advises families and family offices across Europe on governance, operating model design, and succession frameworks. Prior to Bluemetric, he spent 12 years at Lombard Odier and UBS in Geneva. He holds degrees from Sciences Po Paris and INSEAD and is fluent in French, English, and Dutch.',
  },
]

const team = [
  { name: 'Laura de Vries', title: 'Senior Analyst, Wealth Architecture' },
  { name: 'Pieter Smits', title: 'Analyst, Risk & Scenario Analysis' },
  { name: 'Anna Kowalski', title: 'Senior Associate, Investment Oversight' },
  { name: 'David Müller', title: 'Associate, Family Office Advisory' },
  { name: 'Isabelle Martin', title: 'Client Relations Director' },
  { name: 'Robert Jansen', title: 'Senior Analyst, Liquidity Engineering' },
]

export default function TeamPage() {
  return (
    <>
      <Nav />

      <section className="page-hero">
        <div className="container">
          <AnimateIn type="fade-up">
            <div className="section-label">Our Team</div>
            <h1 className="page-hero-heading">The People Behind Bluemetric</h1>
            <p className="page-hero-sub">
              A small, senior team of independent wealth engineers with decades of experience at the world's leading private banks and institutional investors.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="team-section section">
        <div className="container">
          <AnimateIn type="fade-up">
            <div className="section-label">Leadership</div>
          </AnimateIn>
          <div className="team-grid leadership-grid">
            {leadership.map((person, i) => (
              <AnimateIn key={person.name} type="fade-up" delay={i * 80}>
                <div className="team-card">
                  <div className="team-avatar">
                    {person.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <h3>{person.name}</h3>
                  <p className="team-title">{person.title}</p>
                  <p className="team-bio">{person.bio}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn type="fade-up">
            <div className="section-label" style={{ marginTop: '5rem' }}>Team</div>
          </AnimateIn>
          <div className="team-grid extended-grid">
            {team.map((person, i) => (
              <AnimateIn key={person.name} type="fade-up" delay={i * 60}>
                <div className="team-card team-card-compact">
                  <div className="team-avatar team-avatar-sm">
                    {person.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <h4>{person.name}</h4>
                  <p className="team-title">{person.title}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <AnimateIn type="fade-up">
            <div className="cta-inner">
              <h2>Join Bluemetric</h2>
              <p>We occasionally hire exceptional individuals who combine deep financial expertise with genuine intellectual independence. If this sounds like you, we would like to hear from you.</p>
              <Link href="/contact" className="btn-primary">Get in Touch</Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <Footer />
    </>
  )
}
