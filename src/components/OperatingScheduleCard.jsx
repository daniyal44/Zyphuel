const DAYS = [
  { day: 'Monday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Tuesday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Wednesday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Thursday', hours: '10:00 AM – 8:00 PM' },
  {
    day: 'Friday',
    slots: ['10:00 AM – 1:00 PM', '2:00 PM – 4:00 PM'],
    break: '1:00 PM – 2:00 PM'
  },
  { day: 'Saturday', hours: '10:00 AM – 2:00 PM', short: true },
  { day: 'Sunday', hours: '10:00 AM – 2:00 PM', short: true }
]

/**
 * OperatingScheduleCard
 * --------------------
 * Polished, responsive working-hours card used by the homepage "Operating
 * Schedule" section. Friday is split into two shifts with its break called out,
 * weekends are marked as short days, and the 24/7 WhatsApp emergency line is a
 * real link. The markup is static so it stays identical in prerendered HTML.
 */
export default function OperatingScheduleCard() {
  return (
    <div className="operating-schedule-card">
      <div className="schedule-card__head">
        <span className="schedule-card__icon" aria-hidden="true">
          <i className="fa-solid fa-clock"></i>
        </span>
        <div className="schedule-card__heading">
          <h4>Working Hours &amp; Timings</h4>
          <p>Customer Support Desk &amp; Office Verification</p>
        </div>
        <span className="schedule-card__status">
          <span aria-hidden="true"></span> Live
        </span>
      </div>

      <dl className="schedule-list">
        {DAYS.map((item) => (
          <div
            key={item.day}
            className={`schedule-row${item.break ? ' schedule-row--friday' : ''}${
              item.short ? ' schedule-row--short' : ''
            }`}
          >
            <dt>
              {item.day}
              {item.short && <span className="schedule-tag">Short day</span>}
            </dt>
            <dd>
              {item.slots ? (
                <span className="schedule-times">
                  {item.slots.map((slot) => (
                    <span key={slot}>{slot}</span>
                  ))}
                  <span className="schedule-break">Break {item.break}</span>
                </span>
              ) : (
                <span>{item.hours}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <a
        className="schedule-whatsapp"
        href="https://wa.me/923230112464"
        target="_blank"
        rel="noreferrer"
      >
        <span className="schedule-whatsapp__icon" aria-hidden="true">
          <i className="fa-brands fa-whatsapp"></i>
        </span>
        <span className="schedule-whatsapp__text">
          <strong>Emergency 24/7</strong>
          <span>WhatsApp +92 3230-112464</span>
        </span>
        <span className="schedule-whatsapp__cta">
          Chat <i className="fa-solid fa-arrow-up-right-from-square"></i>
        </span>
      </a>

      <p className="schedule-footnote">
        <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
        Office verification: 75-Main Boulevard, Gulberg III, Lahore. Desk:
        Mon–Thu 10–8, Fri 10–1 &amp; 2–4 (break 1–2), Sat–Sun 10–2.
      </p>
    </div>
  )
}