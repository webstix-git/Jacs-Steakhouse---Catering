export const metadata = { title: "La Crosse, WI | JAC's Signature Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="la-crosse" data-title="La Crosse, WI | JAC's Signature Steakhouse">
      <header className="ph ph-img"><img data-img="storefront" alt="" style={{"objectPosition": "center 70%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /><div className="wrap"><h1 tabIndex="-1">JAC's <span className="sc">Signature</span> Steakhouse · La Crosse</h1><p className="lead">Our newest location, in the heart of downtown La Crosse.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/locations">Locations</a> / La Crosse, WI</p></div></div>
      <div className="sec"><div className="wrap split top">
        <div className="info" style={{"padding": "32px"}}>
          <h2 style={{"fontSize": "1.6rem"}}>Reserve Your <span className="sc">Table</span></h2>
          <p className="ot-note">Choose your party size, date and time below. Reservations are powered by OpenTable.</p>
          <div id="otWidget" data-ot-rid="1527322"><noscript>Please use the button below to reserve on OpenTable.</noscript></div>
          <a className="btn" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener" style={{"width": "100%", "marginBottom": "12px"}}>Reserve a Table – OpenTable</a>
          <a className="btn outline" href="tel:+16085190575" style={{"width": "100%"}}>Call 608-519-0575</a>
          <dl><dt>Address</dt><dd>200 Main St.<br />Ste 101<br />La Crosse, WI 54601</dd><dt>Hours</dt><dd>Tuesday–Saturday, opens 4 PM<br />Food service ends 8 PM weekdays, 9 PM weekends</dd><dt>Happy hour</dt><dd>Tuesday through Thursday, 4 pm to 6 pm, in the bar area only</dd><dt>Private dining</dt><dd>The Signature Room, up to 40 guests</dd></dl>
          <div className="btn-row"><a className="btn outline" href="https://www.google.com/maps/search/?api=1&query=200+Main+St+Ste+101+La+Crosse+WI+54601" target="_blank" rel="noopener">Get Directions</a><a className="btn outline" href="https://www.facebook.com/p/JACs-Signature-Steakhouse-61571354751871/" target="_blank" rel="noopener">Facebook</a></div>
        </div>
        <div>
          <div className="framed stack"><img className="photo r43" data-img="storefront" alt="JAC's Signature Steakhouse storefront on Main Street in downtown La Crosse" style={{"objectPosition": "center 70%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /><div className="seal"><b>Est. 2026</b><span>Downtown La Crosse</span></div></div>
          <h2>Downtown <span className="sc">La Crosse</span></h2>
          <p>In 2026, Jennifer and Chris brought the JAC's experience to downtown La Crosse. The Signature Steakhouse pairs the warmth of a classic supper club with the craftsmanship of a premier steakhouse.</p>
          <ul className="check"><li>Dinner, lunch and happy hour menus</li><li>Private dining in The Signature Room, up to 40 guests</li><li>Catering for groups of 20 or more</li></ul>
          <div className="btn-row"><a className="btn" href="/menu-la-crosse">View La Crosse Menu</a><a className="btn outline" href="/private-dining">Private Dining</a></div>
        </div>
      </div></div>
    </section>
  );
}
