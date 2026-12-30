export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="wrap top-bar-inner">
        <div className="top-bar-res">
          <a href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" /></svg>
            <b>LA CROSSE</b>
            <span>Reservations</span>
            <strong>OpenTable</strong>
          </a>
          <span className="top-bar-sep" aria-hidden="true">|</span>
          <a href="tel:+16083724136">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" /></svg>
            <b>TOMAH</b>
            <span>Reservations</span>
            <strong>Call Us</strong>
          </a>
          <span className="top-bar-sep" aria-hidden="true">|</span>
          <a className="top-bar-hours" href="/locations">View locations &amp; hours</a>
        </div>
      </div>
    </div>
  );
}
