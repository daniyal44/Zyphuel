import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'

const sections = [
  { id: 'terms-intro', label: '1. Acceptance of Terms' },
  { id: 'use-service', label: '2. Use of Service' },
  { id: 'orders', label: '3. Orders & Delivery' },
  { id: 'payments', label: '4. Pricing & Payments' },
  { id: 'cancellations', label: '5. Cancellations' },
  { id: 'liability', label: '6. Limitation of Liability' },
  { id: 'intellectual', label: '7. Intellectual Property' },
  { id: 'contact-terms', label: '8. Contact & Disputes' },
]

export default function TermsOfUsePage() {
  const pageRef = useScrollReveal()
  const [activeSection, setActiveSection] = useState('terms-intro')

  useSEO({
    title: 'Terms of Use | Zyphuel Fuel Delivery',
    description: 'The terms that govern your use of the Zyphuel website and Android app for fuel delivery in Lahore, including orders, payment, delivery, and dispute resolution.',
    keywords: [
      'Zyphuel terms of use', 'fuel delivery terms and conditions', 'Zyphuel service agreement',
      'fuel order terms Pakistan', 'Zyphuel app terms'
    ],
    url: 'https://zyphuel.netlify.app/terms/',
    canonicalPath: '/terms/',
    type: 'website',
    schema: {
      "@type": "WebPage",
      "@id": "https://zyphuel.netlify.app/terms/#webpage",
      "name": "Terms of Use - Zyphuel",
      "description": "Terms of use and service agreement for Zyphuel fuel delivery and digital logistics platform.",
      "url": "https://zyphuel.netlify.app/terms/"
    }
  })

  useEffect(() => {
    const els = sections.map(s => document.getElementById(s.id)).filter(Boolean)
    const changeActiveLink = () => {
      let index = els.length
      while (--index && window.scrollY + 120 < els[index]?.offsetTop) {}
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
              <h1 className="legal-title fade-in-up">Terms of Use</h1>
              <p className="legal-meta fade-in-up" style={{ transitionDelay: '0.1s' }}>Last Updated: September 2, 2026 &bull; Version 2.3</p>
            </div>
            {/* Legal Agreement Compliance Seal */}
            <div className="fade-in-up" style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(2, 132, 199, 0.08)', border: '1px solid rgba(2, 132, 199, 0.25)', borderRadius: '12px', padding: '12px 18px' }}>
              <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
                <rect x="6" y="4" width="20" height="24" rx="3" fill="rgba(2, 132, 199, 0.12)" stroke="#0369a1" strokeWidth="1.8" />
                <line x1="10" y1="10" x2="22" y2="10" stroke="#0369a1" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="10" y1="15" x2="22" y2="15" stroke="#0369a1" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="10" y1="20" x2="16" y2="20" stroke="#0369a1" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="21" cy="21" r="3.5" fill="#10b981" />
              </svg>
              <div style={{ fontSize: '0.8rem', lineHeight: '1.3' }}>
                <strong style={{ color: 'var(--text-primary)', display: 'block' }}>OGRA &amp; HAZMAT Compliant</strong>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.74rem' }}>Official Fuel Delivery Terms</span>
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

              <section id="terms-intro" className="legal-section">
                <h2><i className="fa-solid fa-file-contract"></i> 1. Acceptance of Terms</h2>
                <p>By accessing or using the Zyphuel website, mobile platform, or any associated delivery services, you acknowledge that you have read, understood, and agree to be legally bound by these Terms of Use. These Terms constitute a binding legal agreement between you ("the User") and Zyphuel Pakistan ("the Company").</p>
                <p>If you do not agree to these Terms, you must discontinue use of our services immediately. Your continued use of our platforms constitutes your acceptance of these Terms and any future updates.</p>
              </section>

              <section id="use-service" className="legal-section">
                <h2><i className="fa-solid fa-clipboard-list"></i> 2. Use of Service</h2>
                <p>Zyphuel grants you a limited, non-exclusive, non-transferable right to use our platform for personal and commercial fuel delivery purposes within Lahore's designated delivery zones. You agree to:</p>
                <ul>
                  <li><strong>Provide Accurate Information:</strong> All delivery addresses, contact details, and fuel quantity requirements must be accurate and complete to ensure safe and efficient service.</li>
                  <li><strong>Authorized Use Only:</strong> You may not resell, duplicate, or commercially exploit the Zyphuel platform without our written consent.</li>
                  <li><strong>Lawful Purpose:</strong> You may not use the service for any illegal, fraudulent, or harmful purpose, including the procurement of fuel for non-registered vehicles or unauthorized purposes.</li>
                  <li><strong>Age Requirement:</strong> You must be at least 18 years old and a registered entity or individual with a verifiable delivery address to place orders.</li>
                </ul>
              </section>

              <section id="orders" className="legal-section">
                <h2><i className="fa-solid fa-truck-fast"></i> 3. Orders & Delivery</h2>
                <p>All fuel orders are subject to availability and delivery feasibility within your requested area. Zyphuel reserves the right to decline any order if your location falls outside the current active delivery radius or if demand exceeds current tanker capacity.</p>
                <ul>
                  <li><strong>Dispatch Timing:</strong> Standard doorstep fuel deliveries are dispatched within 45 minutes across covered Lahore metropolitan sectors. Dispatch and arrival schedules are subject to urban traffic conditions, weather, safety inspections, and queue priorities.</li>
                  <li><strong>Order Limits:</strong> Fuel orders are strictly structured between a <strong>minimum of 5 Litres</strong> and a <strong>maximum of 15 Litres</strong> per doorstep mobile delivery dispatch to ensure transit safety and rapid routing across Lahore.</li>
                  <li><strong>Order Intake Window:</strong> Online doorstep orders are accepted daily from <strong>8:00 AM to 10:00 PM (PKT)</strong>. Between 10:00 PM and 8:00 AM, order intake is closed for the night, during which the Complete Order button is disabled and hidden. Desk support operates: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM.</li>
                  <li><strong>Delivery Zones:</strong> Active delivery zones are limited to designated Lahore postal codes. Expansion alerts are communicated via our website and badge notifications.</li>
                  <li><strong>Single Delivery Window:</strong> Every doorstep order is dispatched within 45 minutes. There is no priority tier, express option or fast-delivery surcharge of any kind.</li>
                </ul>
                <div className="legal-highlight-box">
                  <p>All delivery quantities are verified at the point of delivery using tamper-evident, calibrated metering equipment. Receipt documentation is issued post-delivery.</p>
                </div>
              </section>

              <section id="payments" className="legal-section">
                <h2><i className="fa-solid fa-credit-card"></i> 4. Pricing & Payments</h2>
                <p>Fuel prices displayed on our platform are updated in real-time based on market rates as set by OGRA (Oil and Gas Regulatory Authority of Pakistan). Final delivery charges are determined by the live fuel rate at the time of dispatch, plus applicable surcharges.</p>
                <ul>
                  <li><strong>Cash on Delivery:</strong> Physical cash collected by the tanker operator at the delivery location for orders up to 10 Litres.</li>
                  <li><strong>Instant Online Payments:</strong> On-the-spot mobile wallet transfers via JazzCash, Easypaisa, NayaPay, and Raast QR cards carried by delivery pilots across all volumes.</li>
                  <li><strong>Bank Transfer:</strong> Pre-approved enterprise accounts may arrange advance bank transfers for scheduled deliveries.</li>
                  <li><strong>Delivery Fee:</strong> Doorstep fuel delivery is fixed at <strong>Rs. 300.00</strong> for orders up to 10 Litres. For orders between 11L and 15L (the maximum doorstep volume cap), a structured dynamic dispatch fee applies between <strong>Rs. 320.00 and Rs. 400.00</strong> scaled by volume (+Rs. 20/L step). Priority express dispatch carries an additional surcharge of <strong>+Rs. 100.00</strong>.</li>
                  <li><strong>No Hidden Charges:</strong> All applicable fees are displayed in the Order Summary before confirmation. No additional charges will be applied post-delivery.</li>
                </ul>
              </section>

              <section id="cancellations" className="legal-section">
                <h2><i className="fa-solid fa-ban"></i> 5. Cancellations & Refunds</h2>
                <p>Orders may be cancelled at no charge up to 15 minutes after placement, provided the tanker has not already been dispatched. Once the tanker is dispatched from the fuel hub, cancellation may incur a partial delivery fee.</p>
                <ul>
                  <li><strong>Refund Policy:</strong> In the rare event of a verified delivery failure or fuel quality complaint, Zyphuel will initiate a full re-delivery at no additional cost, subject to investigation.</li>
                  <li><strong>No-Show Cancellations:</strong> If the designated recipient is unavailable at the delivery address at the time of arrival, a cancellation fee of Rs. 200 applies to cover tanker routing costs.</li>
                  <li><strong>Force Majeure:</strong> In cases of floods, curfews, or other force majeure events, orders will be rescheduled at no charge.</li>
                </ul>
              </section>

              <section id="liability" className="legal-section">
                <h2><i className="fa-solid fa-shield-halved"></i> 6. Limitation of Liability</h2>
                <p>To the maximum extent permitted by applicable law in Pakistan, Zyphuel shall not be held liable for:</p>
                <ul>
                  <li>Any indirect, consequential, incidental, or special damages arising from use of our service.</li>
                  <li>Losses arising due to providing inaccurate delivery address details or fuel specifications by the customer.</li>
                  <li>Damages resulting from third-party logistics failures or national fuel supply disruptions beyond our control.</li>
                  <li>Mechanical failures, safety incidents, or accidents arising solely from customer-side equipment failure or storage tank defects.</li>
                </ul>
                <p>Our maximum liability in any event shall be limited to the total value of the fuel order placed in that transaction.</p>
              </section>

              <section id="intellectual" className="legal-section">
                <h2><i className="fa-solid fa-pen-nib"></i> 7. Intellectual Property</h2>
                <p>All content on the Zyphuel website — including but not limited to the brand name, logo, SVG illustrations, design system, copy text, animations, and service descriptions — is the exclusive intellectual property of Zyphuel Pakistan. Unauthorized reproduction, redistribution, or commercial use is strictly prohibited without written consent.</p>
                <p>Our platform design is protected under Pakistani copyright law and applicable international treaties. Infringement may result in legal action.</p>
              </section>

              <section id="contact-terms" className="legal-section">
                <h2><i className="fa-solid fa-handshake"></i> 8. Contact & Dispute Resolution</h2>
                <p>Any disputes arising from the use of our services shall first be attempted to be resolved amicably through our customer support channels. If resolution cannot be achieved within 14 working days, disputes shall be referred to the competent courts of Lahore, Pakistan.</p>
                <p>
                  <strong>Support Desk:</strong> Available via our <Link to="/contact/" style={{ color: 'var(--brand-primary, #0369a1)', fontWeight: 600 }}>Official Contact &amp; Support Page</Link><br />
                  <strong>Email:</strong> m.daniyalkhan490@gmail.com <em>(For order modifications or legal inquiries)</em><br />
                  <strong>Location:</strong> Lahore, Pakistan <em>(Walk-in corporate meetings by appointment only)</em><br />
                  <strong>Working Hours:</strong> Desk Support: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM | Doorstep Ordering: 8:00 AM – 10:00 PM Daily | WhatsApp Helpline: 24/7
                </p>
                <p>
                  To file a dispute, request dedicated corporate account terms, or inquire about logistics agreements, submit an inquiry via our <Link to="/contact/" style={{ color: 'var(--brand-primary, #0369a1)', fontWeight: 600 }}>Contact &amp; Support Page</Link> or review our <Link to="/services/" style={{ color: 'var(--brand-primary, #0369a1)', fontWeight: 600 }}>Fuel Services &amp; Delivery Terms</Link>.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
