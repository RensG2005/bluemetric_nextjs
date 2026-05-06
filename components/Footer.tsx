import Link from 'next/link'
import { BrandmarkWhite } from './Brandmark'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <BrandmarkWhite size={36} />
              <span className="footer-brand-name">Bluemetric</span>
            </div>
            <p className="footer-desc">Independent wealth engineering for ultra-high-net-worth families and Family Offices. Enabling clients to be at the helm of their wealth since 2015.</p>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/blog">Research</Link></li>
              <li><Link href="/team">Team</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>Claude Debussylaan 46<br />1082 MD Amsterdam<br />The Netherlands</p>
            <p style={{ marginTop: 16 }}><a href="mailto:info@bluemetric.nl">info@bluemetric.nl</a></p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Bluemetric. All rights reserved. Registered with the AFM.</p>
          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
