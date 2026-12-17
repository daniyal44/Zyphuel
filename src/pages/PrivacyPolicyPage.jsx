import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'

const sections = [
  { id: 'intro', label: '1. Introduction' },
  { id: 'info-collect', label: '2. Info We Collect' },
  { id: 'info-use', label: '3. How We Use Info' },
  { id: 'data-security', label: '4. Data Security' },
  { id: 'sharing', label: '5. Sharing & Disclosure' },
  { id: 'linkedin-leads', label: '6. LinkedIn Lead Generation & Business Enquiries' },
  { id: 'user-rights', label: '7. Your Rights' },
  { id: 'cookies', label: '8. Cookies Policy' },
  { id: 'contact-privacy', label: '9. Contact Us' },
]

export default function PrivacyPolicyPage() {
  const pageRef = useScrollReveal()
  const [activeSection, setActiveSection] = useState('intro')
  const sectionsRef = useRef([])

  useSEO({
    title: 'Privacy Policy | Zyphuel Fuel Delivery',
    description: 'How Zyphuel collects, uses, and protects your personal data when you order fuel delivery in Lahore through our website and Android app.',
    keywords: [
      'Zyphuel privacy policy', 'fuel delivery data protection', 'Zyphuel app privacy',
      'customer data policy Pakistan', 'Zyphuel terms and privacy'
    ],
    url: 'https://zyphuel.netlify.app/privacy/',
    canonicalPath: '/privacy/',
    type: 'website',
    schema: {
      "@type": "WebPage",
      "@id": "https://zyphuel.netlify.app/privacy/#webpage",
      "name": "Privacy Policy - Zyphuel",
      "description": "Zyphuel data privacy policy and data security standards for users in Pakistan and globally.",
      "url": "https://zyphuel.netlify.app/privacy/"
    }
  })

  useEffect(() => {
    const els = sections.map(s => document.getElementById(s.id)).filter(Boolean)
    sectionsRef.current = els

    const changeActiveLink = () => {
      let index = els.length
      while (--index && window.scrollY + 120 < els[index].offsetTop) {}
      setActiveSection(sections[index]?.id || sections[0].id)
    }
    changeActiveLink()
    window.addEventListener('scroll', changeActiveLink)
    return () => window.removeEventListener('scroll', changeActiveLink)
  }, [])

  return (
    <div ref={pageRef}>
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        {/* Legal Hero */}
        <section className="legal-hero">
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h1 className="legal-title fade-in-up">Privacy Policy</h1>
              <p className="legal-meta fade-in-up" style={{ transitionDelay: '0.1s' }}>Last Updated: September 2, 2026 &bull; Version 2.3</p>
            </div>
            {/* Minimal Document Security Seal */}
            <div className="fade-in-up" style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(2, 132, 199, 0.08)', border: '1px solid rgba(2, 132, 199, 0.25)', borderRadius: '12px', padding: '12px 18px' }}>
              <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
                <path d="M16 3 L27 7 V15 C27 22 22 27 16 29 C10 27 5 22 5 15 V7 L16 3 Z" fill="rgba(2, 132, 199, 0.15)" stroke="#0369a1" strokeWidth="1.8" />
                <path d="M11 15 L14.5 18.5 L21 12" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div style={{ fontSize: '0.8rem', lineHeight: '1.3' }}>
                <strong style={{ color: 'var(--text-primary)', display: 'block' }}>256-Bit SSL Encrypted</strong>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.74rem' }}>User Data &amp; Location Shielded</span>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Layout */}
        <div className="container">
          <div className="legal-layout">
            {/* Sidebar */}
            <aside className="legal-sidebar fade-in-up" style={{ transitionDelay: '0.15s' }}>
              <h2 className="legal-sidebar-title">Sections</h2>
              <nav className="legal-nav">
                {sections.map(s => (
                  <a key={s.id} href={`#${s.id}`} className={`legal-nav-link${activeSection === s.id ? ' active' : ''}`}>
                    {s.label}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Content */}
            <div className="legal-content fade-in-up" style={{ transitionDelay: '0.2s' }}>

              <section id="intro" className="legal-section">
                <h2><i className="fa-solid fa-file-shield"></i> 1. Introduction</h2>
                <p>Welcome to <strong>Zyphuel</strong> ("we", "us", "our"). We are committed to protecting your personal data and respecting your privacy. This Privacy Policy outlines how we gather, utilize, store, and share your personal information when you access or use our website, mobile interface, or place digital fuel delivery requests within Lahore, Pakistan.</p>
                <p>By visiting our site or ordering fuel through our platforms, you consent to the practices described in this Privacy Policy. If you do not agree to these terms, please refrain from using our services.</p>
              </section>

              <section id="info-collect" className="legal-section">
                <h2><i className="fa-solid fa-database"></i> 2. Information We Collect</h2>
                <p>To operate effectively and deliver premium fuel directly to your coordinates, we collect several categories of information:</p>
                <ul>
                  <li><strong>Personal Identification Details:</strong> Full name, telephone/mobile number, and email address provided during the form submissions.</li>
                  <li><strong>Delivery Location Coordinates:</strong> Exact physical addresses, text landmarks, and GPS coordinate locations to route our calibrated logistics tankers to your site.</li>
                  <li><strong>Order & Transaction Records:</strong> Fuel product preferences (Petrol, Diesel, High-Octane), purchased litres, price calculations, dates, delivery notes, and payment mode indicators.</li>
                  <li><strong>Usage & Device Info:</strong> Internet Protocol (IP) addresses, device types, browser clients, interaction sessions, and operational logs collected automatically through cookies and site visits.</li>
                </ul>
              </section>

              <section id="info-use" className="legal-section">
                <h2><i className="fa-solid fa-sliders"></i> 3. How We Use Information</h2>
                <p>We process your information in accordance with the law to provide security, speed, and premium service:</p>
                <ul>
                  <li><strong>Order Processing & Fulfillment:</strong> Dispatching our tankers, calculating prices, verifying quantities, and communicating delivery statuses.</li>
                  <li><strong>Real-Time Tracking:</strong> Utilizing localized geographical positions to provide active dispatch route updates and safety alerts.</li>
                  <li><strong>Customer Support:</strong> Responding to inquiries from our Contact Desk and handling bulk enterprise quotes.</li>
                  <li><strong>Service Improvement:</strong> Resolving errors, analyzing usage statistics, and optimizing the design layouts of our portals.</li>
                </ul>
                <div className="legal-highlight-box">
                  <p>Important Safety Note: We do not store financial payment cards or account credentials on our servers. All digital invoice calculations are processed locally, and payments are executed physically or via direct bank transfer upon delivery.</p>
                </div>
              </section>

              <section id="data-security" className="legal-section">
                <h2><i className="fa-solid fa-lock"></i> 4. Data Security</h2>
                <p>We employ rigorous technical, administrative, and physical security measures to shield your data from unauthorized access, modification, or exposure. Your personal details, contact lists, and transaction histories are secured behind encrypted connections (HTTPS/TLS) and access-controlled servers.</p>
                <p>While we strive to employ commercial-grade shields to secure your data, please recall that no digital method of storage or transfer over the Internet is 100% immune to breach.</p>
              </section>

              <section id="sharing" className="legal-section">
                <h2><i className="fa-solid fa-share-nodes"></i> 5. Sharing & Disclosure</h2>
                <p>We never sell, rent, or trade your personal information to third parties. We only share details in specific circumstances:</p>
                <ul>
                  <li><strong>Refueling Logistics Partners:</strong> Dispatchers and certified tanker crew receive your location coordinates and mobile numbers solely to execute the fueling process safely.</li>
                  <li><strong>Regulatory & Legal Authorities:</strong> We may disclose data if demanded by laws in Pakistan, court orders, or state agencies to enforce safety guidelines or prevent hazards.</li>
                  <li><strong>Emergency Services:</strong> Sharing location data with emergency response squads in the event of an onsite refueling incident.</li>
                </ul>
              </section>

              <section id="linkedin-leads" className="legal-section">
                <h2><i className="fa-solid fa-linkedin-in"></i> 6. LinkedIn Lead Generation & Business Enquiries</h2>
                <p>When individuals submit a LinkedIn Lead Gen Form or voluntarily provide information through our LinkedIn advertising campaigns, Zyphuel may receive information such as their name, business email address, phone number, company name, job title, and enquiry details, depending on the fields completed.</p>
                <p>We use this information exclusively to respond to business enquiries, prepare fuel delivery quotations, manage corporate and fleet accounts, coordinate customer follow-ups, and evaluate our advertising performance.</p>
                <p>Where authorized, submitted lead information may be transferred from LinkedIn to Zyphuel's restricted internal lead management system for these purposes. Access is limited to authorized personnel who need the information to manage and respond to enquiries.</p>
                <p>We do not sell, rent, or trade LinkedIn lead information. We retain lead information only for as long as necessary for the stated purposes or applicable legal requirements.</p>
                <p>Individuals may request access to, correction of, or deletion of their personal information, or withdraw applicable marketing consent, by contacting m.daniyalkhan490@gmail.com.</p>
                <p>Zyphuel will handle all such information in accordance with applicable privacy requirements, LinkedIn's terms, and the permissions granted by the individual.</p>
              </section>

              <section id="user-rights" className="legal-section">
                <h2><i className="fa-solid fa-user-gear"></i> 7. Your Rights</h2>
                <p>As a valued Zyphuel customer, you hold specific rights regarding your personal records:</p>
                <ul>
                  <li><strong>Access & Correction:</strong> You have the right to request a copy of the data we hold about you or request corrections to contact fields.</li>
                  <li><strong>Deletion ("Right to be Forgotten"):</strong> You may request the deletion of your order records and mobile details from our systems at any time, subject to legal storage mandates.</li>
                  <li><strong>Opt-Out of Alerts:</strong> You can withdraw consent from promotional messages or expansion alerts by contacting our support line.</li>
                </ul>
              </section>

              <section id="cookies" className="legal-section">
                <h2><i className="fa-solid fa-cookie-bite"></i> 8. Cookies Policy</h2>
                <p>Zyphuel uses browser cookies to store persistent session variables (such as caching your contact fields from your last visit to pre-fill the order forms). Cookies help us identify browser sessions to keep the visual grid responsive. You can configure your browser to decline cookies; however, doing so might require you to re-type form fields on subsequent visits.</p>
              </section>

              <section id="contact-privacy" className="legal-section">
                <h2><i className="fa-solid fa-paper-plane"></i> 9. Contact Us</h2>
                <p>If you have questions, remarks, or security queries regarding this Privacy Policy or wish to update/delete your data, please contact our support team using the information below:</p>
                <p>
                  <strong>Support Desk:</strong> Available via our <Link to="/contact/" style={{ color: 'var(--brand-primary, #0369a1)', fontWeight: 600 }}>Official Contact &amp; Support Page</Link><br />
                  <strong>Email:</strong> m.daniyalkhan490@gmail.com <em>(For order modifications or data requests)</em><br />
                  <strong>Location:</strong> Lahore, Pakistan <em>(Walk-in corporate meetings by appointment only)</em><br />
                  <strong>Working Hours:</strong> Desk Support: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM | Doorstep Ordering: 8:00 AM – 10:00 PM Daily | WhatsApp Helpline: 24/7
                </p>
                <p>
                  Reach out directly via our <Link to="/contact/" style={{ color: 'var(--brand-primary, #0369a1)', fontWeight: 600 }}>Zyphuel Contact &amp; Support Desk</Link> or order doorstep fuel online at our <Link to="/order/" style={{ color: 'var(--brand-primary, #0369a1)', fontWeight: 600 }}>Refueling Portal</Link>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
