export const metadata = { title: "Catering Menu Packages | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="catering-packages" data-title="Catering Menu Packages | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="salmon" alt="" style={{"objectPosition": "center 45%"}} src="/images/salmon.jpg" width="520" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Catering Menu <span className="sc">Packages</span></h1><p className="lead">Personalize the menu for your event. Call to inquire.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/catering">Catering Services</a> / Catering Menu Packages</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="grid-2">
          <div className="info"><p className="eyebrow">Option one</p><h3>Customizable Per-Plate Menu</h3><p className="muted">A specific catering menu allows guests to personalize selections for their events. These options are priced per plate.</p></div>
          <div className="info"><p className="eyebrow">Option two</p><h3>Buffet-Style Menu</h3><p className="muted">A buffet-style menu is also available for events that call for a relaxed, family-style service.</p></div>
        </div>
        <div className="split top" style={{"marginTop": "40px"}}>
          <div>
            <h2>Making Your Event <span className="sc">Extra Special</span></h2>
            <p>Our team is happy to work with you to make your event extra special. You may request an item from our dinner service menu that is not listed among the catering options, provided you communicate the request in advance.</p>
            <p>Browse the <a href="/menu-la-crosse">La Crosse</a> and <a href="/menu-tomah">Tomah</a> dinner menus for ideas.</p>
          </div>
          <div className="info"><h3>Before You Book</h3>
            <ul className="check"><li>Full-service, on-site catering</li><li>Minimum of 20 guests</li><li>At least two weeks' advance notice</li><li>Special requests welcome with advance notice</li></ul>
            <p style={{"marginTop": "1rem"}}><b>Call to inquire:</b></p>
            <p style={{"margin": "0"}}>La Crosse: <a href="tel:+16085190575">608-519-0575</a></p>
            <p>Tomah: <a href="tel:+16083724136">608-372-4136</a></p>
          </div>
        </div>
      </div></div>
      <div className="sec-tight bg-grey center cta-frame"><div className="wrap"><div className="orn" aria-hidden="true"><i></i></div><h3>Ready to Plan Your Event?</h3><div className="btn-row"><a className="btn" href="tel:+16085190575">Call La Crosse</a><a className="btn" href="tel:+16083724136">Call Tomah</a><a className="btn outline" href="/contact">Send an Inquiry</a></div></div></div>
    </section>
  );
}
