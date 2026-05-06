import { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AnimateIn from '@/components/AnimateIn'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Bluemetric — independent wealth engineers for ultra-high-net-worth families.',
}

export default function ContactPage() {
  return (
    <>
      <Nav />

      <section className="contact-section">
        <div className="contact-split">
          <div className="contact-info">
            <AnimateIn type="fade-up">
              <div className="section-label">Contact</div>
              <h1 className="contact-heading">Let's talk about your wealth.</h1>
              <p className="contact-lead">
                We work with a select number of families each year. If you believe Bluemetric is the right partner, we welcome a confidential first conversation — no obligation, no sales pitch.
              </p>
            </AnimateIn>
            <AnimateIn type="fade-up" delay={100}>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <h4>Office</h4>
                  <p>Claude Debussylaan 46<br />1082 MD Amsterdam<br />The Netherlands</p>
                </div>
                <div className="contact-detail-item">
                  <h4>Email</h4>
                  <p><a href="mailto:info@bluemetric.nl">info@bluemetric.nl</a></p>
                </div>
                <div className="contact-detail-item">
                  <h4>Regulatory</h4>
                  <p>Registered with the Authority for the Financial Markets (AFM). Registration number 12345678.</p>
                </div>
              </div>
            </AnimateIn>
          </div>

          <div className="contact-form-wrap">
            <AnimateIn type="fade-up" delay={80}>
              <ContactForm />
            </AnimateIn>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
