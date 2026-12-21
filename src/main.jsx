import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { initOrderGuardPlugin } from './plugins/zyphuelOrderGuard'
import { initAnalytics, captureOrderCtaClick, captureWhatsappClick, capturePhoneClick } from './analytics/posthog'

const rootElement = document.getElementById('root')

if (rootElement && rootElement.hasChildNodes()) {
  try {
    ReactDOM.hydrateRoot(
      rootElement,
      <React.StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </React.StrictMode>,
      {
        onRecoverableError(error, errorInfo) {
          if (import.meta.env.DEV) {
            console.warn('[Zyphuel Hydration Recoverable]:', error, errorInfo)
          }
        }
      }
    )
  } catch (err) {
    console.warn('[Zyphuel] Hydration fallback to client render:', err)
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </React.StrictMode>
    )
  }
} else if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}

// Run Order Guard Plugin after React initialization
initOrderGuardPlugin()

// Boot the consent-gated PostHog client (inert without VITE_POSTHOG_PROJECT_TOKEN/HOST)
initAnalytics()

// Global, privacy-safe attribution for every CTA that navigates to /order/.
// Covers Header, Hero, Services, Blog, Footer and any future link without
// requiring per-component instrumentation. Fires order_cta_click with the
// source page, CTA location, CTA text, destination URL and any town prefill.
function setupOrderCtaTracking() {
  if (typeof document === 'undefined') return
  document.addEventListener('click', (event) => {
    const target = event.target && event.target.closest ? event.target.closest('a') : null
    if (!target) return
    const href = target.getAttribute('href') || ''
    if (!/\/order(\/|\?|#|$)/i.test(href)) return
    // Build a normalised destination path (no origin, no query).
    let destinationUrl = '/order/'
    let townPrefill = ''
    try {
      const url = new URL(href, window.location.origin)
      destinationUrl = url.pathname || '/order/'
      townPrefill = url.searchParams.get('town') || ''
    } catch {
      destinationUrl = href.split('?')[0] || '/order/'
    }
    // Infer CTA location from the nearest landmark or explicit data attribute.
    let ctaLocation = target.getAttribute('data-cta-location') || ''
    if (!ctaLocation) {
      const landmark = target.closest('header, footer, nav, main, section, article, aside')
      const landmarkTag = landmark ? landmark.tagName.toLowerCase() : ''
      const landmarkId = landmark && landmark.id ? landmark.id.toLowerCase() : ''
      const landmarkClass = landmark && landmark.className ? String(landmark.className).toLowerCase() : ''
      if (landmarkTag === 'header' || landmarkTag === 'nav') ctaLocation = 'header'
      else if (landmarkTag === 'footer') ctaLocation = 'footer'
      else if (landmarkId.includes('hero') || landmarkClass.includes('hero')) ctaLocation = 'hero'
      else if (landmarkId.includes('service') || landmarkClass.includes('service')) ctaLocation = 'services'
      else if (landmarkId.includes('blog') || landmarkClass.includes('blog')) ctaLocation = 'blog'
      else ctaLocation = 'other'
    }
    const ctaText = (target.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80)
    try {
      captureOrderCtaClick({
        source_page: window.location.pathname || '/',
        cta_location: ctaLocation,
        cta_text: ctaText,
        destination_url: destinationUrl,
        town_prefill: townPrefill,
      })
    } catch {
      /* never break navigation */
    }
  }, true)
}
setupOrderCtaTracking()

// Global, privacy-safe attribution for WhatsApp and phone links.
function setupContactLinkTracking() {
  if (typeof document === 'undefined') return
  document.addEventListener('click', (event) => {
    const target = event.target && event.target.closest ? event.target.closest('a') : null
    if (!target) return
    const href = target.getAttribute('href') || ''
    const lower = href.toLowerCase()
    const isWhatsapp = lower.includes('wa.me') || lower.includes('whatsapp.com') || lower.includes('api.whatsapp')
    const isPhone = lower.startsWith('tel:')
    if (!isWhatsapp && !isPhone) return
    const ctaLocation = target.getAttribute('data-cta-location') || 'other'
    const payload = {
      source_page: window.location.pathname || '/',
      cta_location: ['header', 'hero', 'footer', 'order_page', 'contact_page', 'other'].includes(ctaLocation) ? ctaLocation : 'other',
      destination_url: isPhone ? 'tel:' : (href.split('?')[0] || '/'),
    }
    try {
      if (isWhatsapp) captureWhatsappClick(payload)
      else capturePhoneClick(payload)
    } catch {
      /* never break navigation */
    }
  }, true)
}
setupContactLinkTracking()
