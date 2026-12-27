import { SCHEDULE } from './OperatingScheduleCard'

/**
 * FooterSchedule
 * --------------
 * Global, sitewide working-hours strip. Because the footer is rendered by the
 * app layout, every page (articles, sub-articles, blogs, sub-blogs, order page
 * and country pages) shows the same canonical grouped schedule and the 24/7
 * WhatsApp emergency link. The data is shared with the homepage card so the
 * two can never drift apart.
 */
export default function FooterSchedule() {
  return (
    <div className="footer-schedule">
      <div className="footer-schedule__head">
        <span className="footer-schedule__icon" aria-hidden="true">
          <i className="fa-solid fa-clock"></i>
        </span>
        <div className="footer-schedule__heading">
          <h4>Working Hours &amp; Timings</h4>
          <p>Customer Support Desk &amp; Office Verification</p>
        </div>
        <span className="footer-schedule__status">
          <span aria-hidden="true"></span> Live
        </span>
        <a
          className="footer-schedule__wa"
          href="https://wa.me/923230112464"
          target="_blank"
          rel="noreferrer"
        >
          <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
          <span>WhatsApp 24/7</span>
          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
      </div>

      <div className="footer-schedule__grid">
        {SCHEDULE.map((item) => (
          <div
            key={item.id}
            className={`footer-schedule-row${item.id === 'friday' ? ' is-friday' : ''}`}
          >
            <span className="footer-schedule-row__days">
              {item.days}
              {item.tag && <em>{item.tag}</em>}
            </span>
            <span className="footer-schedule-row__hours">
              {item.slots ? (
                <>
                  {item.slots.map((slot) => (
                    <span key={slot}>{slot}</span>
                  ))}
                  <strong className="footer-schedule-row__break">Break {item.break}</strong>
                </>
              ) : (
                item.hours
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}