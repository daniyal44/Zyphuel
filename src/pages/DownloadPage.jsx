import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { APP_VERSION, BUILD_NUMBER, TARGET_SDK, RELEASE_DATE, APP_SIZE, MIN_ANDROID, CHANGELOG, IOS_VERSION, IOS_MIN_OS, IOS_SIZE, IOS_DOWNLOAD_URL, IOS_FILENAME } from '../data/appVersion'
import AppHeroScrollAnimation from '../components/AppHeroScrollAnimation'
import AppSection3ScrollAnimation from '../components/AppSection3ScrollAnimation'
import PageDeepDive from '../components/PageDeepDive'
import AppGuide from '../components/AppGuide'
import { DOWNLOAD_DEEP_DIVE } from '../data/pageDeepDives'
import './styles.css'

const appArticles = [
  {
    id: 'app-article-1',
    badge: 'Mobile App Architecture',
    badgeIcon: 'fa-solid fa-microchip',
    title: `Zyphuel Mobile App v${APP_VERSION}: Next-Gen Doorstep Fuel Logistics & Cloud Telemetry in Pakistan`,
    readTime: '5 min read',
    date: RELEASE_DATE,
    author: 'Muhammad Daniyal (Founder & Leading Web Developer)',
    authorIcon: 'fa-solid fa-user-gear',
    tags: ['ZyphuelApp', 'MuhammadDaniyal', 'DoorstepPetrol', 'LahoreFuelApp'],
    summary: `Explore how the official Zyphuel Android APK (v${APP_VERSION}, ${APP_SIZE}) transforms urban energy delivery in Lahore with instant GPS auto-detection, zero-latency cloud telemetry, and 100% verified Euro-V fuel standards.`,
    paragraphs: [
      `The Zyphuel Mobile Application (v${APP_VERSION}) is built for on-demand fuel delivery in Lahore. Engineered by Founder & Leading Web Developer Muhammad Daniyal, the app connects individual car owners, commercial fleets, and industrial generator operators directly to a fleet of micro-refueler bowsers.`,
      'Unlike traditional petrol stations where motorists endure lengthy queues and manual meter discrepancies, the Zyphuel Android app leverages automated GPS address pinning covering DHA Phase 1-9, Gulberg, Johar Town, Model Town, Green Town, Bahria Town, and citywide Lahore. With a single tap, users request certified Super Euro-V Petrol, Euro-V Diesel, or High-Octane 97 delivered directly into their vehicle fuel tank.',
      'Every transaction is monitored via cloud-connected electronic flow meters that stream exact liters and pricing in real time to the smartphone screen, guaranteeing 100% volumetric transparency with zero short-fueling.'
    ]
  },
  {
    id: 'app-article-2',
    badge: 'Real-Time Price Telemetry',
    badgeIcon: 'fa-solid fa-bell',
    title: 'Price-Change Fuel Rate Push Notifications: Why Fleet Managers Rely on Zyphuel',
    readTime: '4 min read',
    date: RELEASE_DATE,
    author: 'Zyphuel Telemetry Engineering',
    authorIcon: 'fa-solid fa-satellite-dish',
    tags: ['FuelPriceAlerts', 'OGRAPakistan', 'FleetRefueling', 'SmartAlerts'],
    summary: 'How Zyphuel\'s cross-checked notification engine alerts Android lock screens only when a fuel rate genuinely moves.',
    paragraphs: [
      `Fuel price fluctuations in Pakistan demand instant awareness for both enterprise fleet managers and daily commuters. The Zyphuel Android APK v${APP_VERSION} cross-checks five independent publishers and pushes a lock-screen alert only when a rate actually changes, instead of broadcasting on every timer tick.`,
      'Users track real-time prices for Euro-V Petrol, Euro-V Diesel, HOBC 97 Octane, and sealed LPG Gas Cylinders. When market rate revisions occur, Zyphuel users receive priority price lock options, allowing them to order fuel at current rates before depot adjustments take effect.',
      'Combined with real-time dispatch alerts and live micro-refueler tracking, the app eliminates guesswork and streamlines fuel budgeting for businesses across Punjab.'
    ]
  },
  {
    id: 'app-article-3',
    badge: 'Enterprise B2B Solutions',
    badgeIcon: 'fa-solid fa-truck-droplet',
    title: 'Commercial Generator Refueling & Sealed LPG Gas Cylinder Refills in Lahore',
    readTime: '4 min read',
    date: RELEASE_DATE,
    author: 'Adil Farooq (Fleet Operations Lead)',
    authorIcon: 'fa-solid fa-shield-halved',
    tags: ['GeneratorDiesel', 'LPGGasCylinder', 'B2BRefueling', 'BusinessContinuity'],
    summary: 'Eliminate power outage downtime in factories, hospitals, and corporate plazas with scheduled generator diesel refills and safety-tested LPG cylinder deliveries.',
    paragraphs: [
      'Unscheduled load-shedding and power interruptions across Lahore pose major operational risks to corporate offices, IT parks, and healthcare facilities. Transporting heavy diesel containers or gas cylinders manually is hazardous and violates occupational safety regulations.',
      'The Zyphuel Mobile App introduces scheduled enterprise replenishment. Businesses can set recurring delivery dates for commercial standby generators and commercial LPG kitchen manifolds. HAZMAT-certified operators arrive with specialized dispensing nozzles, grounding wires, and automatic fire suppression equipment.',
      'With transparent Cash on Delivery (COD) for smaller utility orders and centralized monthly corporate billing for fleet clients, Zyphuel provides an all-in-one energy logistics platform right in your pocket.'
    ]
  }
]

export default function DownloadPage() {
  const [activeFaq, setActiveFaq] = useState(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Slides mapped directly from actual app screenshots: 1.jpeg, 2.jpeg, 3.jpeg, 4.jpeg
  const slides = [
    {
      img: '/images/1.webp',
      title: "Lahore's Premium Delivery Network",
      subtitle: 'Official Zyphuel mobile app initialization with automated push notification channel binding.'
    },
    {
      img: '/images/2.webp',
      title: 'User Live Location & Live Fuel Rates',
      subtitle: 'GPS auto-detection (Green Town, Lahore) with live rates for Petrol, Diesel, HOBC 97 Octane, & LPG.'
    },
    {
      img: '/images/3.webp',
      title: 'Fuel Rate Change Push Notifications',
      subtitle: 'Automatic price-change alert notifications and real-time delivery milestone updates.'
    },
    {
      img: '/images/4.webp',
      title: 'Calibrated Dispensing & Digital Proof',
      subtitle: 'Zero short-fueling digital invoice breakdown with live telemetry sensor confirmation.'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const faqs = [
    {
      question: `Is the Zyphuel APK v${APP_VERSION} safe to download and install?`,
      answer: `Yes, absolutely. The Zyphuel Android Application package (v${APP_VERSION}, ${APP_SIZE}) is safe, verified, and free from any malware. It is compiled and digitally signed by our engineering team. We recommend downloading the APK directly from our official portal to ensure you get the genuine, unaltered app.`
    },
    {
      question: 'How do the fuel price notifications work?',
      answer: 'Following OGRA’s implementation of the daily fuel pricing mechanism based on international Platts benchmarks, the app cross-checks five independent publishers and sends a lock-screen notification with the concrete before-and-after figure only when a rate actually moves. This gives drivers and fleet managers a verified number instead of timer noise.'
    },
    {
      question: 'How does Zyphuel ensure 100% volumetric accuracy and prevent short-fueling?',
      answer: 'Every micro-refueler bowser is equipped with positive-displacement electronic flow meters calibrated to 0.01L precision with automated temperature compensation (15°C standard). The meter streams the live dispensing volume directly to your smartphone screen via an encrypted Bluetooth/cloud bridge, followed by an immutable digital receipt.'
    },
    {
      question: 'Which areas of Lahore are covered by the mobile app?',
      answer: 'The Zyphuel app features automated GPS coordinate detection covering all major Lahore zones including DHA Phase 1–9, Gulberg, Johar Town, Model Town, Green Town, Bahria Town, Faisal Town, Cantt, and surrounding industrial corridors with average 45-minute dispatch.'
    },
    {
      question: 'Can I pay with Cash on Delivery (COD) or mobile Online Payments?',
      answer: 'Yes! Household fuel orders from 5 to 10 Litres can be paid via Cash on Delivery (COD). If you do not have cash ready, our delivery pilots carry instant QR codes for on-spot Online Payments transfers via JazzCash, Easypaisa, NayaPay, and Raast / Bank transfer. For larger commercial generator refueling or corporate fleet accounts, we support direct bank transfers and structured 15/30-day corporate billing.'
    },
    {
      question: 'Why is the app distributed via direct APK instead of Google Play?',
      answer: 'We distribute the APK directly to enable rapid deployment of logistics-focused features, real-time GPS auto-detection updates, and driver foreground telemetry sync directly to our consumers without store delays. The official Google Play Store release is launching soon.'
    },
    {
      question: 'When will the iOS App Store version be available?',
      answer: 'The iOS version is in active development and is not on the App Store yet. In the meantime, iPhone users can order through the fully responsive website at https://zyphuel.netlify.app/order/, which covers the same 5–15 litre doorstep flow and metered invoice.'
    }
  ]

  useSEO({
    title: 'Download Zyphuel APK | Doorstep Fuel App for Android',
    description: `Download the official Zyphuel Android APK (v${APP_VERSION}, ${APP_SIZE}): live GPS tracking, 45-minute dispatch and price-change alerts.`,
    keywords: [
      'download Zyphuel APK', 'Zyphuel Android app', `Zyphuel App v${APP_VERSION}`,
      'petrol delivery app pakistan', 'fuel delivery app Lahore', 'online petrol delivery in lahore',
      'doorstep diesel delivery lahore', 'generator fuel delivery lahore', 'emergency fuel app pakistan',
      'buy fuel online pakistan', 'mobile fuel delivery app Pakistan', 'fuel rate alerts app Lahore',
      'which app delivers petrol', 'best fuel delivery app Pakistan', 'petrol delivery app download',
      'fuel delivery app with GPS tracking'
    ],
    imageAlt: 'Zyphuel Android app screen showing live fuel rates and delivery tracking in Lahore',
    url: 'https://zyphuel.netlify.app/download/',
    canonicalPath: '/download/',
    type: 'website',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "FAQPage",
          "@id": "https://zyphuel.netlify.app/download/#faq",
          "mainEntity": faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        },
        {
          "@type": "SoftwareApplication",
          "name": "Zyphuel Mobile Application - Doorstep Fuel Delivery Lahore",
          "operatingSystem": `Android 7.0 and above (Android 16 Ready)`,
          "applicationCategory": "UtilitiesApplication, ShoppingApplication",
          "downloadUrl": "https://zyphuel.netlify.app/APK/Zyphuel.apk",
          "fileSize": APP_SIZE,
          "softwareVersion": APP_VERSION,
          "screenshot": [
            {
              "@type": "ImageObject",
              "url": "https://zyphuel.netlify.app/images/1.webp",
              "caption": "Lahore's Premium Delivery Network Splash Screen"
            },
            {
              "@type": "ImageObject",
              "url": "https://zyphuel.netlify.app/images/2.webp",
              "caption": "Zyphuel User Live Location & Live Rates Dashboard"
            },
            {
              "@type": "ImageObject",
              "url": "https://zyphuel.netlify.app/images/3.webp",
              "caption": "Zyphuel Fuel Rate Change Notification System"
            }
          ],
          "author": {
            "@type": "Organization",
            "name": "Zyphuel",
            "url": "https://zyphuel.netlify.app",
            "logo": "https://zyphuel.netlify.app/images/logo.webp"
          },
          "description": `The official Zyphuel Android app v${APP_VERSION} for on-demand petrol and diesel delivery in Lahore, featuring GPS address detection, live multi-fuel rates, and change-only market price notifications.`
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://zyphuel.netlify.app/" },
            { "@type": "ListItem", "position": 2, "name": "Download Mobile Application", "item": "https://zyphuel.netlify.app/download/" }
          ]
        },
        {
          "@type": "Article",
          "@id": "https://zyphuel.netlify.app/download/#app-article-1",
          "headline": `Zyphuel Mobile App v${APP_VERSION}: Next-Gen Doorstep Fuel Logistics & Cloud Telemetry in Pakistan`,
          "description": `Explore how the official Zyphuel Android APK (v${APP_VERSION}, ${APP_SIZE}) transforms urban energy delivery in Lahore with instant GPS auto-detection and zero-latency cloud telemetry.`,
          "image": "https://zyphuel.netlify.app/images/1.webp",
          "datePublished": "2026-09-05T00:00:00+05:00",
          "dateModified": "2026-09-06T00:00:00+05:00",
          "author": {
            "@type": "Person",
            "name": "Muhammad Daniyal"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Zyphuel"
          }
        },
        {
          "@type": "Article",
          "@id": "https://zyphuel.netlify.app/download/#app-article-2",
          "headline": "Price-Change Fuel Rate Push Notifications: Why Fleet Managers Rely on Zyphuel",
          "description": "How Zyphuel's cross-checked notification engine alerts Android lock screens only when a fuel rate genuinely moves.",
          "image": "https://zyphuel.netlify.app/images/3.webp",
          "datePublished": "2026-09-05T00:00:00+05:00",
          "dateModified": "2026-09-06T00:00:00+05:00",
          "author": {
            "@type": "Organization",
            "name": "Zyphuel Telemetry Engineering"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Zyphuel"
          }
        },
        {
          "@type": "Article",
          "@id": "https://zyphuel.netlify.app/download/#app-article-3",
          "headline": "Commercial Generator Refueling & Sealed LPG Gas Cylinder Refills in Lahore",
          "description": "Eliminate power outage downtime in factories, hospitals, and corporate plazas with scheduled generator diesel refills and safety-tested LPG cylinder deliveries.",
          "image": "https://zyphuel.netlify.app/images/2.webp",
          "datePublished": "2026-09-05T00:00:00+05:00",
          "dateModified": "2026-09-06T00:00:00+05:00",
          "author": {
            "@type": "Person",
            "name": "Adil Farooq"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Zyphuel"
          }
        }
      ]
    }
  })

  const pageRef = useScrollReveal()

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index)
  }

  return (
    <div ref={pageRef} className="download-page-wrapper">
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        
        {/* Above-the-fold intro: real H1 + paragraph in the first viewport.
            The canvas hero paints no text, so without this band the page had no
            eligible Largest Contentful Paint element (Lighthouse reported NO_LCP
            and refused to score /download/ at all). */}
        <section className="download-hero-intro" aria-labelledby="download-hero-intro-heading">
          <div className="download-hero-intro-inner">
            <p className="download-hero-intro-eyebrow">
              <span className="intro-live-dot" aria-hidden="true"></span>
              {`Official Zyphuel Android App • v${APP_VERSION} • ${APP_SIZE}`}
            </p>
            <h1 id="download-hero-intro-heading" className="download-hero-intro-title">
              Zyphuel Android App: <span>Doorstep Petrol &amp; Diesel Delivery in Lahore</span>
            </h1>
            <p className="download-hero-intro-desc">
              {`Download the official Zyphuel APK and get Euro-V petrol, diesel or High-Octane 97 delivered to your car, generator or home anywhere in Lahore within 45 minutes.`}
            </p>
          </div>
        </section>

        {/* Top Hero: 3D App Mobile Experience Scroll Animation */}
        <AppHeroScrollAnimation />

        {/* Modern Glassmorphic Download Hero */}
        <section className="download-hero">
          <div className="container">
            <div className="download-hero-grid">
              
              {/* Left Column: Headline, Highlights & Actions */}
              <div className="download-hero-content" style={{ opacity: 1, visibility: 'visible' }}>
                <div className="hero-subtitle-badge">
                  <i className="fa-solid fa-mobile-screen"></i>
                  <span>{`Pakistan's #1 On-Demand Fuel App • v${APP_VERSION} (Latest Release)`}</span>
                </div>
                
                <h2 className="hero-title">
                  Download the <span>Zyphuel Fuel Delivery App</span> for Android
                </h2>
                
                <p className="hero-description">
                  Order Euro-V Super Petrol, Euro-V Diesel &amp; High-Octane 97 delivered directly to your vehicle, generator, or home across Lahore in minutes. Skip long fuel station queues, eliminate short-fueling fraud with 0.01L digital flow meters, and receive automatic price-change alerts cross-checked across five publishers.
                </p>

                {/* Primary Download CTAs */}
                <div className="download-actions" style={{ position: 'relative', zIndex: 10 }}>
                  <a
                    href="/APK/Zyphuel.apk"
                    download="Zyphuel.apk"
                    type="application/vnd.android.package-archive"
                    id="direct-apk-download-btn"
                    data-testid="direct-apk-download-btn"
                    className="btn btn-primary btn-download-main"
                    title="Download Zyphuel Android APK File Directly"
                    style={{ position: 'relative', zIndex: 10, pointerEvents: 'auto', textDecoration: 'none' }}
                  >
                    <i className="fa-brands fa-android"></i>
                    <div className="btn-download-text">
                      <span className="small-label">Download for Android • v{APP_VERSION}</span>
                      <span className="large-label">Direct APK Download ({APP_SIZE})</span>
                    </div>
                  </a>

                  <div className="badge-store-group">
                    <span className="store-badge play-store disabled" title="Google Play Store - Launch Soon">
                      <i className="fa-brands fa-google-play"></i>
                      <div className="store-badge-text">
                        <span className="small-label">Launch Soon</span>
                        <span className="large-label">Google Play</span>
                      </div>
                    </span>
                    <span
                      className="store-badge app-store disabled"
                      id="ios-coming-soon-badge"
                      data-testid="ios-coming-soon-badge"
                      title="Zyphuel iOS App - Coming Soon"
                      aria-label="Zyphuel iOS app for iPhone - coming soon"
                    >
                      <i className="fa-brands fa-apple"></i>
                      <div className="store-badge-text">
                        <span className="small-label">Coming Soon</span>
                        <span className="large-label">iOS App</span>
                      </div>
                    </span>
                  </div>
                </div>

                {/* iOS Availability Card — the iOS build ships as a direct .ipa from
                    this site. There is no App Store listing yet, so the Apple store
                    badge above stays a genuine non-clickable "Coming Soon" badge. */}
                <div className="ios-download-card" id="ios-download-card" data-testid="ios-download-card">
                  <i className="fa-brands fa-apple ios-download-card-icon" aria-hidden="true"></i>
                  <div className="ios-download-card-text">
                    <span className="ios-download-card-title">{`Zyphuel for iPhone & iPad \u2022 v${IOS_VERSION}`}</span>
                    <span className="ios-download-card-sub">{`Direct iOS build (${IOS_SIZE}) \u2022 ${IOS_MIN_OS} \u2022 App Store listing pending`}</span>
                  </div>
                  <a
                    href={IOS_DOWNLOAD_URL}
                    download={IOS_FILENAME}
                    type="application/octet-stream"
                    id="direct-ipa-download-btn"
                    data-testid="direct-ipa-download-btn"
                    className="ios-download-btn"
                    title="Download the Zyphuel iOS .ipa build directly"
                  >
                    <i className="fa-brands fa-apple"></i>
                    <span>Download iOS</span>
                  </a>
                </div>
                <p className="ios-download-note">
                  Apple does not install .ipa files straight from a browser — open the downloaded build in Xcode,
                  AltStore or Sideloadly on a Mac/PC. App Store release is coming soon.
                </p>

                {/* Trust Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', marginTop: '4px', marginBottom: '22px', fontSize: '0.82rem', color: '#475569' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#16a34a', fontWeight: 600 }}>
                    <i className="fa-solid fa-shield-halved"></i> 100% Virus-Free &amp; Verified APK
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#0369a1', fontWeight: 600 }}>
                    <i className="fa-solid fa-bolt"></i> Instant Direct Install
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#475569', fontWeight: 600 }}>
                    <i className="fa-solid fa-truck-fast"></i> 45-Min Lahore SLA
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#059669', fontWeight: 600 }}>
                    <i className="fa-solid fa-wallet"></i> COD &amp; Online Payments
                  </span>
                </div>

                {/* QR Code Scanner Card */}
                <div className="qr-scanner-box">
                  <div className="qr-svg-container">
                    <img loading="lazy" decoding="async"
                      src="/images/Qr-code.webp"
                      alt="Scan QR Code to Download Zyphuel Mobile Application for Fuel Suppliers"
                      title="Zyphuel Mobile App Download QR Code"
                      className="qr-code-img"
                      width="160"
                      height="160"
                    />
                  </div>
                  <div className="qr-info">
                    <h2>{`Scan QR to Install v${APP_VERSION}`}</h2>
                    <p>Scan with your smartphone camera to download the Android APK installer directly to your mobile device.</p>
                  </div>
                </div>

                {/* Metadata Pills */}
                <div className="app-meta-tags">
                  <span className="version-meta-highlight">
                    <i className="fa-solid fa-code-branch"></i> <strong>Version:</strong> v{APP_VERSION} <span className="version-tag-badge">Build {BUILD_NUMBER}</span>
                  </span>
                  <span className="separator">•</span>
                  <span><strong>Size:</strong> {APP_SIZE}</span>
                  <span className="separator">•</span>
                  <span><strong>Updated:</strong> {RELEASE_DATE}</span>
                  <span className="separator">•</span>
                  <span><strong>Min Android:</strong> {MIN_ANDROID}</span>
                </div>
              </div>

              {/* Right Column: 3D Phone Mockup Display */}
              <div className="download-hero-visual fade-in-up">
                <div className="phone-mockup-container" itemScope itemType="https://schema.org/MobileApplication">
                  
                  {/* Slide Label Badge mapped from screenshot headlines */}
                  <div className="mockup-active-badge">
                    <span className="badge-num">{currentSlide + 1} / {slides.length}</span>
                    <span className="badge-text">{slides[currentSlide].title}</span>
                  </div>

                  <div className="phone-mockup-device">
                    <div className="phone-speaker"></div>
                    <div className="phone-camera-notch"></div>
                    <div className="phone-button power"></div>
                    <div className="phone-button volume-up"></div>
                    <div className="phone-button volume-down"></div>
                    
                    {/* Screen Frame Container */}
                    <div className="phone-mockup-screen">
                      
                      {/* Screen Slider Showcase */}
                      <div className="phone-slider-container">
                        {slides.map((slide, idx) => (
                          <div key={idx} className={`phone-slide ${currentSlide === idx ? 'active' : ''}`}>
                            <img decoding="async"
                              src={slide.img}
                              alt={`Zyphuel Mobile Application for Fuel Suppliers - ${slide.title}`}
                              title={`Zyphuel App Feature - ${slide.title}`}
                              className="phone-slide-img"
                              width="280"
                              height="560"
                              loading={idx === 0 ? "eager" : "lazy"}
                              itemProp="screenshot"
                            />
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* Slide Dots below phone frame */}
                  <div className="phone-slider-dots-outside">
                    {slides.map((_, idx) => (
                      <span
                        key={idx}
                        className={`phone-slider-dot ${currentSlide === idx ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(idx)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Show slide ${idx + 1}`}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setCurrentSlide(idx) } }}
                      ></span>
                    ))}
                  </div>

                  {/* Ambient Background Glow Effects */}
                  <div className="glow-circle primary"></div>
                  <div className="glow-circle secondary"></div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Key Benefits Metrics Banner */}
        <section className="download-benefits-banner">
          <div className="container">
            <div className="benefits-metrics-grid fade-in-up">
              <div className="benefit-metric-card">
                <div className="metric-icon"><i className="fa-solid fa-clock-rotate-left"></i></div>
                <div className="metric-value">45+ Mins</div>
                <div className="metric-label">Saved Per Refueling Trip</div>
              </div>
              <div className="benefit-metric-card">
                <div className="metric-icon"><i className="fa-solid fa-gauge-high"></i></div>
                <div className="metric-value">99.99%</div>
                <div className="metric-label">Calibrated Volumetric Accuracy</div>
              </div>
              <div className="benefit-metric-card">
                <div className="metric-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div className="metric-value">0% Fraud</div>
                <div className="metric-label">Zero Short-Fueling Guarantee</div>
              </div>
              <div className="benefit-metric-card">
                <div className="metric-icon"><i className="fa-solid fa-bell"></i></div>
                <div className="metric-value">Live</div>
                <div className="metric-label">OGRA Market Price Push Alerts</div>
              </div>
              <div className="benefit-metric-card">
                <div className="metric-icon"><i className="fa-solid fa-map-location-dot"></i></div>
                <div className="metric-value">100%</div>
                <div className="metric-label">Lahore Citywide Sector Coverage</div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="how-it-works-section section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <div className="version-header-badge">
                <i className="fa-solid fa-route"></i> Streamlined Workflow
              </div>
              <h2 className="section-title">How the Zyphuel App Works</h2>
              <p className="section-subtitle">Order certified Euro-V fuel directly to your parked vehicle or standby generator in 4 simple steps.</p>
            </div>

            <div className="how-steps-grid">
              <div className="how-step-card fade-in-up">
                <div className="how-step-header">
                  <div className="how-step-badge">01</div>
                  <div className="how-step-icon"><i className="fa-solid fa-gas-pump"></i></div>
                </div>
                <h3>Choose Fuel &amp; Quantity</h3>
                <p>Select your required fuel: Super Euro-V Petrol, High-Octane 97, Euro-V Diesel, or LPG Gas Cylinders. Choose any volume from 5 Litres up to 15 Litres maximum.</p>
                <div className="how-step-meta">
                  <i className="fa-solid fa-circle-check"></i> COD available for 5 to 10L
                </div>
              </div>

              <div className="how-step-card fade-in-up" style={{ transitionDelay: '0.1s' }}>
                <div className="how-step-header">
                  <div className="how-step-badge">02</div>
                  <div className="how-step-icon"><i className="fa-solid fa-location-crosshairs"></i></div>
                </div>
                <h3>Auto-Pin Your GPS Location</h3>
                <p>The app automatically detects your exact GPS coordinates in Lahore (Gulberg, DHA 1–9, Johar Town, Bahria Town, Green Town, etc.) or allows custom pin adjustments.</p>
                <div className="how-step-meta">
                  <i className="fa-solid fa-circle-check"></i> Instant sector resolution
                </div>
              </div>

              <div className="how-step-card fade-in-up" style={{ transitionDelay: '0.2s' }}>
                <div className="how-step-header">
                  <div className="how-step-badge">03</div>
                  <div className="how-step-icon"><i className="fa-solid fa-satellite-dish"></i></div>
                </div>
                <h3>Live Micro-Refueler Tracking</h3>
                <p>Watch your assigned micro-tanker bowser approach on the interactive map with real-time GPS telemetry, driver contact details, and live delivery progress updates.</p>
                <div className="how-step-meta">
                  <i className="fa-solid fa-circle-check"></i> Average 45-min arrival time
                </div>
              </div>

              <div className="how-step-card fade-in-up" style={{ transitionDelay: '0.3s' }}>
                <div className="how-step-header">
                  <div className="how-step-badge">04</div>
                  <div className="how-step-icon"><i className="fa-solid fa-receipt"></i></div>
                </div>
                <h3>Calibrated Metering &amp; Receipt</h3>
                <p>HAZMAT-certified operators refuel your tank using calibrated digital flow meters. Watch exact litres stream live on your phone and receive a verified digital invoice.</p>
                <div className="how-step-meta">
                  <i className="fa-solid fa-circle-check"></i> 100% volumetric transparency
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 Interactive Scroll Animation: Smart App Telemetry Ecosystem */}
        <AppSection3ScrollAnimation />

        {/* Why Choose Us Section */}
        <section id="why-choose-us" className="why-choose-section section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <div className="version-header-badge">
                <i className="fa-solid fa-award"></i> The Zyphuel Advantage
              </div>
              <h2 className="section-title">Why Choose the Zyphuel Mobile App?</h2>
              <p className="section-subtitle">Say goodbye to petrol station congestion, meter manipulation, and dangerous open jerry-can transportation.</p>
            </div>

            <div className="why-choose-grid">
              <div className="why-card fade-in-up">
                <div className="why-card-icon"><i className="fa-solid fa-calculator"></i></div>
                <h3>Zero Short-Fueling Guarantee</h3>
                <p>Conventional retail pumps in Pakistan frequently suffer from mechanical meter wear or tampering. Zyphuel uses positive-displacement flow meters with 0.01L digital precision.</p>
                <ul className="why-card-feature-list">
                  <li><i className="fa-solid fa-check"></i> 0.01-Litre optical pulse encoders</li>
                  <li><i className="fa-solid fa-check"></i> Live Bluetooth meter sync to your phone</li>
                  <li><i className="fa-solid fa-check"></i> Cryptographically signed digital receipts</li>
                </ul>
              </div>

              <div className="why-card fade-in-up" style={{ transitionDelay: '0.1s' }}>
                <div className="why-card-icon"><i className="fa-solid fa-droplet"></i></div>
                <h3>100% Pure Euro-V Terminal Fuel</h3>
                <p>Direct from certified petroleum storage terminals into our double-walled bowsers. Zero middle-man dilution, zero water contamination, and certified fuel density testing.</p>
                <ul className="why-card-feature-list">
                  <li><i className="fa-solid fa-check"></i> Super Euro-V Petrol (92 Octane)</li>
                  <li><i className="fa-solid fa-check"></i> High-Octane 97 (HOBC) for luxury vehicles</li>
                  <li><i className="fa-solid fa-check"></i> Low-Sulfur Hi-Cetane Euro-V Diesel</li>
                </ul>
              </div>

              <div className="why-card fade-in-up" style={{ transitionDelay: '0.2s' }}>
                <div className="why-card-icon"><i className="fa-solid fa-bell"></i></div>
                <h3>Market Price Change Alerts</h3>
                <p>Stay ahead of Pakistan's daily OGRA fuel pricing. Our background service cross-checks five independent publishers and alerts you only when a rate genuinely moves.</p>
                <ul className="why-card-feature-list">
                  <li><i className="fa-solid fa-check"></i> Alerts only when a rate actually moves</li>
                  <li><i className="fa-solid fa-check"></i> Consensus median across five publishers</li>
                  <li><i className="fa-solid fa-check"></i> Official ex-depot transparency</li>
                </ul>
              </div>

              <div className="why-card fade-in-up" style={{ transitionDelay: '0.3s' }}>
                <div className="why-card-icon"><i className="fa-solid fa-hourglass-half"></i></div>
                <h3>Save 45+ Minutes Per Fueling Trip</h3>
                <p>Eliminate unnecessary round trips to petrol pumps, standing in gridlocked queues during peak hours, and navigating congested Lahore city traffic.</p>
                <ul className="why-card-feature-list">
                  <li><i className="fa-solid fa-check"></i> Refuel parked at your residence while you sleep</li>
                  <li><i className="fa-solid fa-check"></i> Refuel at corporate office parking lots</li>
                  <li><i className="fa-solid fa-check"></i> Zero engine idling fuel waste in lines</li>
                </ul>
              </div>

              <div className="why-card fade-in-up" style={{ transitionDelay: '0.4s' }}>
                <div className="why-card-icon"><i className="fa-solid fa-shield-virus"></i></div>
                <h3>NFPA 30A &amp; HAZMAT Safety Standards</h3>
                <p>Transporting loose fuel in unapproved plastic bottles or cans is hazardous and illegal. Our purpose-built micro-tankers operate under international safety protocols.</p>
                <ul className="why-card-feature-list">
                  <li><i className="fa-solid fa-check"></i> Static grounding cables &amp; anti-spark nozzles</li>
                  <li><i className="fa-solid fa-check"></i> Automatic emergency vapor shut-off valves</li>
                  <li><i className="fa-solid fa-check"></i> HAZMAT-certified and trained operators</li>
                </ul>
              </div>

              <div className="why-card fade-in-up" style={{ transitionDelay: '0.5s' }}>
                <div className="why-card-icon"><i className="fa-solid fa-wallet"></i></div>
                <h3>Flexible Payment &amp; B2B Fleet Invoicing</h3>
                <p>From individual household COD deliveries to multi-vehicle corporate accounts, Zyphuel provides frictionless financial management.</p>
                <ul className="why-card-feature-list">
                  <li><i className="fa-solid fa-check"></i> Cash on Delivery (5L–10L) &amp; Online Payments (JazzCash, Easypaisa, NayaPay)</li>
                  <li><i className="fa-solid fa-check"></i> Biometric 1-tap checkout (Fingerprint/Face)</li>
                  <li><i className="fa-solid fa-check"></i> 15/30-day consolidated corporate credit lines</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How It Can Help Section */}
        <section id="how-it-helps" className="how-it-helps-section section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <div className="version-header-badge">
                <i className="fa-solid fa-hand-holding-heart"></i> Tailored Solutions
              </div>
              <h2 className="section-title">How the Zyphuel App Helps You</h2>
              <p className="section-subtitle">Dedicated on-demand fueling solutions designed for everyday drivers, generator owners, and enterprise fleets.</p>
            </div>

            <div className="help-use-cases-grid">
              <div className="help-use-case-card fade-in-up">
                <span className="help-card-tag">Personal Mobility</span>
                <h3>Daily Drivers &amp; Commuters</h3>
                <p>Never worry about an empty fuel needle on your morning commute. Schedule a doorstep refuel at night and start your day with a full tank without visiting a crowded petrol pump.</p>
                <ul className="help-card-perks">
                  <li><i className="fa-solid fa-check"></i> Refuel parked at your porch or carport</li>
                  <li><i className="fa-solid fa-check"></i> Biometric fingerprint order confirmation</li>
                  <li><i className="fa-solid fa-check"></i> Cash on Delivery (5L–10L) &amp; QR mobile wallets (JazzCash, Easypaisa, NayaPay)</li>
                </ul>
              </div>

              <div className="help-use-case-card fade-in-up" style={{ transitionDelay: '0.1s' }}>
                <span className="help-card-tag">Power Continuity</span>
                <h3>Standby Generator Owners</h3>
                <p>Avoid emergency blackouts during unexpected Lahore load-shedding. Our micro-tankers pump clean Euro-V diesel directly into rooftop or basement generator tanks using 50-meter high-reach delivery hoses.</p>
                <ul className="help-card-perks">
                  <li><i className="fa-solid fa-check"></i> Essential for clinics, software houses &amp; homes</li>
                  <li><i className="fa-solid fa-check"></i> Scheduled weekly/monthly automated replenishment</li>
                  <li><i className="fa-solid fa-check"></i> Eliminates dangerous loose jerry-can carrying</li>
                </ul>
              </div>

              <div className="help-use-case-card fade-in-up" style={{ transitionDelay: '0.2s' }}>
                <span className="help-card-tag">Roadside Rescue</span>
                <h3>Emergency Refueling</h3>
                <p>Stranded on Lahore Ring Road, Canal Bank Road, or downtown traffic with an empty fuel tank? Share your live location via the app for express 45-minute emergency roadside dispatch.</p>
                <ul className="help-card-perks">
                  <li><i className="fa-solid fa-check"></i> Rapid 45-minute response in covered areas</li>
                  <li><i className="fa-solid fa-check"></i> Safety perimeter cones &amp; fire protection</li>
                  <li><i className="fa-solid fa-check"></i> 24/7 emergency dispatch helpline support</li>
                </ul>
              </div>

              <div className="help-use-case-card fade-in-up" style={{ transitionDelay: '0.3s' }}>
                <span className="help-card-tag">Commercial Fleets</span>
                <h3>Fleet Yards &amp; Logistics Hubs</h3>
                <p>Consolidate refueling for delivery vans, courier trucks, and corporate transport during off-hours. Eliminate driver petty cash theft, mileage fraud, and fake manual receipts.</p>
                <ul className="help-card-perks">
                  <li><i className="fa-solid fa-check"></i> Shift-downtime yard refueling</li>
                  <li><i className="fa-solid fa-check"></i> Digital consumption telemetry &amp; RFID tracking</li>
                  <li><i className="fa-solid fa-check"></i> Consolidated monthly billing statements</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Version Release Notes & Changelog Section */}
        <section className="app-changelog-section section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <div className="version-header-badge">
                <i className="fa-solid fa-code-branch"></i> Release History
              </div>
              <h2 className="section-title">What's New in Version {APP_VERSION}</h2>
              <p className="section-subtitle">Key enhancements, stability updates, and feature upgrades introduced in our latest release ({RELEASE_DATE}).</p>
            </div>

            <div className="changelog-grid fade-in-up">
              {CHANGELOG.map((release, idx) => (
                <div key={idx} className={`changelog-card ${idx === 0 ? 'featured' : ''}`}>
                  <div className="changelog-card-header">
                    <div className="changelog-version-tag">
                      <i className="fa-solid fa-tag"></i> Version {release.version}
                    </div>
                    <span className="changelog-date">{release.date}</span>
                    {idx === 0 && <span className="changelog-badge-latest">Current Release</span>}
                  </div>
                  <h3 className="changelog-title">{release.title}</h3>
                  <ul className="changelog-features-list">
                    {release.features.map((feat, fIdx) => (
                      <li key={fIdx}>
                        <i className="fa-solid fa-circle-check"></i>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Installation Steps Section */}
        <section className="installation-steps section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <h2 className="section-title">How to Install</h2>
              <p className="section-subtitle">Follow these quick, easy steps to get Zyphuel v{APP_VERSION} set up on your Android device.</p>
            </div>

            <div className="steps-timeline">
              <div className="step-timeline-item fade-in-up">
                <div className="step-num">01</div>
                <div className="step-content">
                  <h3>Download the Installation File</h3>
                  <p>Click the <a href="/APK/Zyphuel.apk" download="Zyphuel.apk" type="application/vnd.android.package-archive" style={{ color: '#0369a1', fontWeight: 700 }}>Direct APK Download</a> button above or scan our QR Code. Save the `Zyphuel.apk` (v{APP_VERSION}) file ({APP_SIZE}) to your mobile storage folder.</p>
                </div>
              </div>

              <div className="step-timeline-item fade-in-up" style={{ transitionDelay: '0.1s' }}>
                <div className="step-num">02</div>
                <div className="step-content">
                  <h3>Enable Unknown Sources</h3>
                  <p>Open your phone settings, go to <strong>Security / Privacy</strong>, and toggle on <strong>"Install from Unknown Sources"</strong> for your web browser or file manager (if prompted).</p>
                </div>
              </div>

              <div className="step-timeline-item fade-in-up" style={{ transitionDelay: '0.2s' }}>
                <div className="step-num">03</div>
                <div className="step-content">
                  <h3>Run the Installer</h3>
                  <p>Open your file explorer, locate the downloaded `Zyphuel.apk`, click it, and press <strong>"Install"</strong>. The system will finalize the installation in seconds.</p>
                </div>
              </div>

              <div className="step-timeline-item fade-in-up" style={{ transitionDelay: '0.3s' }}>
                <div className="step-num">04</div>
                <div className="step-content">
                  <h3>Verify &amp; Start Ordering</h3>
                  <p>Launch the Zyphuel App, allow location &amp; notification permissions, and start ordering premium fuel on-demand!</p>
                </div>
              </div>
            </div>
                      </div>
                    </section>

                    {/* How to Use the App — Step by Step */}
                    <section className="section-padding" style={{ backgroundColor: '#f8fafc' }}>
                      <div className="container">
                        <AppGuide installComplete />
                      </div>
                    </section>

                    {/* App Technical Specifications Section */}
                    <section id="tech-specs" className="app-specs-section section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <div className="version-header-badge" style={{ background: 'rgba(14, 165, 233, 0.2)', color: '#38bdf8' }}>
                <i className="fa-solid fa-server"></i> Technical Architecture
              </div>
              <h2 className="section-title">Application Technical Specifications</h2>
              <p className="section-subtitle">Native Android architecture engineered for low-latency IoT flow-meter synchronization and background price alerts.</p>
            </div>

            <div className="specs-grid-layout fade-in-up">
              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-solid fa-code-branch"></i></div>
                <div className="spec-item-content">
                  <h3>Application Version</h3>
                  <div className="spec-value">v{APP_VERSION} (Build {BUILD_NUMBER} • Production)</div>
                  <div className="spec-subtext">Updated {RELEASE_DATE}</div>
                </div>
              </div>

              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-solid fa-box-archive"></i></div>
                <div className="spec-item-content">
                  <h3>Package File Size</h3>
                  <div className="spec-value">{APP_SIZE} (Universal APK)</div>
                  <div className="spec-subtext">Optimized ProGuard release build</div>
                </div>
              </div>

              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-brands fa-android"></i></div>
                <div className="spec-item-content">
                  <h3>Minimum OS Requirement</h3>
                  <div className="spec-value">{MIN_ANDROID}</div>
                  <div className="spec-subtext">Targeting Android 16 (API 36)</div>
                </div>
              </div>

              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-solid fa-microchip"></i></div>
                <div className="spec-item-content">
                  <h3>Supported Architectures</h3>
                  <div className="spec-value">arm64-v8a, armeabi-v7a, x86_64</div>
                  <div className="spec-subtext">Universal multi-ABI support</div>
                </div>
              </div>

              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-solid fa-fingerprint"></i></div>
                <div className="spec-item-content">
                  <h3>Security &amp; Biometrics</h3>
                  <div className="spec-value">BiometricPrompt API (v2)</div>
                  <div className="spec-subtext">Encrypted Room &amp; DataStore storage</div>
                </div>
              </div>

              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-solid fa-satellite"></i></div>
                <div className="spec-item-content">
                  <h3>Telemetry &amp; Notifications</h3>
                  <div className="spec-value">FCM + Foreground GPS Daemon</div>
                  <div className="spec-subtext">Cross-checked live rate sync</div>
                </div>
              </div>

              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div className="spec-item-content">
                  <h3>Digital Signature &amp; Integrity</h3>
                  <div className="spec-value">APK Signature Scheme v3</div>
                  <div className="spec-subtext">Digitally signed &amp; verified clean</div>
                </div>
              </div>

              <div className="spec-item-box">
                <div className="spec-item-icon"><i className="fa-solid fa-user-gear"></i></div>
                <div className="spec-item-content">
                  <h3>Developer &amp; Publisher</h3>
                  <div className="spec-value">Zyphuel Technologies</div>
                  <div className="spec-subtext">Founder: Muhammad Daniyal</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Android OS Compatibility & Performance Matrix */}
        <section className="section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div className="section-header fade-in-up" style={{ textAlign: 'center', marginBottom: '36px' }}>
              <span className="section-eyebrow" style={{ color: 'var(--brand-petrol)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.5px' }}>
                System Architecture &amp; Hardware Support
              </span>
              <h2 className="section-title">Android OS Compatibility &amp; Performance Matrix</h2>
              <p className="section-subtitle" style={{ maxWidth: '780px', margin: '0 auto' }}>
                Zyphuel APK v{APP_VERSION} is optimized for Android devices from Android 7.0 (Nougat) through Android 16, ensuring rapid GPS resolution and low background battery consumption.
              </p>
            </div>

            <div className="fade-in-up" style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', marginBottom: '36px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #cbd5e1' }}>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Android Version</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>API Level</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Biometrics &amp; Security</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Location Resolution</th>
                    <th style={{ padding: '14px 18px', fontWeight: 700, color: '#0f172a' }}>Performance Rating</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Android 7.0 - 7.1 (Nougat)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>API 24 - 25</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>FingerprintManager fallback</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Standard Fused Location (&lt;12m)</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 600 }}>Supported (Baseline)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Android 8.0 - 8.1 (Oreo)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>API 26 - 27</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>FingerprintManager fallback</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Standard Fused Location (&lt;10m)</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 600 }}>Supported (Optimized)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Android 9 - 10 (Pie / Q)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>API 28 - 29</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>BiometricPrompt API v1</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>GNSS Raw Measurements (&lt;8m)</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 600 }}>High Performance</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Android 11 - 12 (R / S)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>API 30 - 32</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Class 3 Strong Biometrics</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Dual-Frequency GNSS (&lt;5m)</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 600 }}>Excellent (60 FPS)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Android 13 - 14 (Tiramisu / UpsideDown)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>API 33 - 34</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Keystore Hardware Enclave</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Precise Lahore Polygon Bounds (&lt;3m)</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Optimal (90-120 FPS)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Android 15 (Vanilla Ice Cream)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>API 35</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Private Space &amp; Edge-to-Edge</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Carrier-Assisted Sub-Meter GNSS</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Next-Gen Ready</td>
                  </tr>
                  <tr style={{ background: '#f8fafc' }}>
                    <td style={{ padding: '14px 18px', fontWeight: 600, color: '#0f172a' }}>Android 16 (Baklava)</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>API 36</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Keystore Hardware Enclave</td>
                    <td style={{ padding: '14px 18px', color: '#475569' }}>Precise Lahore Polygon Bounds (&lt;3m)</td>
                    <td style={{ padding: '14px 18px', color: '#10b981', fontWeight: 700 }}>Target SDK &amp; Ready</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Feature Comparison: Native Android App vs Web Portal */}
            <div className="fade-in-up">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px', textAlign: 'center' }}>
                Feature Comparison: Official Android APK vs. Web Ordering
              </h3>
              <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                  <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '2px solid #cbd5e1' }}>
                      <th style={{ padding: '12px 18px', fontWeight: 700, color: '#0f172a' }}>Capability / Feature</th>
                      <th style={{ padding: '12px 18px', fontWeight: 700, color: '#0369a1' }}>Zyphuel Android APK (v{APP_VERSION})</th>
                      <th style={{ padding: '12px 18px', fontWeight: 700, color: '#475569' }}>Web Portal (Browser)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                      <td style={{ padding: '12px 18px', fontWeight: 600, color: '#0f172a' }}>Lock Screen Price Change Push Alerts</td>
                      <td style={{ padding: '12px 18px', color: '#10b981', fontWeight: 700 }}><i className="fa-solid fa-check"></i> Automated Native Daemon</td>
                      <td style={{ padding: '12px 18px', color: '#94a3b8' }}><i className="fa-solid fa-xmark"></i> Not Available</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                      <td style={{ padding: '12px 18px', fontWeight: 600, color: '#0f172a' }}>Biometric 1-Tap Checkout</td>
                      <td style={{ padding: '12px 18px', color: '#10b981', fontWeight: 700 }}><i className="fa-solid fa-check"></i> Fingerprint &amp; Face Unlock</td>
                      <td style={{ padding: '12px 18px', color: '#94a3b8' }}><i className="fa-solid fa-xmark"></i> WebAuthn Dependent</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff' }}>
                      <td style={{ padding: '12px 18px', fontWeight: 600, color: '#0f172a' }}>Micro-Refueler Live GPS Tracking</td>
                      <td style={{ padding: '12px 18px', color: '#10b981', fontWeight: 700 }}><i className="fa-solid fa-check"></i> Real-Time Vector Radar (0.5s updates)</td>
                      <td style={{ padding: '12px 18px', color: '#475569' }}>HTTP Polling (5s interval)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                      <td style={{ padding: '12px 18px', fontWeight: 600, color: '#0f172a' }}>Offline Address &amp; Sector Caching</td>
                      <td style={{ padding: '12px 18px', color: '#10b981', fontWeight: 700 }}><i className="fa-solid fa-check"></i> Local Room SQLite Storage</td>
                      <td style={{ padding: '12px 18px', color: '#94a3b8' }}><i className="fa-solid fa-xmark"></i> Requires Active Session</td>
                    </tr>
                    <tr style={{ background: '#ffffff' }}>
                      <td style={{ padding: '12px 18px', fontWeight: 600, color: '#0f172a' }}>45-Minute Delivery SLA &amp; Standard Delivery Fee</td>
                      <td style={{ padding: '12px 18px', color: '#10b981', fontWeight: 700 }}><i className="fa-solid fa-check"></i> Guaranteed Across Lahore</td>
                      <td style={{ padding: '12px 18px', color: '#10b981', fontWeight: 700 }}><i className="fa-solid fa-check"></i> Guaranteed Across Lahore</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Page-specific depth: verified build facts, install steps and troubleshooting.
            Rendered into the prerendered HTML so a crawler gets it without JS. */}
        <PageDeepDive {...DOWNLOAD_DEEP_DIVE} />

        {/* =========================================================================
            App Insights & Guides (3 SEO Articles with Left-to-Right Animations)
           ========================================================================= */}
        <section className="app-articles-section">
          <div className="container">
            <div className="section-header fade-in-up">
              <div className="version-header-badge">
                <i className="fa-solid fa-newspaper"></i> Official App Guides &amp; Insights
              </div>
              <h2 className="section-title">In-Depth Guides: Mastering the Zyphuel Mobile App</h2>
              <p className="section-subtitle">
                Guides on on-demand fueling telemetry, cross-checked market price alerts, and enterprise fleet management.
              </p>
            </div>

            <div className="app-articles-grid">
              {appArticles.map((article, idx) => (
                <article key={article.id} className="app-article-card" itemScope itemType="https://schema.org/Article">
                  <div>
                    <div className="app-article-header">
                      <span className="app-article-badge">
                        <i className={article.badgeIcon}></i> {article.badge}
                      </span>
                      <div className="app-article-meta">
                        <span><i className="fa-regular fa-clock"></i> {article.readTime}</span>
                        <span>•</span>
                        <span>{article.date}</span>
                      </div>
                    </div>

                    <h3 className="app-article-title" itemProp="headline">
                      {article.title}
                    </h3>

                    <div className="app-article-body" itemProp="articleBody">
                      <p style={{ fontWeight: '600', color: '#1e293b', marginBottom: '14px' }}>
                        {article.summary}
                      </p>
                      {article.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="app-article-author">
                      <i className={article.authorIcon}></i>
                      <span>By <strong itemProp="author">{article.author}</strong></span>
                    </div>

                    <div className="app-article-tags">
                      {article.tags.map((tag) => (
                        <span key={tag} className="app-article-tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="download-faqs section-padding">
          <div className="container">
            <div className="section-header fade-in-up">
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-subtitle">Got questions about downloading or using the Zyphuel App? We've got answers.</p>
            </div>

            <div className="faq-accordion-container fade-in-up">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index
                return (
                  <div key={index} className={`faq-accordion-item ${isOpen ? 'active' : ''}`}>
                    <button className="faq-trigger" onClick={() => toggleFaq(index)} aria-expanded={isOpen} aria-controls={`faq-answer-${index}`}>
                      <span className="faq-question-text">{faq.question}</span>
                      <span className="faq-chevron">
                        <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-plus'}`}></i>
                      </span>
                    </button>
                    <div id={`faq-answer-${index}`} className="faq-answer-panel" style={{ maxHeight: isOpen ? '250px' : '0' }}>
                      <div className="faq-answer-content">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Order Web Alternative CTA */}
        <section className="section-padding" style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color, #e2e8f0)', textAlign: 'center' }}>
          <div className="container">
            <h2 className="section-title">Prefer Ordering Directly via Web?</h2>
            <p className="section-subtitle" style={{ maxWidth: '640px', margin: '0 auto 28px auto' }}>
              No app required! You can place on-demand doorstep fuel deliveries directly through our website with live pricing and digital flow-meter verification.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/order/" className="btn btn-primary btn-lg">
                <i className="fa-solid fa-cart-shopping"></i> Order Fuel Online
              </Link>
              <Link to="/services/" className="btn btn-secondary btn-lg">
                <i className="fa-solid fa-truck-droplet"></i> Explore Services &amp; Rates
              </Link>
              <Link to="/contact/" className="btn btn-ghost btn-lg">
                <i className="fa-solid fa-headset"></i> Contact Support
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
