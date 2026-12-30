export default function Footer() {
  return (
    <footer className="site-footer">
      <img className="ft-mark" src="/images/logo-signature.png" alt="" aria-hidden="true" />
      <div className="wrap">
        <div className="ft">
          <div>
            <a className="brand" href="/" aria-label="JAC's Steakhouse home"><b>JAC's</b><span>Steakhouse</span></a>
            <p style={{"marginTop": "1rem"}}>A cut above. A Wisconsin tradition. Aged steaks, seafood and handcrafted Old Fashioneds in Tomah and La Crosse.</p>
            <ul className="social">
              <li><a href="https://www.facebook.com/profile.php?id=100094315339697&sk=about" target="_blank" rel="noopener" aria-label="JAC's Tomah on Facebook"><span className="ico"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" /></svg></span>Tomah</a></li>
              <li><a href="https://www.facebook.com/p/JACs-Signature-Steakhouse-61571354751871/" target="_blank" rel="noopener" aria-label="JAC's La Crosse on Facebook"><span className="ico"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" /></svg></span>La Crosse</a></li>
            </ul>
          </div>
          <div><h4>Explore</h4><ul>
            <li><a href="/about">About Us</a></li><li><a href="/our-story">Our Story</a></li><li><a href="/chefs-table">The Chef's Table</a></li><li><a href="/menus">Dining Menus</a></li><li><a href="/wine-spirits">Wine & Spirits</a></li><li><a href="/gallery">Gallery</a></li></ul></div>
          <div><h4>Plan an Event</h4><ul>
            <li><a href="/catering">Catering Services</a></li><li><a href="/catering-packages">Catering Menu Packages</a></li><li><a href="/private-dining">Private Dining Rooms</a></li><li><a href="/contact">Contact Us</a></li></ul></div>
          <div><h4>Visit Us</h4>
            <address><b className="ft-loc">La Crosse</b><br /><a href="https://www.google.com/maps/search/?api=1&query=200+Main+St+Ste+101+La+Crosse+WI+54601" target="_blank" rel="noopener">200 Main St.<br />Ste 101<br />La Crosse, WI 54601</a><br /><a href="tel:+16085190575">608-519-0575</a></address>
            <address><b className="ft-loc">Tomah</b><br /><a href="https://www.google.com/maps/search/?api=1&query=309+Superior+Ave+Tomah+WI+54660" target="_blank" rel="noopener">309 Superior Ave.<br />Tomah, WI 54660</a><br /><a href="tel:+16083724136">608-372-4136</a></address>
            <p className="ft-email"><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p>
            <a className="ft-more" href="/locations" style={{"fontSize": "1rem", "fontWeight": "600"}}>All locations →</a>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 JAC's Steakhouse. All rights reserved.</span>
          <ul><li><a href="/privacy-policy">Privacy Policy</a></li><li><a href="/ai-policy">AI Policy</a></li><li><a href="/ai-readiness">AI Readiness Service Index</a></li></ul>
        </div>
      </div>
    </footer>
  );
}
