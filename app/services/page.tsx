import { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AnimateIn from '@/components/AnimateIn'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Independent wealth engineering services for ultra-high-net-worth families and Family Offices.',
}

const services = [
  {
    id: '01',
    title: 'Wealth Architecture',
    tagline: 'Designing the financial blueprint for enduring family wealth.',
    body: `Every significant fortune needs a deliberate architecture. We map your entire financial ecosystem — entities, assets, liabilities, cash flows, and risk exposures — and design a coherent structure that reflects your goals, values, and governance preferences.\n\nThis is not asset allocation. It is the blueprint that all other decisions should follow.`,
    points: ['Consolidated balance sheet construction', 'Entity structure review and optimisation', 'Inter-generational ownership design', 'Governance framework and family charter support'],
  },
  {
    id: '02',
    title: 'Investment Oversight',
    tagline: 'Independent oversight of your investment managers and portfolios.',
    body: `We do not manage money. Instead, we provide the independent oversight layer that most ultra-high-net-worth families lack: a rigorous, conflict-free review of what your managers are actually doing and whether it aligns with your mandate.\n\nWe hold managers accountable and ensure your portfolio is constructed as a whole, not a patchwork of relationships.`,
    points: ['Manager selection and due diligence', 'Portfolio consolidation and reporting', 'Risk-adjusted performance attribution', 'Investment policy statement design'],
  },
  {
    id: '03',
    title: 'Liquidity & Cash Flow Engineering',
    tagline: 'Ensuring your wealth works as efficiently as it grows.',
    body: `Complex wealth generates complex cash flows — dividends, distributions, capital calls, taxes, philanthropy. We engineer your liquidity stack so that the right capital is in the right place at the right time, without unnecessary drag or risk.\n\nThis includes working capital planning for operating businesses, distribution policy for holding structures, and reserve strategy.`,
    points: ['Cash flow forecasting and modelling', 'Distribution policy design', 'Capital call management', 'Treasury and FX strategy'],
  },
  {
    id: '04',
    title: 'Risk & Scenario Analysis',
    tagline: 'Stress-testing your wealth against the scenarios that matter.',
    body: `Most risk conversations focus on market volatility. We go further — modelling the full range of risks that threaten family wealth: concentration, legal, regulatory, geopolitical, succession, and reputational.\n\nOur scenario work gives families a clear, quantified picture of their vulnerabilities and the options available to address them.`,
    points: ['Concentration risk quantification', 'Tail risk and stress scenario modelling', 'Legal and regulatory exposure review', 'Succession and continuity planning'],
  },
  {
    id: '05',
    title: 'Family Office Advisory',
    tagline: 'Building and optimising the family office that runs your wealth.',
    body: `Whether you are establishing a family office, restructuring an existing one, or navigating the decision to outsource, we provide the expertise to design and implement the right model for your family's scale, complexity, and ambitions.\n\nWe have deep experience with single-family offices across Europe and the Americas.`,
    points: ['Family office setup and structuring', 'Operating model design', 'Staff hiring and governance frameworks', 'Technology and reporting infrastructure'],
  },
  {
    id: '06',
    title: 'Transaction & Event Support',
    tagline: 'Independent guidance through the wealth events that define a family.',
    body: `Liquidity events — business sales, IPOs, inheritance, divorce settlements — are the moments that define a family's wealth trajectory. We provide independent counsel before, during, and after these events to ensure the financial architecture is preserved and optimised.\n\nWe work alongside your legal and tax advisers, not as a replacement for them.`,
    points: ['Pre-transaction wealth planning', 'Proceeds structuring and deployment', 'Post-event balance sheet design', 'Philanthropic strategy integration'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Nav />

      <section className="page-hero">
        <div className="container">
          <AnimateIn type="fade-up">
            <div className="section-label">Services</div>
            <h1 className="page-hero-heading">What We Do</h1>
            <p className="page-hero-sub">
              Six integrated disciplines that together form a complete wealth engineering mandate.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="services-section section">
        <div className="container">
          <div className="services-list">
            {services.map((svc, i) => (
              <AnimateIn key={svc.id} type="fade-up" delay={i * 50}>
                <div className="service-item">
                  <div className="service-num">{svc.id}</div>
                  <div className="service-content">
                    <h2>{svc.title}</h2>
                    <p className="service-tagline">{svc.tagline}</p>
                    {svc.body.split('\n\n').map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                    <ul className="service-points">
                      {svc.points.map(pt => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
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
              <h2>Ready to discuss your situation?</h2>
              <p>We work with a limited number of families. If you would like to explore whether Bluemetric is the right partner, we welcome a confidential conversation.</p>
              <Link href="/contact" className="btn-primary">Get in Touch</Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <Footer />
    </>
  )
}
