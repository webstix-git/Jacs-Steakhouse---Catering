export const metadata = { title: "Tomah, WI | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="tomah" data-title="Tomah, WI | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="bluecheeseFilet" alt="" style={{"objectPosition": "center 45%"}} src="/images/bluecheeseFilet.jpg" width="520" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1">JAC's Steakhouse · <span className="sc">Tomah</span></h1><p className="lead">Our original location, in the historic Carlton Restaurant & Lounge building in downtown Tomah.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/locations">Locations</a> / Tomah, WI</p></div></div>
      <div className="sec"><div className="wrap split top">
        <div className="info" style={{"padding": "32px"}}>
          <h2 style={{"fontSize": "1.6rem"}}>Call to <span className="sc">Reserve</span> or Order</h2>
          <a className="big-phone" href="tel:+16083724136" style={{"display": "block", "margin": ".2rem 0 1rem", "fontSize": "2.2rem"}}>608-372-4136</a>
          <a className="btn" href="tel:+16083724136" style={{"width": "100%"}}>Call for Reservations</a><span className="btn-note" style={{"marginBottom": ".4rem"}}>For parties of 5 or more</span>
          <dl><dt>Address</dt><dd>309 Superior Ave.<br />Tomah, WI 54660</dd><dt>Hours</dt><dd>Tuesday–Saturday, opens 3 PM<br />Food service ends 8 PM weekdays, 9 PM weekends</dd><dt>Private dining</dt><dd>The Reserve Room, up to 55 guests</dd></dl>
          <div className="btn-row"><a className="btn outline" href="https://www.google.com/maps/search/?api=1&query=309+Superior+Ave+Tomah+WI+54660" target="_blank" rel="noopener">Get Directions</a><a className="btn outline" href="https://www.facebook.com/profile.php?id=100094315339697&sk=about" target="_blank" rel="noopener">Facebook</a></div>
        </div>
        <div>
          <div className="framed stack"><img className="photo r43" data-img="bluecheeseFilet" alt="Steak topped with blue cheese crumbles with roasted potatoes and green beans" style={{"objectPosition": "center 60%"}} src="/images/bluecheeseFilet.jpg" width="520" height="693" decoding="async" /><div className="seal"><b>Est. 2023</b><span>Downtown Tomah</span></div></div>
          <h2><span className="sc">Dinner</span> in Downtown Tomah</h2>
          <p>Jennifer and Chris purchased the historic Carlton Restaurant & Lounge in downtown Tomah, and in July 2023 JAC's Steakhouse welcomed its first guests. It quickly became a dining destination for exceptional steaks and genuine Wisconsin hospitality.</p>
          <ul className="check"><li>Friday Fish Fry and Saturday Night Prime Rib</li><li>Private dining in The Reserve Room, up to 55 guests</li><li>Catering for groups of 20 or more</li></ul>
          <div className="btn-row"><a className="btn" href="/menu-tomah">View Tomah Menu</a><a className="btn outline" href="/private-dining">Private Dining</a></div>
        </div>
      </div></div>
    </section>
  );
}
