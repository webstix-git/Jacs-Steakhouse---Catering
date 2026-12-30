export default function Header() {
  return (
    <header className="site-header" suppressHydrationWarning>
      <div className="wrap hdr">
        <a className="brand" href="/" aria-label="JAC's Steakhouse home"><b>JAC's</b><span>Steakhouse</span></a>
        <button className="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="nav">Menu</button>
        <nav className="nav" id="nav" aria-label="Main">
          <ul>
            <li data-route="/"><a className="nl" href="/">Home</a></li>
            <li className="has-sub row" data-route="/about,/our-story,/chefs-table"><a className="nl" href="/about">About</a><button className="caret" aria-expanded="false" aria-label="Toggle About submenu"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4l4 4 4-4" /></svg></button>
              <ul className="sub"><li><a href="/our-story">Our Story</a></li><li><a href="/chefs-table">The Chef's Table</a></li></ul></li>
            <li className="has-sub row" data-route="/menus,/menu-la-crosse,/menu-tomah,/wine-spirits"><a className="nl" href="/menus">Menus</a><button className="caret" aria-expanded="false" aria-label="Toggle Menus submenu"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4l4 4 4-4" /></svg></button>
              <ul className="sub"><li><a href="/menu-la-crosse">La Crosse Menu</a></li><li><a href="/menu-tomah">Tomah Menu</a></li><li><a href="/wine-spirits">Cocktails, Wine & Spirits</a></li></ul></li>
            <li className="has-sub row" data-route="/catering,/catering-packages,/private-dining"><button className="nl caret" type="button" aria-expanded="false" aria-haspopup="true">Dining<svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4l4 4 4-4" /></svg></button>
              <ul className="sub"><li><a href="/catering">Catering Services</a></li><li><a href="/catering-packages">Catering Menu & Packages</a></li><li><a href="/private-dining">Private Dining</a></li></ul></li>
            <li className="has-sub row" data-route="/locations,/la-crosse,/tomah"><a className="nl" href="/locations">Locations</a><button className="caret" aria-expanded="false" aria-label="Toggle Locations submenu"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4l4 4 4-4" /></svg></button>
              <ul className="sub"><li><a href="/la-crosse">La Crosse</a></li><li><a href="/tomah">Tomah</a></li></ul></li>
            <li className="has-sub row" data-route="/gallery,/testimonials,/faq"><button className="nl caret" type="button" aria-expanded="false" aria-haspopup="true">Resources<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg></button>
              <ul className="sub"><li><a href="/gallery">Gallery</a></li><li><a href="/testimonials">Testimonials</a></li><li><a href="/faq">FAQ</a></li></ul></li>
            <li data-route="/contact"><a className="nl" href="/contact">Contact</a></li>
          </ul>
          <div className="hdr-cta has-sub">
            <button className="btn" type="button" aria-haspopup="true" aria-expanded="false" id="reserveBtn">Reserve<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg></button>
            <ul className="sub">
              <li><a href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">La Crosse · Reserve a Table – OpenTable</a></li>
              <li><a href="tel:+16083724136">Tomah · Call for Reservations<span className="btn-note">For parties of 5 or more</span></a></li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
