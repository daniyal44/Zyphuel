import { Link } from 'react-router-dom'
import { APP_VERSION, APP_SIZE } from '../data/appVersion'

const STEPS = [
  {
    n: '01',
    title: 'Download the official APK',
    body: `Open the Download page and tap Direct APK Download (v${APP_VERSION}, ${APP_SIZE}) or scan the QR code. Android 7.0 or newer is required.`
  },
  {
    n: '02',
    title: 'Install and allow unknown sources',
    body: 'If Android warns about unknown sources, allow your browser or file manager, then tap Install. The APK is digitally signed; scan it with your device before installing.'
  },
  {
    n: '03',
    title: 'Open the app and set your address',
    body: 'Allow location and notification permissions, then confirm your GPS pin or edit your Lahore address (DHA, Gulberg, Johar Town, Bahria Town, etc.).'
  },
  {
    n: '04',
    title: 'Choose fuel, vehicle and volume',
    body: 'Pick Super Petrol Euro-V, Hi-Cetane Diesel or High-Octane 97, choose a car, motorbike, generator or commercial machinery, and set 5–15 L.'
  },
  {
    n: '05',
    title: 'Check price and delivery charge',
    body: 'The app shows the OGRA-based rate plus Rs. 5/L and the doorstep fee: Rs. 300 for 5–10 L, Rs. 320–400 for 11–15 L.'
  },
  {
    n: '06',
    title: 'Confirm payment',
    body: '5–10 L: cash on delivery. 11–15 L: advance digital/wallet payment before dispatch. Every order uses the same 45-minute window; there is no express tier.'
  },
  {
    n: '07',
    title: 'Track your bowser live',
    body: 'Watch the assigned micro-tanker on the map, see driver contact and live progress. Dispatch arrives within 45 minutes in covered Lahore areas.'
  },
  {
    n: '08',
    title: 'Receive, verify and get support',
    body: 'Check the meter and quantity on delivery. For emergencies or after-hours help, use WhatsApp 24/7 at +92 3230-112464.'
  }
]

/**
 * AppGuide
 * --------
 * A static, prerendered step-by-step guide to downloading and using the Zyphuel
 * Android app. Used by /download/ (after installation), every article/sub-
 * article, every country blog/sub-blog and as a compact card on the blog index.
 *
 * Props:
 *  - compact: render only the first four steps for the blog index.
 *  - installComplete: skip the two install steps on /download/ because the
 *    page already has a dedicated "How to Install" timeline.
 */
export default function AppGuide({ compact = false, installComplete = false }) {
  const steps = (compact ? STEPS.slice(0, 4) : STEPS).slice(installComplete ? 2 : 0)

  return (
    <section className={`app-guide${compact ? ' app-guide--compact' : ''}`} aria-labelledby="app-guide-title">
      <div className="app-guide__head">
        <span className="app-guide__icon" aria-hidden="true">
          <i className="fa-solid fa-mobile-screen-button"></i>
        </span>
        <div>
          <p className="app-guide__eyebrow">App Guide</p>
          <h2 id="app-guide-title">Using the Zyphuel App — Step by Step</h2>
          <p className="app-guide__lead">
            From the first download to live delivery tracking, here is the simple
            flow for drivers, fleet managers and generator owners.
          </p>
        </div>
      </div>

      <div className="app-guide__steps">
        {steps.map((step) => (
          <article className="app-guide__step" key={step.n}>
            <span className="app-guide__num" aria-hidden="true">{step.n}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </article>
        ))}
      </div>

      {!compact && (
        <div className="app-guide__note">
          <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
          <span>
            <strong>iOS note:</strong> the iPhone/iPad app is still in development and
            is not on the App Store yet. iPhone users can order through the website at{' '}
            <Link to="/order/">/order/</Link>. During the nightly cutoff the Complete
            Order button is hidden; use WhatsApp 24/7 for help.
          </span>
        </div>
      )}

      <div className="app-guide__actions">
        <Link to="/order/" className="btn btn-primary">
          <i className="fa-solid fa-gas-pump"></i> Order Fuel Now
        </Link>
        <a className="btn btn-secondary" href="/APK/Zyphuel.apk" download="Zyphuel.apk">
          <i className="fa-solid fa-download"></i> Download APK
        </a>
        <a
          className="btn btn-ghost"
          href="https://wa.me/923230112464"
          target="_blank"
          rel="noreferrer"
        >
          <i className="fa-brands fa-whatsapp"></i> WhatsApp 24/7
        </a>
      </div>
    </section>
  )
}