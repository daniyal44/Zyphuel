import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ScrollStory from '../components/ScrollStory';
import { useSEO } from '../hooks/useSEO';
import { aboutArticles } from '../data/aboutData';
import { APP_VERSION } from '../data/appVersion';
import "./styles.css";

const TOTAL_CARDS = 6;

const cardImages = [
  "/images/daniyal.webp",
  "/images/adil.webp",
  "/images/logo.webp",
  "/images/Qr-code.webp",
  "/images/fuel.webp",
  "/images/Shirt.webp"
];

const teamMembers = [
  { name: "Muhammad Daniyal", role: "Founder & Leading Web Developer of Zyphuel" },
  { name: "Adil Farooq", role: "Zyphuel Sales Manager " },
  { name: "Zyphuel Executive Team", role: "Mobile Energy Logistics" },
  { name: "Zyphuel QR Code", role: `Mobile Application v${APP_VERSION}` },
  { name: "Accurate Measurement", role: "Calibrated Fuel Tanker & Flow Meter" },
  { name: "Rider Identity", role: "HAZMAT Certified Safety Uniform" }
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const aboutFaqs = [
    {
      question: "Who is the founder of Zyphuel and what is the company's background?",
      answer: "Zyphuel was founded by Pakistani software engineer and entrepreneur Muhammad Daniyal. Zyphuel operates as a modern mobile refueling and energy logistics company providing certified Euro-V petroleum, standby generator diesel, and clean utilities across Lahore with 0.01L calibrated electronic flow meters."
    },
    {
      question: "What specialized vehicles and metering equipment does Zyphuel operate?",
      answer: "Zyphuel deploys custom-built micro-refuelers featuring double-walled baffled steel tanks, positive-displacement flow meters with optical pulse encoders (0.01L precision), automatic 15°C temperature compensation, 50-meter high-reach delivery hoses, and heavy-duty static bonding reels."
    },
    {
      question: "Is Zyphuel compliant with Pakistani safety and petroleum regulations?",
      answer: "Yes. Zyphuel complies with OGRA Euro-V petroleum quality standards (<10 ppm sulfur diesel and 92+ octane petrol sourced directly from licensed terminal depots), Civil Defence Lahore fire safety codes, Punjab EPA standards, and NFPA 30A motor fuel dispensing protocols."
    },
    {
      question: "What are Zyphuel's doorstep delivery limits and pricing?",
      answer: "Doorstep consumer fuel orders are strictly bounded between 5 Litres minimum and 15 Litres maximum per dispatch. Standard delivery is fixed at Rs. 300.00 for orders up to 10 Litres, with a dynamic fee between Rs. 320.00 and Rs. 400.00 for 11L–15L orders, under our guaranteed SLA of 'Delivered: Within 45 Mins'. Payment is supported via Cash on Delivery (COD for 5L–10L) and on-the-spot Online Payments (JazzCash, Easypaisa, NayaPay, Raast)."
    },
    {
      question: "Can businesses and corporate fleets open dedicated commercial accounts?",
      answer: "Yes. Zyphuel offers centralized billing accounts with 15-day or 30-day payment terms, scheduled weekly generator replenishment, digital consumption telemetry, and priority emergency dispatch helpline (24/7) for hospitals, IT plazas, and logistics hubs."
    }
  ];

  useSEO({
    title: 'About Zyphuel | On-Demand Fuel Delivery in Lahore',
    description: 'How Zyphuel delivers on-demand petrol and diesel across Lahore, founded by Muhammad Daniyal with calibrated digital flow meters.',
    keywords: [
      'about Zyphuel', 'fuel delivery company Lahore', 'mobile refueling Pakistan',
      'diesel delivery Lahore', 'generator fuel Pakistan', 'calibrated fuel metering',
      'Zyphuel team', 'Muhammad Daniyal Zyphuel', 'on-demand fuel delivery Pakistan', 'fuel delivery app Pakistan', 'what is Zyphuel',
      'fuel delivery startup Pakistan', 'doorstep fuel delivery company', 'Zyphuel fuel company Lahore'
    ],
    url: 'https://zyphuel.netlify.app/about/',
    type: 'website',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "@id": "https://zyphuel.netlify.app/about/#aboutpage",
          "url": "https://zyphuel.netlify.app/about/",
          "name": "About Zyphuel & the Team",
          "description": "Company profile for Zyphuel, a mobile petrol and diesel delivery operator serving Lahore, Pakistan.",
          "mainEntity": {
            "@type": "Organization",
            "@id": "https://zyphuel.netlify.app/#organization",
            "name": "Zyphuel",
            "url": "https://zyphuel.netlify.app",
            "logo": "https://zyphuel.netlify.app/images/og-social-card.webp",
            "image": "https://zyphuel.netlify.app/images/og-social-card.webp",
            "sameAs": [
              "https://www.linkedin.com/company/zyphuel/",
              "https://share.google/Nb4XGKYq5aU0nzLr3",
              "https://www.facebook.com/muhammad.daniyal.522942/"
            ],
            "founder": {
              "@type": "Person",
              "@id": "https://zyphuel.netlify.app/#person-daniyal",
              "name": "Muhammad Daniyal",
              "jobTitle": "Founder & Leading Web Developer",
              "sameAs": [
                "https://www.linkedin.com/in/muhammad-daniyal490",
                "https://github.com/daniyal44"
              ]
            }
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://zyphuel.netlify.app/about/#faq",
          "mainEntity": aboutFaqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        }
      ]
    }
  });

  const pageRef = useScrollReveal();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedMember, setDisplayedMember] = useState(teamMembers[0]);
  const [infoOpacity, setInfoOpacity] = useState(1);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  const isAnimatingRef = useRef(false);
  const currentIndexRef = useRef(0);
  const touchStartY = useRef(0);

  const getCardClass = (cardIndex) => {
    const offset = (cardIndex - currentIndex + TOTAL_CARDS) % TOTAL_CARDS;
    if (offset === 0) return "card center";
    if (offset === 1) return "card down-1";
    if (offset === 2) return "card down-2";
    if (offset === TOTAL_CARDS - 1) return "card up-1";
    if (offset === TOTAL_CARDS - 2) return "card up-2";
    return "card hidden";
  };

  const updateCarousel = useCallback((newIndex) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const index = (newIndex + TOTAL_CARDS) % TOTAL_CARDS;
    currentIndexRef.current = index;
    setCurrentIndex(index);

    setInfoOpacity(0);
    setTimeout(() => {
      setDisplayedMember(teamMembers[index]);
      setInfoOpacity(1);
    }, 300);

    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 800);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowUp") updateCarousel(currentIndexRef.current - 1);
      else if (e.key === "ArrowDown") updateCarousel(currentIndexRef.current + 1);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [updateCarousel]);

  useEffect(() => {
    const timer = setTimeout(() => setShowScrollIndicator(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleTouchStart = (e) => {
    touchStartY.current = e.changedTouches[0].screenY;
  };
  const handleTouchEnd = (e) => {
    const touchEndY = e.changedTouches[0].screenY;
    const diff = touchStartY.current - touchEndY;
    if (Math.abs(diff) > 50) {
      if (diff > 0) updateCarousel(currentIndexRef.current + 1);
      else updateCarousel(currentIndexRef.current - 1);
    }
  };

  return (
    <div ref={pageRef}>
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        {/* Story Section */}
        <section id="about" className="about section-padding">
          <div className="container" style={{ maxWidth: '960px' }}>
            <div className="fade-in-up">
              <div className="about-header-logo-row">
                <img src="/images/Zyphuel-logo.webp" alt="Zyphuel Company Logo" className="about-company-logo" width="180" height="48" />
                <h1 className="section-title">About Zyphuel</h1>
              </div>

              <div className="story-desktop-copy">
                <p className="about-story" style={{ marginBottom: '16px', fontSize: '1.08rem', lineHeight: '1.7' }}>
                  <strong>Zyphuel</strong> is an on-demand mobile fuel delivery service operating across Lahore. Founded by <strong>Muhammad Daniyal</strong>, it exists to remove three everyday problems: queueing at fuel stations, decanting fuel from unsafe jerrycans, and being short-changed at the pump.
                </p>
                <p className="about-story" style={{ marginBottom: '24px', fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                  With calibrated positive-displacement flow meters, double-walled micro-tanker bowsers, and an IoT-powered Android app (v{APP_VERSION}), Zyphuel supplies Euro-V Super Petrol, High-Octane 97, commercial generator Diesel, LPG cylinders, and clean water refills directly to homes, construction sites, and corporate fleet yards during operating hours.
                </p>
              </div>

              <div className="story-mobile-copy">
                <p className="about-story" style={{ marginBottom: '14px', fontSize: '0.98rem', lineHeight: '1.6' }}>
                  <strong>Zyphuel</strong> is an on-demand mobile fuel delivery service operating across Lahore. Founded by <strong>Muhammad Daniyal</strong>, it exists to remove three everyday problems: queueing at fuel stations, decanting fuel from unsafe jerrycans, and being short-changed at the pump.
                </p>
                <p className="about-story" style={{ marginBottom: '20px', fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                  With calibrated positive-displacement flow meters, double-walled micro-tanker bowsers, and an IoT-powered Android app (v{APP_VERSION}), Zyphuel supplies Euro-V Super Petrol, High-Octane 97, commercial generator Diesel, LPG cylinders, and clean water refills directly to homes, construction sites, and corporate fleet yards during operating hours.
                </p>
              </div>

              <div className="hero-ctas" style={{ marginBottom: '35px', display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                <Link
                  to="/order/"
                  className="btn btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <i className="fa-solid fa-truck-fast"></i> Schedule Your First Delivery
                </Link>
                <a
                  href="#articles-section"
                  className="btn btn-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <i className="fa-solid fa-newspaper"></i> Read Press &amp; Articles
                </a>
              </div>

              <div className="about-values-grid" data-reveal-stagger="0.1" style={{ marginTop: '40px' }}>
                <div className="value-item" data-reveal="up">
                  <span className="value-icon"><i className="fa-solid fa-truck-ramp-box"></i></span>
                  <h2 className="value-title">On-Demand Mobility</h2>
                  <p className="value-desc">Certified fleet refuels vehicles and backup generators during downtime with zero delays.</p>
                </div>
                <div className="value-item" data-reveal="up">
                  <span className="value-icon"><i className="fa-solid fa-scale-balanced"></i></span>
                  <h2 className="value-title">Volumetric Honesty</h2>
                  <p className="value-desc">Calibrated digital flow meters with optical encoders guarantee 100% accurate billing.</p>
                </div>
                <div className="value-item" data-reveal="up">
                  <span className="value-icon"><i className="fa-solid fa-shield-halved"></i></span>
                  <h2 className="value-title">Safety Compliance</h2>
                  <p className="value-desc">Strict adherence to HAZMAT, NFPA 30A, and national OGRA Euro-V regulations.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pinned scrollytelling: how a doorstep refueling actually runs, step by step */}
        <ScrollStory
          id="refueling-lifecycle"
          eyebrow="The Doorstep Refueling Lifecycle"
          title="From your order to a verified invoice in four steps"
          description="Every Zyphuel delivery follows the same audited sequence — the same one the order page and the invoice use, so what you read here is what actually happens at your gate."
          steps={[
            {
              short: 'Place order',
              icon: 'fa-clipboard-check',
              title: 'You place the order',
                             desc: 'Pick petrol, High-Octane or diesel, choose a target (car, motorbike, standby generator or commercial machinery) and a volume between 5 L and 15 L. Order intake runs daily from 8:00 AM to 10:00 PM PKT; outside those hours the site shows the night cutoff notice instead of a checkout button. Desk support hours: Monday–Thursday 10:00 AM – 8:00 PM, Friday 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM), Saturday–Sunday 10:00 AM – 2:00 PM.',
              meta: '5 L – 15 L per order · COD up to 10 L'
            },
            {
              short: 'Dispatch',
              icon: 'fa-truck-fast',
              title: 'The nearest bowser is dispatched',
              desc: 'Your order is routed to the closest calibrated micro-tanker for a within-45-minute doorstep delivery. Every order uses the same single dispatch window — there is no priority tier and no express surcharge.',
              meta: 'Within 45 mins · Every order'
            },
            {
              short: 'Calibrated fill',
              icon: 'fa-gauge-high',
              title: 'Fuel is metered at your gate',
              desc: 'Fuel moves through a positive-displacement flow meter accurate to 0.01 L, with automatic temperature compensation at 15°C and a 50 m high-reach hose. Euro-V grade is sealed at the depot and opened only at your vehicle, generator or machinery.',
              meta: '0.01 L accuracy · ATC 15°C'
            },
            {
              short: 'Invoice & receipt',
              icon: 'fa-receipt',
              title: 'You get a scannable invoice',
              desc: 'Every order produces an itemised tax invoice with a camera-scannable QR code and a Code 128 barcode, downloadable as a vector PDF. The dispatch desk stays on WhatsApp at +92 3230-112464 for confirmation, receipts and after-hours emergencies.',
              meta: 'QR + barcode verified · WhatsApp 24/7'
            }
          ]}
        />

        {/* Founder & Leadership Section */}
        <section className="about-founder section-padding" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div className="founder-grid fade-in-up">
              <div className="founder-image-col">
                <div className="founder-card-frame" itemScope itemType="https://schema.org/Person">
                  <img loading="lazy" decoding="async"
                    src="/images/daniyal.webp"
                    alt="Muhammad Daniyal, Founder & Leading Web Developer of Zyphuel"
                    title="Muhammad Daniyal – Founder & Leading Web Developer of Zyphuel"
                    className="founder-avatar-img"
                    data-scrub="parallax"
                    width="320"
                    height="320"
                    itemProp="image"
                  />
                  <div className="founder-badge">Founder &amp; Leading Web Developer</div>
                </div>
              </div>

              <div className="founder-info-col">
                <div className="hero-subtitle-badge" style={{ backgroundColor: 'rgba(58,134,200,0.12)', borderColor: 'rgba(58,134,200,0.25)', color: '#1a4f7c' }}>
                  <span>Executive Leadership &amp; Tech Architecture</span>
                </div>
                <h2 className="section-title" style={{ marginBottom: '10px' }}>Muhammad Daniyal</h2>
                <h3 className="founder-subtitle" style={{ color: 'var(--brand-petrol)', fontWeight: 600, fontSize: 'var(--fs-md)', marginBottom: '16px' }}>
                  Founder &amp; Leading Web Developer, Zyphuel
                </h3>
                <p className="founder-bio" style={{ fontSize: '1rem', lineHeight: '1.65', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                  <strong>Muhammad Daniyal</strong> founded Zyphuel to solve a frustrating reality in urban Pakistan: the hours lost waiting at crowded fuel stations and the safety risks of transporting hazardous jerrycans during power outages. With a systems engineering background, Daniyal built Zyphuel from the ground up as a reliable, on-demand refueling service for Lahore’s motorists, standby generators, and commercial fleets. His focus is on operational dependability, calibrated digital metering, and prompt, honest doorstep dispatch.
                </p>

                <div className="founder-quote-box" style={{ marginBottom: '24px' }}>
                  <i className="fa-solid fa-quote-left quote-icon"></i>
                  <p className="founder-quote-text">
                    "Refueling shouldn't mean wasting hours in traffic or questioning meter accuracy at the pump. We built Zyphuel to bring certified fuel straight to your doorstep or facility—with exact volumetric metering, fair pricing, and dependable delivery on every order."
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a
                    href="https://www.linkedin.com/in/muhammad-daniyal490"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="btn btn-outline"
                    title="Muhammad Daniyal LinkedIn Profile"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <i className="fa-brands fa-linkedin" style={{ color: '#0077b5' }}></i>LinkedIn Profile
                  </a>
                  <a
                    href="https://www.linkedin.com/company/zyphuel/"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="btn btn-outline"
                    title="Zyphuel Official LinkedIn Company Page"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <i className="fa-brands fa-linkedin" style={{ color: '#0077b5' }}></i> Company
                  </a>
                  <a
                    href="https://github.com/daniyal44"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="btn btn-outline"
                    title="Muhammad Daniyal GitHub Open Source Portfolio "
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <i className="fa-brands fa-github"></i> GitHub 
                  </a>
                  <a
                    href="https://www.facebook.com/muhammad.daniyal.522942/"
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="btn btn-outline"
                    title="Muhammad Daniyal & Zyphuel Facebook Page"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <i className="fa-brands fa-facebook" style={{ color: '#1877f2' }}></i> Facebook
                  </a>
                  <a
                    href="https://share.google/Nb4XGKYq5aU0nzLr3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    title="Google Maps Verified Location for Zyphuel Headquarters"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <i className="fa-brands fa-google" style={{ color: '#ea4335' }}></i> Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Fleet Specifications & Bowser Architecture */}
        <section className="about-tech-fleet section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span className="section-eyebrow" style={{ color: 'var(--brand-petrol)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.5px' }}>
                Engineering Infrastructure &amp; Hardware
              </span>
              <h2 className="section-title">Technical Fleet &amp; Metering Specifications</h2>
              <p className="section-subtitle" style={{ maxWidth: '800px', margin: '0 auto' }}>
                Every Zyphuel micro-refueler is custom-engineered for dense urban transit across Lahore, combining industrial explosion-proof hardware with digital cloud telemetry.
              </p>
            </div>

            <div className="fade-in-up" style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', marginBottom: '32px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #cbd5e1' }}>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Hardware Component</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Technical Specification</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Safety &amp; Calibration Standard</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Operational Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Micro-Tanker Containment</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Double-walled baffled steel vessel (ASTM A36)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>ADR &amp; NFPA 385 Flammable Liquid Codes</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Prevents sloshing and eliminates leak risks in traffic</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Digital Flow Meter</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Positive-displacement oval gear with optical encoder</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>0.01 Litre resolution (±0.1% accuracy)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Guarantees zero short-fueling with live app streaming</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Temperature Sensor</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Immersed PT100 RTD thermal probe</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>ASTM D1250 15°C temperature normalization</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Corrects for 45°C summer thermal volume expansion</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>High-Reach Delivery Reel</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>50-meter anti-static reinforced hose with rewind reel</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>EN 1360 petroleum dispensing certification</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Reaches rooftop and basement generator tanks easily</td>
                  </tr>
                  <tr style={{ background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Electrostatic Grounding</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>High-conductivity copper clamp with interlock switch</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>NFPA 77 Static Electricity Dissipation</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Dispenser cannot activate until chassis bonding verified</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Regulatory Compliance Ledger */}
            <div className="fade-in-up" style={{ background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '24px 28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <i className="fa-solid fa-stamp" style={{ color: '#0369a1', fontSize: '1.3rem' }}></i>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                  Regulatory Compliance &amp; Standards Ledger
                </h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', fontSize: '0.9rem', color: '#475569' }}>
                <div style={{ padding: '14px', background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <strong style={{ display: 'block', color: '#0f172a', marginBottom: '4px' }}>
                    <i className="fa-solid fa-certificate" style={{ color: '#10b981', marginRight: '6px' }}></i>
                    OGRA Euro-V Certified
                  </strong>
                  Sourced 100% directly from licensed Oil Marketing Company terminal depots. Ultra-low sulfur diesel (&lt;10 ppm) and 92+ RON petrol.
                </div>
                <div style={{ padding: '14px', background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <strong style={{ display: 'block', color: '#0f172a', marginBottom: '4px' }}>
                    <i className="fa-solid fa-fire-extinguisher" style={{ color: '#ef4444', marginRight: '6px' }}></i>
                    Civil Defence Lahore
                  </strong>
                  Vehicles inspected and permitted for flammable liquid urban transport with onboard automatic dry-chemical extinguishers.
                </div>
                <div style={{ padding: '14px', background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <strong style={{ display: 'block', color: '#0f172a', marginBottom: '4px' }}>
                    <i className="fa-solid fa-scale-balanced" style={{ color: '#6366f1', marginRight: '6px' }}></i>
                    Weights &amp; Measures Validated
                  </strong>
                  Pulse encoders inspected and sealed with zero mechanical drift tolerance for transparent consumer billing.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official Articles, Press Releases & Social Media Publications */}
        <section id="articles-section" className="section-padding" style={{ backgroundColor: '#ffffff' }}>
          <div className="container">
            <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '44px' }}>
              <span className="section-eyebrow" style={{ color: 'var(--brand-petrol)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.5px' }}>
                Press Coverage &amp; Official Publications
              </span>
              <h2 className="section-title">Official Articles, Research Papers &amp; Social Media Releases</h2>
              <p className="section-subtitle" style={{ maxWidth: '820px', margin: '0 auto' }}>
                Explore in-depth publications, social media feature articles, and technical breakdowns documenting Zyphuel’s energy technology, telemetry infrastructure, and leadership vision.
              </p>
            </div>

            <div data-reveal-stagger="0.08" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '28px' }}>
              {aboutArticles.map((art) => (
                <article
                  key={art.id}
                  data-reveal="up"
                  style={{
                    background: '#f8fafc',
                    borderRadius: '14px',
                    padding: '28px',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: art.sourceColor, background: '#ffffff', padding: '4px 12px', borderRadius: '20px', border: `1px solid ${art.sourceColor}33`, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <i className={art.sourceIcon}></i> {art.source}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <i className="fa-regular fa-calendar-days"></i> {art.date} · {art.readTime}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px', lineHeight: '1.45' }}>
                      {art.title}
                    </h3>

                    <p style={{ fontSize: '0.86rem', color: 'var(--brand-petrol)', fontWeight: 600, marginBottom: '12px' }}>
                      <i className="fa-solid fa-user-pen"></i> {art.author}
                    </p>

                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>
                      {art.summary}
                    </p>

                    <div style={{ background: '#ffffff', borderRadius: '8px', padding: '12px 14px', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
                      <strong style={{ fontSize: '0.82rem', color: 'var(--text-primary)', display: 'block', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Key Highlights:
                      </strong>
                      <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        {art.highlights.map((hl, hlIdx) => (
                          <li key={hlIdx} style={{ marginBottom: '4px' }}>
                            {hl}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    {art.external ? (
                      <a
                        href={art.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}
                      >
                        Read Full Article on {art.source.split(' ')[0]} <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                    ) : (
                      <Link
                        to={art.url}
                        className="btn btn-outline"
                        style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}
                      >
                        Explore On-Site Article &amp; Architecture <i className="fa-solid fa-arrow-right"></i>
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Team Members Carousel */}
        <section className="about-team-section">
          <div className="main-container" data-reveal="up">
            <div className="carousel-section">
              <div className="carousel-container">
                <button
                  className="nav-arrow prev"
                  onClick={() => updateCarousel(currentIndexRef.current - 1)}
                  aria-label="Previous Team Member"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>

                <div
                  className="carousel-track"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {cardImages.map((src, i) => (
                    <div
                      key={i}
                      className={getCardClass(i)}
                      data-index={i}
                      onClick={() => updateCarousel(i)}
                    >
                      <img loading="lazy" decoding="async"
                        src={src}
                        alt={`${teamMembers[i]?.name || 'Team Member'} - ${teamMembers[i]?.role || 'Staff'}`}
                        width="320"
                        height="380"
                      />
                    </div>
                  ))}
                </div>

                <button
                  className="nav-arrow next"
                  onClick={() => updateCarousel(currentIndexRef.current + 1)}
                  aria-label="Next Team Member"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>

            <div className="controls-section">
              <div className="nav-controls">
                <button
                  className="nav-arrow prev"
                  onClick={() => updateCarousel(currentIndexRef.current - 1)}
                  aria-label="Previous Member"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <button
                  className="nav-arrow next"
                  onClick={() => updateCarousel(currentIndexRef.current + 1)}
                  aria-label="Next Member"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>

              <div className="member-info" style={{ opacity: infoOpacity }}>
                <h2 className="member-name">{displayedMember.name}</h2>
                <p className="member-role">{displayedMember.role}</p>
              </div>

              <div className="dots">
                {teamMembers.map((_, i) => (
                  <div
                    key={i}
                    className={`dot${i === currentIndex ? " active" : ""}`}
                    data-index={i}
                    onClick={() => updateCarousel(i)}
                  />
                ))}
              </div>
            </div>
          </div>

          {showScrollIndicator && (
            <div className="scroll-indicator">scroll</div>
          )}
        </section>

        {/* Frequently Asked Questions Section */}
        <section className="about-faq-section section-padding" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid var(--border-color)' }}>
          <div className="container" style={{ maxWidth: '840px' }}>
            <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '36px' }}>
              <span className="section-eyebrow" style={{ color: 'var(--brand-petrol)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.5px' }}>
                Clear Answers &amp; Operational Transparency
              </span>
              <h2 className="section-title">Frequently Asked Questions About Zyphuel</h2>
              <p className="section-subtitle">
                Everything you need to know about our founding mission, calibrated micro-refueler fleet, safety compliance, and Lahore doorstep delivery.
              </p>
            </div>

            <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {aboutFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      background: isOpen ? '#ffffff' : '#ffffff',
                      boxShadow: isOpen ? '0 4px 12px rgba(0,0,0,0.05)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '18px 22px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'none',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        gap: '12px'
                      }}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <i
                        className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}
                        style={{ color: '#0369a1', flexShrink: 0, transition: 'transform 0.2s ease' }}
                      ></i>
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 22px 20px 22px', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65, borderTop: '1px solid #f1f5f9' }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Next Steps CTA Section */}
        <section className="section-padding" style={{ backgroundColor: 'var(--bg-card, #ffffff)', borderTop: '1px solid var(--border-color, #e2e8f0)', textAlign: 'center' }}>
          <div className="container">
            <h2 className="section-title" data-reveal="up">Ready to Experience Modern Refueling?</h2>
            <p className="section-subtitle" data-reveal="up" data-reveal-delay="0.08" style={{ maxWidth: '640px', margin: '0 auto 28px auto' }}>
              Whether you need Euro-V fuel for your private vehicle or scheduled diesel replenishment for your business generator, Zyphuel is at your service across Lahore.
            </p>
            <div data-reveal="up" data-reveal-delay="0.16" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/order/" className="btn btn-primary btn-lg">
                <i className="fa-solid fa-truck-fast"></i> Order Fuel Online Now
              </Link>
              <Link to="/services/" className="btn btn-secondary btn-lg">
                <i className="fa-solid fa-list-check"></i> Explore All Services &amp; Rates
              </Link>
              <Link to="/contact/" className="btn btn-ghost btn-lg">
                <i className="fa-solid fa-phone"></i> Contact Support Team
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}