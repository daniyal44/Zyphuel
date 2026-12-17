import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ScrollStory from '../components/ScrollStory'
import { useToast } from '../context/ToastContext'
import { useSEO } from '../hooks/useSEO'

export default function ContactPage() {
  const pageRef = useScrollReveal()
  const { showToast } = useToast()

  useSEO({
    title: 'Contact Zyphuel | Fuel Delivery Support in Lahore',
    description: 'Reach Zyphuel for fuel orders, generator diesel and fleet accounts in Lahore. Call or WhatsApp +92 3230-112464, support in English and Urdu.',
    keywords: [
      'contact Zyphuel', 'fuel delivery helpline Lahore', 'diesel supplier contact Lahore',
      'fleet fuel account Pakistan', 'generator diesel enquiry', 'Zyphuel support', 'emergency fuel delivery Lahore', '24/7 fuel delivery Pakistan', 'fuel delivery WhatsApp number',
      'Zyphuel WhatsApp number', 'petrol delivery contact number Lahore', 'fuel delivery customer care'
    ],
    url: 'https://zyphuel.netlify.app/contact/',
    canonicalPath: '/contact/',
    type: 'website',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ContactPage",
          "@id": "https://zyphuel.netlify.app/contact/#contactpage",
          "url": "https://zyphuel.netlify.app/contact/",
          "name": "Contact Zyphuel Helpline & Support",
          "mainEntity": {
            "@type": "LocalBusiness",
            "name": "Zyphuel",
            "telephone": "+923230112464",
            "email": "m.daniyalkhan490@gmail.com",
            "hasMap": "https://share.google/Nb4XGKYq5aU0nzLr3",
            "areaServed": {
              "@type": "City",
              "name": "Lahore"
            },
            "sameAs": [
              "https://www.linkedin.com/company/zyphuel/",
              "https://share.google/Nb4XGKYq5aU0nzLr3",
              "https://www.facebook.com/muhammad.daniyal.522942/"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+923230112464",
              "contactType": "Customer Support & Enterprise Inquiries",
              "areaServed": "PK",
              "availableLanguage": ["English", "Urdu"]
            }
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://zyphuel.netlify.app/contact/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How do I contact Zyphuel for emergency fuel dispatch in Lahore?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "For fuel dispatch inquiries, message or call our support team at +92 3230-112464 with your live WhatsApp location pin. You can also order directly via our online order portal or Android app during operating Working Hours."
              }
            },
            {
              "@type": "Question",
              "name": "What are Zyphuel's customer support and delivery operating hours?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Online doorstep fuel orders are accepted from 8:00 AM to 10:00 PM (PKT) daily (night cutoff 10:00 PM – 8:00 AM). Customer support desk & office verification operates: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break from 1:00 PM to 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM. Our WhatsApp emergency helpline (+92 3230-112464) operates 24/7."
              }
            },
            {
              "@type": "Question",
              "name": "Where is Zyphuel's corporate office located in Lahore?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Zyphuel's registered headquarters is located at Lahore, Pakistan. Corporate client visits and supplier consultations are held by appointment."
              }
            },
            {
              "@type": "Question",
              "name": "How much fuel can I order per delivery?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Zyphuel delivers strictly 5 Litres minimum up to 15 Litres maximum per doorstep delivery order. We do not deliver bulk quantities — orders are for vehicles, motorbikes, standby generators, and commercial machinery only."
              }
            }
          ]
        }
      ]
    }
  })

  const [openFaq, setOpenFaq] = useState(null)

  const contactFaqs = [
    {
      q: "How do I contact Zyphuel for emergency fuel dispatch in Lahore?",
      a: "For fuel dispatch inquiries, message or call our support team at +92 3230-112464 with your live WhatsApp location pin. You can also order directly via our online order portal or Android app during operating Working Hours."
    },
    {
      q: "What are Zyphuel's customer support and delivery operating hours?",
      a: "Online doorstep fuel orders are accepted from 8:00 AM to 10:00 PM (PKT) daily (night cutoff 10:00 PM – 8:00 AM). Customer support desk & office verification operates: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break from 1:00 PM to 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM. Our WhatsApp emergency helpline (+92 3230-112464) operates 24/7."
    },
    {
      q: "Where is Zyphuel’s corporate office located in Lahore?",
      a: "Zyphuel’s registered headquarters is located at Lahore, Pakistan. Corporate client visits and supplier consultations are held by appointment."
    },
    {
      q: "How much fuel can I order per delivery?",
      a: "Zyphuel delivers strictly 5 Litres minimum up to 15 Litres maximum per doorstep delivery order. We do not deliver bulk quantities — orders are for vehicles, motorbikes, standby generators, and commercial machinery only."
    }
  ]

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Doorstep Fuel Delivery Inquiry',
    contactMethod: 'WhatsApp',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validateField = (field, value, currentForm = form) => {
    let error = ''
    if (field === 'name') {
      if (!value.trim()) error = 'Full name is required.'
      else if (value.trim().length < 2) error = 'Name must be at least 2 characters.'
    }
    if (field === 'email') {
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!value.trim()) error = 'Email address is required.'
      else if (!emailRx.test(value.trim())) error = 'Enter a valid email address.'
    }
    if (field === 'phone') {
      const isRequired = currentForm.contactMethod === 'WhatsApp' || currentForm.contactMethod === 'Phone Call'
      const digits = value.replace(/[^0-9]/g, '')
      if (isRequired && !value.trim()) {
        error = `Phone number is required for ${currentForm.contactMethod} contact.`
      } else if (value.trim() && digits.length < 7) {
        error = 'Enter a valid phone number (at least 7 digits).'
      }
    }
    if (field === 'message') {
      if (!value.trim()) error = 'Message details are required.'
      else if (value.trim().length < 20) error = 'Message must be at least 20 characters.'
      else if (value.trim().length > 1000) error = 'Message cannot exceed 1000 characters.'
    }
    return error
  }

  const handleChange = (field) => (e) => {
    const val = e.target.value
    setForm(prev => {
      const updated = { ...prev, [field]: val }
      const error = validateField(field, val, updated)
      setErrors(prevErrors => ({ ...prevErrors, [field]: error }))
      return updated
    })
  }

  const handleBlur = (field) => () => {
    setTouched(prev => ({ ...prev, [field]: true }))
    const error = validateField(field, form[field])
    setErrors(prevErrors => ({ ...prevErrors, [field]: error }))
  }

  const handleMethodChange = (method) => {
    setForm(prev => {
      const updated = { ...prev, contactMethod: method }
      const phoneError = validateField('phone', prev.phone, updated)
      setErrors(prevErrors => ({ ...prevErrors, phone: phoneError }))
      return updated
    })
    setTouched(prev => ({ ...prev, contactMethod: true }))
  }

  const getValidationClass = (field) => {
    if (!touched[field]) return ''
    if (errors[field]) return 'is-invalid'
    if (field === 'phone' && !form.phone.trim()) return ''
    return 'is-valid'
  }

  const getWhatsAppLink = () => {
    const phoneVal = form.phone.trim() || 'N/A'
    const text = `🚀 *New Contact Inquiry via Web*

👤 *Name:* ${form.name.trim()}
📧 *Email:* ${form.email.trim()}
📞 *Phone:* ${phoneVal}
🎯 *Subject:* ${form.subject}
💬 *Contact Preference:* ${form.contactMethod}

📝 *Message Details:*
${form.message.trim()}`

    return `https://wa.me/923230112464?text=${encodeURIComponent(text)}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const allTouched = { name: true, email: true, phone: true, message: true }
    setTouched(allTouched)

    const newErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      phone: validateField('phone', form.phone),
      message: validateField('message', form.message)
    }
    setErrors(newErrors)

    const hasErrors = Object.values(newErrors).some(err => err !== '')
    if (hasErrors) {
      showToast('Please fix the errors in the form before submitting.', 'error')
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      const whatsappUrl = getWhatsAppLink()
      window.open(whatsappUrl, '_blank')
      
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: 'Bulk / Enterprise Client Query',
        contactMethod: 'WhatsApp',
        message: ''
      })
      setTouched({})
      setErrors({})
      showToast('Redirecting to WhatsApp to send your message...', 'success')
    }, 1200)
  }

  return (
    <div ref={pageRef}>
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <section id="contact" className="contact section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <h1 className="section-title">Contact Zyphuel</h1>
              <p className="section-subtitle">Reach out for doorstep fuel delivery (5L–15L per order — Zyphuel does not supply bulk tanker quantities), generator diesel, fleet accounts, tech support, or media relations. Our team responds within hours.</p>
            </div>

            <div className="contact-grid">
              {/* Left: Contact Info */}
              <div className="contact-info-panel fade-in-up">
                <div className="contact-details" data-reveal-stagger="0.09">
                  {[
                    { icon: 'fa-phone', title: 'Contact number', content: '+92 3230-112464', sub: '24/7 hotline and WhatsApp live dispatch.' },
                    { icon: 'fa-envelope', title: 'Complaint Email', content: 'm.daniyalkhan490@gmail.com', sub: 'For complaints, corporate inquiries, and support.' },
                    { icon: 'fa-location-dot', title: 'Headquarters', content: 'Lahore, Pakistan.', sub: 'Central operations and dispatch command.' },
                  ].map(item => (
                    <div key={item.title} className="contact-item" data-reveal="up">
                      <div className="contact-icon"><i className={`fa-solid ${item.icon}`}></i></div>                        <div className="contact-text">
                          <h2>{item.title}</h2>
                        <p><strong>{item.content}</strong></p>
                        <p>{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="contact-item" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                  <div className="contact-icon"><i className="fa-solid fa-clock"></i></div>                    <div className="contact-text" style={{ width: '100%' }}>
                      <h2>Working Hours</h2>
                    <p style={{ margin: '0 0 8px' }}><strong>Online doorstep orders: 8:00 AM – 10:00 PM PKT daily</strong></p>
                    <p style={{ margin: '0 0 12px', fontSize: '0.85rem', opacity: 0.85 }}>WhatsApp dispatch helpline: 24/7 &middot; Doorstep orders: 8:00 AM – 10:00 PM daily &middot; Customer support desk &amp; office verification below</p>
                    <table className="hours-table">
                      <tbody>
                        <tr><td>Monday</td><td>10:00 AM – 8:00 PM</td></tr>
                        <tr><td>Tuesday</td><td>10:00 AM – 8:00 PM</td></tr>
                        <tr><td>Wednesday</td><td>10:00 AM – 8:00 PM</td></tr>
                        <tr><td>Thursday</td><td>10:00 AM – 8:00 PM</td></tr>
                        <tr><td>Friday</td><td>10:00 AM – 1:00 PM &middot; 2:00 PM – 4:00 PM</td></tr>
                        <tr><td>Saturday</td><td>10:00 AM – 2:00 PM</td></tr>
                        <tr><td>Sunday</td><td>10:00 AM – 2:00 PM</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>


              </div>

              {/* Right: Contact Form */}
              <div className="contact-form-panel fade-in-up" style={{ transitionDelay: '0.2s' }}>
                <div className="form-block-title">
                  <i className="fa-solid fa-paper-plane"></i> Send Message
                </div>
                <form id="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-group-grid">
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-name">Full Name *</label>
                      <div className="input-icon-wrapper">
                        <input
                          type="text"
                          className={`form-control ${getValidationClass('name')}`}
                          id="c-name"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={handleChange('name')}
                          onBlur={handleBlur('name')}
                          required
                        />
                        <i className="fa-solid fa-user"></i>
                      </div>
                      {touched.name && errors.name && (
                        <div className="validation-error-label" style={{ display: 'block' }}>{errors.name}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="c-email">Email Address *</label>
                      <div className="input-icon-wrapper">
                        <input
                          type="email"
                          className={`form-control ${getValidationClass('email')}`}
                          id="c-email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={handleChange('email')}
                          onBlur={handleBlur('email')}
                          required
                        />
                        <i className="fa-solid fa-envelope"></i>
                      </div>
                      {touched.email && errors.email && (
                        <div className="validation-error-label" style={{ display: 'block' }}>{errors.email}</div>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Preferred Contact Method *</label>
                    <div className="contact-method-grid">
                      {[
                        { method: 'WhatsApp', icon: 'fa-brands fa-whatsapp', label: 'WhatsApp' },
                        { method: 'Email', icon: 'fa-solid fa-envelope', label: 'Email' },
                        { method: 'Phone Call', icon: 'fa-solid fa-phone', label: 'Phone Call' }
                      ].map(item => (
                        <div
                          key={item.method}
                          role="button"
                          tabIndex={0}
                          aria-pressed={form.contactMethod === item.method}
                          className={`contact-method-card ${form.contactMethod === item.method ? 'selected' : ''}`}
                          onClick={() => handleMethodChange(item.method)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              handleMethodChange(item.method)
                            }
                          }}
                        >
                          <i className={item.icon}></i>
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-group-grid">
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-phone">
                        {form.contactMethod === 'WhatsApp' || form.contactMethod === 'Phone Call' ? 'Phone Number *' : 'Phone (Optional)'}
                      </label>
                      <div className="input-icon-wrapper">
                        <input
                          type="tel"
                          className={`form-control ${getValidationClass('phone')}`}
                          id="c-phone"
                          placeholder="+92-3XX-XXXXXXX"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          onBlur={handleBlur('phone')}
                        />
                        <i className="fa-solid fa-phone"></i>
                      </div>
                      {touched.phone && errors.phone && (
                        <div className="validation-error-label" style={{ display: 'block' }}>{errors.phone}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="c-subject">Subject</label>
                      <div className="input-icon-wrapper">
                        <select
                          className="form-control"
                          id="c-subject"
                          value={form.subject}
                          onChange={handleChange('subject')}
                        >
                          <option value="Doorstep Fuel Delivery Inquiry">Doorstep Fuel Delivery Inquiry</option>
                          <option value="Order Modification / Cancellation">Order Modification / Cancellation</option>
                          <option value="Generator Diesel Refueling">Generator Diesel Refueling</option>
                          <option value="Technical Support / Issue">Technical Support / Issue</option>
                          <option value="Media & Press Relations">Media & Press Relations</option>
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                        <i className="fa-solid fa-tag" style={{ zIndex: 10 }}></i>
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="c-message">Message Details *</label>
                    <textarea
                      className={`form-control ${getValidationClass('message')}`}
                      id="c-message"
                      rows="5"
                      placeholder="Describe your requirements or inquiry in detail..."
                      value={form.message}
                      onChange={handleChange('message')}
                      onBlur={handleBlur('message')}
                      style={{ minHeight: '140px' }}
                      required
                    ></textarea>
                    <div className={`char-counter ${errors.message ? 'error' : form.message.length >= 20 ? 'success' : ''}`}>
                      <span className="error-text">
                        {touched.message && errors.message ? errors.message : ''}
                      </span>
                      <span className="count-text">{form.message.length} / 1000 characters</span>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
                    {submitting ? (
                      <><i className="fa-solid fa-spinner fa-spin"></i> Redirecting to WhatsApp...</>
                    ) : (
                      <><i className="fa-brands fa-whatsapp"></i> Send to WhatsApp</>
                    )}
                  </button>
                </form>

                {/* Google Maps Embed */}
                <div className="map-embed-wrapper" style={{ marginTop: '30px' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.8684025890936!2d74.33494967462437!3d31.507534674185766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904193ac33e5d%3A0x7b8fe01e5a38c5b1!2sGulberg%20III%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1720000000000!5m2!1sen!2s"
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                    title="Zyphuel Lahore Office Location"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <p className="map-caption"><i className="fa-solid fa-location-dot" style={{ color: 'var(--accent-color)' }}></i> Zyphuel Lahore, Pakistan</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pinned scrollytelling: what happens after a message is sent */}
        <ScrollStory
          id="contact-dispatch-flow"
          eyebrow="After You Send a Message"
          title="What our dispatch desk does with your request"
          description="Corporate quotes, fleet accounts, generator diesel, and complaints all follow the same desk rhythm. No request sits unseen — it is logged, verified and either scheduled or answered on WhatsApp."
          steps={[
            {
              short: 'Message logged',
              icon: 'fa-inbox',
              title: 'Your message reaches the operations desk',
              desc: 'Every form submission is logged with your name, phone number, sector and fuel requirement. Requests sent outside desk hours stay queued and are picked up when the desk opens — nothing is discarded overnight.',
              meta: 'Mon–Thu 10:00 AM – 8:00 PM · Fri 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM · Sat–Sun 10:00 AM – 2:00 PM'
            },
            {
              short: 'Verification',
              icon: 'fa-clipboard-check',
              title: 'We verify the requirement first',
              desc: 'Before any dispatch, the desk confirms the delivery sector, volume (strictly 5L minimum to 15L maximum per doorstep order — not bulk), payment method and whether the target is a vehicle, standby generator or commercial machinery — so the correct calibrated bowser is sent.',
              meta: 'Volume, sector and payment confirmed'
            },
            {
              short: 'Scheduling',
              icon: 'fa-truck-fast',
              title: 'A dispatch slot is scheduled',
              desc: 'Every doorstep order is scheduled inside the single within-45-minute delivery window. There is no priority tier and no express surcharge.',
              meta: 'Within 45 mins · 8 AM–10 PM PKT'
            },
            {
              short: 'WhatsApp confirmation',
              icon: 'fa-comment-dots',
              title: 'You get a written confirmation',
              desc: 'The bowser assignment, invoice details and delivery confirmation are shared on WhatsApp at +92 3230-112464. That same helpline stays reachable 24/7 for dispatch emergencies, even when the desk itself is closed.',
              meta: 'WhatsApp helpline 24/7'
            }
          ]}
        />

        {/* Lahore Sector Coverage & Dispatch SLA Matrix */}
        <section className="section-padding" style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color, #e2e8f0)' }}>
          <div className="container">
            <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '36px' }}>
              <div className="section-badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '20px', background: 'rgba(2, 132, 199, 0.1)', color: '#0369a1', fontSize: '0.85rem', fontWeight: 700, marginBottom: '12px' }}>
                <i className="fa-solid fa-map-location-dot"></i> Metropolitan Service Coverage
              </div>
              <h2 className="section-title" style={{ fontSize: '1.8rem', margin: '0 0 10px 0' }}>Lahore Sector Dispatch Hubs &amp; SLA Matrix</h2>
              <p className="section-subtitle" style={{ maxWidth: '780px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                Zyphuel operates decentralized mobile refueler hubs stationed across key metropolitan corridors, ensuring our guaranteed SLA of Delivered: Within 45 Mins across every covered sector.
              </p>
            </div>

            <div className="fade-in-up" style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', marginBottom: '32px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #cbd5e1' }}>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Sector / Zone</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Primary Dispatch Hub</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Guaranteed Delivery SLA</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Available Fuels &amp; Utilities</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Payment Modes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>DHA Lahore (Phases 1–9 &amp; Prism)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>DHA Phase 5 &amp; Phase 6 Mobile Nodes</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Delivered: Within 45 Mins</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Petrol, Diesel, HOBC 97, LPG</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>COD (5L-10L) &amp; Online Payments</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Gulberg (I, II, III &amp; Main Blvd)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Gulberg III Central Command Hub</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Delivered: Within 45 Mins</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Petrol, Diesel, HOBC 97, Water</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>COD (5L-10L) &amp; Online Payments</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Johar Town &amp; Faisal Town</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Allah Hoo Chowk Rapid Bowser Node</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Delivered: Within 45 Mins</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Petrol, Diesel, Generator Refueling</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>COD (5L-10L) &amp; Online Payments</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Model Town &amp; Garden Town</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Model Town Link Road Fleet Base</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Delivered: Within 45 Mins</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Petrol, Diesel, HOBC 97, LPG</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>COD (5L-10L) &amp; Online Payments</td>
                  </tr>
                  <tr style={{ background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Bahria Town, Lake City &amp; Valencia</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Raiwind Road Outpost Node</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Delivered: Within 45 Mins</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Petrol, Diesel, Generator Supply</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>COD (5L-10L) &amp; Online Payments</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </section>

        {/* Contact & Support FAQs Section */}
        <section className="section-padding" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid var(--border-color, #e2e8f0)' }}>
          <div className="container" style={{ maxWidth: '880px' }}>
            <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div className="section-badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '20px', background: 'rgba(2, 132, 199, 0.1)', color: '#0369a1', fontSize: '0.85rem', fontWeight: 700, marginBottom: '12px' }}>
                <i className="fa-solid fa-circle-question"></i> Common Inquiries
              </div>
              <h2 className="section-title" style={{ fontSize: '1.8rem', margin: '0 0 10px 0' }}>Frequently Asked Questions</h2>
              <p className="section-subtitle" style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Quick answers regarding doorstep fuel delivery (5L–15L), emergency dispatch, and support in Lahore.
              </p>
            </div>

            <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {contactFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={idx}
                    style={{
                      background: '#ffffff',
                      border: '1px solid var(--border-color, #e2e8f0)',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                      transition: 'border-color 0.2s'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '18px 22px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        gap: '16px'
                      }}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <i className="fa-solid fa-chevron-down" style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                        color: '#0369a1',
                        fontSize: '0.9rem',
                        flexShrink: 0
                      }}></i>
                    </button>
                    {isOpen && (
                      <div style={{
                        padding: '0 22px 18px 22px',
                        fontSize: '0.92rem',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                        borderTop: '1px solid #f1f5f9'
                      }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Quick Refueling Dispatch Banner */}
        <section className="section-padding" style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color, #e2e8f0)', textAlign: 'center' }}>
          <div className="container">
            <h2 className="section-title" data-reveal="up">Need Immediate Fuel Dispatch?</h2>
            <p className="section-subtitle" data-reveal="up" data-reveal-delay="0.08" style={{ maxWidth: '640px', margin: '0 auto 28px auto' }}>
              Skip the contact form if you need fuel right now. Place an order directly for doorstep delivery (Delivered: Within 45 Mins, Rs. 300 up to 10L, Rs. 320–400 for 11L–15L) across Lahore. We deliver 5L–15L per order — not bulk quantities.
            </p>
            <div data-reveal="up" data-reveal-delay="0.16" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/order/" className="btn btn-primary btn-lg">
                <i className="fa-solid fa-truck-droplet"></i> Order Fuel Online Now
              </Link>
              <Link to="/services/" className="btn btn-secondary btn-lg">
                <i className="fa-solid fa-list-check"></i> View Services &amp; Live Rates
              </Link>
              <Link
                to="/download/"
                id="contact-download-btn"
                data-testid="contact-download-btn"
                className="btn btn-ghost btn-lg"
                title="Download Zyphuel Mobile App (Android APK)"
              >
                <i className="fa-brands fa-android"></i> Download Android App
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/923230112464" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Contact Zyphuel on WhatsApp">
        <i className="fa-brands fa-whatsapp"></i>
      </a>
    </div>
  )
}
