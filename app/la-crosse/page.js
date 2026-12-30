import { StorefrontIllu } from '../../components/LineIllu';

export const metadata = { title: "La Crosse, WI | JAC's Signature Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="la-crosse" data-title="La Crosse, WI | JAC's Signature Steakhouse">
      <header className="ph ph-img"><img data-img="lcStorefront" alt="" style={{"objectPosition": "center 48%"}} src="/images/lcStorefront.jpg" width="1457" height="1457" decoding="async" /><div className="wrap"><h1 tabIndex="-1">JAC's <span className="sc">Signature</span> Steakhouse · La Crosse</h1><p className="lead">Our newest location, in the heart of downtown La Crosse.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/locations">Locations</a> / La Crosse, WI</p></div></div>
      <div className="sec"><div className="wrap split top">
        <div className="info" style={{"padding": "32px"}}>
          <h2 style={{"fontSize": "1.6rem"}}>Reserve Your <span className="sc">Table</span></h2>
          <p className="ot-note">Choose your party size, date and time below. Reservations are powered by OpenTable.</p>
          <div id="otWidget" data-ot-rid="1527322"><noscript>Please use the button below to reserve on OpenTable.</noscript></div>
          <a className="btn" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener" style={{"width": "100%", "marginBottom": "12px"}}>Reserve a Table – OpenTable</a>
          <a className="btn outline" href="tel:+16085190575" style={{"width": "100%"}}>Call 608-519-0575</a>
          <dl><dt>Address</dt><dd>200 Main St.<br />Ste 101<br />La Crosse, WI 54601</dd><dt>Email</dt><dd><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></dd><dt>Hours</dt><dd>Tuesday–Saturday, opens 4 PM<br />Food service ends 8 PM weekdays, 9 PM weekends</dd><dt>Happy hour</dt><dd>Tuesday through Thursday, 4 pm to 6 pm, in the bar area only</dd><dt>Private dining</dt><dd>The Signature Room, up to 40 guests</dd></dl>
          <div className="btn-row"><a className="btn outline" href="https://www.google.com/maps/search/?api=1&query=200+Main+St+Ste+101+La+Crosse+WI+54601" target="_blank" rel="noopener">Get Directions</a><a className="btn outline" href="https://www.facebook.com/p/JACs-Signature-Steakhouse-61571354751871/" target="_blank" rel="noopener">Facebook</a></div>
        </div>
        <div>
          <div className="framed stack"><img className="photo r43" data-img="lcStorefront" alt="JAC's Signature Steakhouse storefront on Main Street in downtown La Crosse" style={{"objectPosition": "center 52%"}} src="/images/lcStorefront.jpg" width="1457" height="1457" decoding="async" /><div className="seal"><b>Est. 2026</b><span>Downtown La Crosse</span></div></div>
          <StorefrontIllu />
          <h2>Downtown <span className="sc">La Crosse</span></h2>
          <p>In 2026, Jennifer and Chris brought the JAC's experience to downtown La Crosse. The Signature Steakhouse pairs the warmth of a classic supper club with the craftsmanship of a premier steakhouse.</p>
          <ul className="check"><li>Dinner, lunch and happy hour menus</li><li>Private dining in The Signature Room, up to 40 guests</li><li>Catering for groups of 20 or more</li></ul>
          <div className="btn-row"><a className="btn" href="/menu-la-crosse">View La Crosse Menu</a><a className="btn outline" href="/private-dining">Private Dining</a></div>
        </div>
      </div></div>
      <div className="sec bg-grey"><div className="wrap">
        <div className="sec-head"><StorefrontIllu /><p className="eyebrow">Dining in La Crosse</p><h2>Menus, Hours and the <span className="sc">Room</span></h2></div>
        <div className="grid-3">
          <div className="info"><h3>Dinner, Lunch, Happy Hour</h3><p className="muted">The La Crosse menu covers dinner, lunch and happy hour. Happy hour is served in the bar area only, Tuesday through Thursday from 4 pm to 6 pm. Call for lunch days and hours.</p></div>
          <div className="info"><h3>Hours</h3><p className="muted">Open Tuesday through Saturday, opening at 4 PM. Food service ends at 8 PM on weekdays and 9 PM on weekends. The restaurant is closed Sunday and Monday.</p></div>
          <div className="info"><h3>The Signature Room</h3><p className="muted">Private dining upstairs for up to 40 guests. The room is accessed by stairs. Reserve for a few hours or an entire day by calling 608-519-0575.</p></div>
        </div>
        <div className="btn-row"><a className="btn outline" href="/wine-spirits">Wine & Spirits</a><a className="btn outline" href="/catering">Catering</a><a className="btn outline" href="/gallery">Gallery</a></div>
      </div></div>
    </section>
  );
}
