import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import AppGuide from './components/AppGuide'
import InterestModal from './components/InterestModal'
import AnalyticsConsent from './components/AnalyticsConsent'
import ToastContainer from './components/Toast'
import { ToastProvider } from './context/ToastContext'
import { FuelPriceProvider } from './context/FuelPriceContext'
import HomePage from './pages/HomePage'

// Route-level code splitting: only the landing route ships in the entry chunk.
// Every other page is fetched on demand, which keeps the critical JS bundle small
// for first paint. Prerendered HTML for all pages is produced by the streaming SSR
// renderer (see src/entry-server.jsx), so no crawler ever sees an empty shell.
//
// HomePage was briefly made lazy to keep the `articles-data` chunk off other routes.
// That did not work: the chunk also carries modules that /download/ and /services/ do
// import, so the transfer stayed and the page gained an extra request. Reverted.
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const OrderPage = lazy(() => import('./pages/OrderPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsOfUsePage = lazy(() => import('./pages/TermsOfUsePage'))
const DownloadPage = lazy(() => import('./pages/DownloadPage'))
const BlogListPage = lazy(() => import('./pages/BlogListPage'))
const BlogArticlePage = lazy(() => import('./pages/BlogArticlePage'))
const ArticleSubArticlePage = lazy(() => import('./pages/ArticleSubArticlePage'))
// Commercial service landing pages. Each one answers a single service intent that
// used to land on the homepage or /services/ (see src/data/seoServicePages.js).
const FuelServiceLandingPage = lazy(() => import('./pages/FuelServiceLandingPage'))
const GlobalGuidesPage = lazy(() => import('./pages/GlobalGuidesPage'))
const CountryGuidePage = lazy(() => import('./pages/CountryGuidePage'))
const CountrySubPage = lazy(() => import('./pages/CountrySubPage'))
const CountryBlogPage = lazy(() => import('./pages/CountryBlogPage'))
const CountryFeaturePage = lazy(() => import('./pages/CountryFeaturePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

const openModal = () => {
  if (window.__openInterestModal) window.__openInterestModal()
}

// Minimal, layout-stable placeholder. It is only ever visible during a client-side
// navigation (server-rendered HTML stays on screen during hydration).
const RouteFallback = (
  <div className="route-loading" role="status" aria-label="Loading page">
    <span className="route-loading-spinner" aria-hidden="true" />
  </div>
)

const hasOwnAppGuide = (pathname) =>
  /^\/download\/?$/.test(pathname) ||
  /^\/blog\/?$/.test(pathname) ||
  /^\/blog\/[^/]+\/?$/.test(pathname) ||
  /^\/blog\/[^/]+\/sub\/[^/]+\/?$/.test(pathname) ||
  /^\/global\/[^/]+\/blog\/[^/]+\/?$/.test(pathname)

/**
 * GlobalAppGuide
 * --------------
 * Every page gets the app guide. Pages that already render the inline guide
 * (/download/, /blog/ and article/sub-article/country-post routes) are skipped
 * so the guide never appears twice. Generic pages get a collapsed full guide
 * above the footer: all 8 steps are in the HTML, one click away.
 */
function GlobalAppGuide() {
  const { pathname } = useLocation()
  if (hasOwnAppGuide(pathname)) return null

  return (
    <details className="global-app-guide">
      <summary>
        <i className="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
        <span>App Guide — Step by Step</span>
        <span className="global-app-guide__hint">8 steps · install, order &amp; track</span>
      </summary>
      <div className="global-app-guide__body">
        <AppGuide />
      </div>
    </details>
  )
}

function App() {
  return (
    <ToastProvider>
      <FuelPriceProvider>
        <ScrollToTop />
        <Header onOpenInterestModal={openModal} />
        <Suspense fallback={RouteFallback}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/" element={<ServicesPage />} />
            <Route path="/global" element={<GlobalGuidesPage />} />
            <Route path="/global/" element={<GlobalGuidesPage />} />
            <Route path="/global/:slug" element={<CountryGuidePage />} />
                        <Route path="/global/:slug/" element={<CountryGuidePage />} />
                        <Route path="/global/:slug/blog" element={<CountryBlogPage />} />
                        <Route path="/global/:slug/blog/" element={<CountryBlogPage />} />
                        <Route path="/global/:slug/blog/:post" element={<CountryBlogPage />} />
                        <Route path="/global/:slug/blog/:post/" element={<CountryBlogPage />} />
                                    <Route path="/global/:slug/features/:feature" element={<CountryFeaturePage />} />
                                    <Route path="/global/:slug/features/:feature/" element={<CountryFeaturePage />} />
                                    <Route path="/global/:slug/:topic" element={<CountrySubPage />} />
            <Route path="/global/:slug/:topic/" element={<CountrySubPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/order/" element={<OrderPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/privacy/" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsOfUsePage />} />
            <Route path="/terms/" element={<TermsOfUsePage />} />
            <Route path="/terms-of-use" element={<TermsOfUsePage />} />
            <Route path="/terms-of-use/" element={<TermsOfUsePage />} />
            <Route path="/download" element={<DownloadPage />} />
            <Route path="/download/" element={<DownloadPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/" element={<BlogListPage />} />
            <Route path="/blog/:articleSlug/sub/:sub" element={<ArticleSubArticlePage />} />
            <Route path="/blog/:articleSlug/sub/:sub/" element={<ArticleSubArticlePage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/blog/:slug/" element={<BlogArticlePage />} />
            <Route path="/petrol-delivery-lahore/" element={<FuelServiceLandingPage pagePath="/petrol-delivery-lahore/" />} />
            <Route path="/diesel-delivery-lahore/" element={<FuelServiceLandingPage pagePath="/diesel-delivery-lahore/" />} />
            <Route path="/emergency-fuel-delivery-lahore/" element={<FuelServiceLandingPage pagePath="/emergency-fuel-delivery-lahore/" />} />
            <Route path="/automated-fuel-delivery-lahore/" element={<FuelServiceLandingPage pagePath="/automated-fuel-delivery-lahore/" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <GlobalAppGuide />
                <Footer />
        <InterestModal />
        <AnalyticsConsent />
        <ToastContainer />
      </FuelPriceProvider>
    </ToastProvider>
  )
}

export default App
