import { StorefrontIllu } from '../../components/LineIllu';

export const metadata = { title: "Locations | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="locations" data-title="Locations | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="storefront" alt="" style={{"objectPosition": "center 62%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Our <span className="sc">Locations</span></h1><p className="lead">Two locations in Western Wisconsin, one JAC's welcome.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Locations</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="grid-2">
        <article className="card loc-lc"><div className="zoom"><img className="photo" data-img="lcStorefront" alt="JAC's Signature Steakhouse storefront in downtown La Crosse" style={{"aspectRatio": "16/10", "objectPosition": "center 58%"}} src="/images/lcStorefront.jpg" width="1457" height="1457" decoding="async" /></div><div className="card-body"><p className="tag">Reservations on OpenTable</p><h2><span className="sc">La Crosse,</span> WI</h2><p className="loc-addr">JAC's Signature Steakhouse<br />200 Main St.<br />Ste 101<br />La Crosse, WI 54601</p><p><a href="tel:+16085190575">608-519-0575</a></p><p><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p><div className="hours"><h4>Business Hours</h4><dl><dt>Operating days</dt><dd>Tuesday–Saturday</dd><dt>Opens</dt><dd>4 PM</dd><dt>Weekday food service ends</dt><dd>8 PM</dd><dt>Weekend food service ends</dt><dd>9 PM</dd></dl></div><div className="btn-row"><a className="btn" href="/menu-la-crosse">View La Crosse Menu</a><a className="btn outline" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">Reserve a Table – OpenTable</a></div><a className="link-arrow loc-more" href="/la-crosse">Location details</a></div></article>
        <article className="card"><div className="zoom"><img className="photo" data-img="tomahStorefront" alt="JAC's Steakhouse storefront on Superior Avenue in downtown Tomah" style={{"aspectRatio": "16/10", "objectPosition": "center 42%"}} src="/images/tomahStorefront.jpg" width="585" height="510" decoding="async" /></div><div className="card-body"><p className="tag">Reservations for parties of 5+</p><h2><span className="sc">Tomah,</span> WI</h2><p className="loc-addr">JAC's Steakhouse<br />309 Superior Ave.<br />Tomah, WI 54660</p><p><a href="tel:+16083724136">608-372-4136</a></p><p><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p><div className="hours"><h4>Business Hours</h4><dl><dt>Operating days</dt><dd>Tuesday–Saturday</dd><dt>Opens</dt><dd>3 PM</dd><dt>Weekday food service ends</dt><dd>8 PM</dd><dt>Weekend food service ends</dt><dd>9 PM</dd></dl></div><div className="btn-row" style={{"marginTop": "auto"}}><a className="btn" href="/menu-tomah">View Tomah Menu</a><span><a className="btn outline" href="tel:+16083724136">Call for Reservations</a><span className="btn-note">For parties of 5 or more</span></span></div><a className="link-arrow loc-more" href="/tomah">Location details</a></div></article>
        </div>
      </div></div>
      <div className="sec bg-grey"><div className="wrap">
        <div className="sec-head"><StorefrontIllu /><p className="eyebrow">Plan your visit</p><h2>Hours, Reservations and <span className="sc">Menus</span></h2></div>
        <div className="grid-2">
          <div className="info"><h3>La Crosse</h3><p className="muted">Open Tuesday through Saturday, opening at 4 PM. Food service ends at 8 PM on weekdays and 9 PM on weekends. Reserve on OpenTable or call 608-519-0575. Happy hour is in the bar Tuesday through Thursday, 4 pm to 6 pm. Lunch is available; call for lunch days and hours. The Signature Room seats up to 40 guests.</p></div>
          <div className="info"><h3>Tomah</h3><p className="muted">Open Tuesday through Saturday, opening at 3 PM. Food service ends at 8 PM on weekdays and 9 PM on weekends. Call 608-372-4136 for reservations; parties of 5 or more are asked to call ahead. The Reserve Room seats up to 55 guests and has its own bar and restroom on the same level.</p></div>
        </div>
        <p style={{"marginTop": "24px"}}>Both restaurants are closed Sunday and Monday. Call the location you plan to visit if you need to confirm a holiday schedule. Catering for groups of 20 or more is available from either location with at least two weeks’ notice. Email <a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a>.</p>
        <div className="btn-row"><a className="btn" href="/menus">View Menus</a><a className="btn outline" href="/contact">Contact Us</a></div>
      </div></div>
    </section>
  );
}
