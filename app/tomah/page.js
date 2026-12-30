import { StorefrontIllu } from '../../components/LineIllu';

export const metadata = { title: "Tomah, WI | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="tomah" data-title="Tomah, WI | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="tomahStorefront" alt="" style={{"objectPosition": "center 42%"}} src="/images/tomahStorefront.jpg" width="585" height="510" decoding="async" /><div className="wrap"><h1 tabIndex="-1">JAC's Steakhouse · <span className="sc">Tomah</span></h1><p className="lead">Our original location, in the historic Carlton Restaurant & Lounge building in downtown Tomah.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/locations">Locations</a> / Tomah, WI</p></div></div>
      <div className="sec"><div className="wrap split top">
        <div className="info" style={{"padding": "32px"}}>
          <h2 style={{"fontSize": "1.6rem"}}>Call to <span className="sc">Reserve</span> or Order</h2>
          <a className="big-phone" href="tel:+16083724136" style={{"display": "block", "margin": ".2rem 0 1rem", "fontSize": "2.2rem"}}>608-372-4136</a>
          <a className="btn" href="tel:+16083724136" style={{"width": "100%"}}>Call for Reservations</a><span className="btn-note" style={{"marginBottom": ".4rem"}}>For parties of 5 or more</span>
          <dl><dt>Address</dt><dd>309 Superior Ave.<br />Tomah, WI 54660</dd><dt>Email</dt><dd><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></dd><dt>Hours</dt><dd>Tuesday–Saturday, opens 3 PM<br />Food service ends 8 PM weekdays, 9 PM weekends</dd><dt>Private dining</dt><dd>The Reserve Room, up to 55 guests</dd></dl>
          <div className="btn-row"><a className="btn outline" href="https://www.google.com/maps/search/?api=1&query=309+Superior+Ave+Tomah+WI+54660" target="_blank" rel="noopener">Get Directions</a><a className="btn outline" href="https://www.facebook.com/profile.php?id=100094315339697&sk=about" target="_blank" rel="noopener">Facebook</a></div>
        </div>
        <div>
          <div className="framed stack"><img className="photo" data-img="tomahStorefront" alt="JAC's Steakhouse storefront on Superior Avenue in downtown Tomah" style={{"width": "100%", "height": "auto", "aspectRatio": "585 / 510", "objectFit": "cover", "objectPosition": "center center"}} src="/images/tomahStorefront.jpg" width="585" height="510" decoding="async" /><div className="seal"><b>Est. 2023</b><span>Downtown Tomah</span></div></div>
          <StorefrontIllu />
          <h2><span className="sc">Dinner</span> in Downtown Tomah</h2>
          <p>Jennifer and Chris purchased the historic Carlton Restaurant & Lounge in downtown Tomah, and in July 2023 JAC's Steakhouse welcomed its first guests. It quickly became a dining destination for exceptional steaks and genuine Wisconsin hospitality.</p>
          <ul className="check"><li>Friday Fish Fry and Saturday Night Prime Rib</li><li>Private dining in The Reserve Room, up to 55 guests</li><li>Catering for groups of 20 or more</li></ul>
          <div className="btn-row"><a className="btn" href="/menu-tomah">View Tomah Menu</a><a className="btn outline" href="/private-dining">Private Dining</a></div>
        </div>
      </div></div>
      <div className="sec bg-grey"><div className="wrap">
        <div className="sec-head"><StorefrontIllu /><p className="eyebrow">Dining in Tomah</p><h2>Menus, Hours and the <span className="sc">Room</span></h2></div>
        <div className="grid-3">
          <div className="info"><h3>Dinner Traditions</h3><p className="muted">The Tomah dinner menu includes Friday Fish Fry and Saturday Night Prime Rib. Entrées include potato, chef’s vegetable and one trip to the soup and salad bar. A special New Year’s Eve menu is also offered, with limited availability.</p></div>
          <div className="info"><h3>Hours</h3><p className="muted">Open Tuesday through Saturday, opening at 3 PM. Food service ends at 8 PM on weekdays and 9 PM on weekends. The restaurant is closed Sunday and Monday. Call 608-372-4136 for reservations, especially for parties of 5 or more.</p></div>
          <div className="info"><h3>The Reserve Room</h3><p className="muted">Private dining downstairs for up to 55 guests, with its own bar and a restroom on the same level. The room is accessed by stairs.</p></div>
        </div>
        <div className="btn-row"><a className="btn outline" href="/wine-spirits">Wine & Spirits</a><a className="btn outline" href="/catering">Catering</a><a className="btn outline" href="/gallery">Gallery</a></div>
      </div></div>
    </section>
  );
}
