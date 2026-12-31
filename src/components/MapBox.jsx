export default function MapBox({ className }) {
  return (
    <div className={"visit-map-box" + (className ? " " + className : "")}>
      <div className="visit-map-box-head">
        <span className="visit-map-live">
          <span className="visit-map-live-dot" />
          Live shop map
        </span>
        <h3>Kashmir Emporium · Spencer Plaza, Chennai</h3>
      </div>
      <div className="visit-map-box-frame">
        <iframe
          src="https://www.google.com/maps?q=Kashmir+Emporium+Spencer+Plaza+Chennai&z=16&output=embed"
          title="Live map showing Kashmir Emporium at Spencer Plaza, Chennai"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="visit-map-box-info">
        <p>
          <strong>Kashmir Emporium</strong> — F 110 &amp; F 53, First Floor, Second Phase,
          Spencer Plaza, 769 Anna Salai, Chennai 600002
          <br />
          Daily, 9:30am–9:00pm · <a href="tel:+919840168196">+91 98401 68196</a>
        </p>
        <span className="visit-map-box-pin">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.6" />
          </svg>
          Kashmir counter, First Floor
        </span>
      </div>
    </div>
  );
}
