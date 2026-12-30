export const metadata = { title: "La Crosse Menu | JAC's Signature Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="menu-la-crosse" data-title="La Crosse Menu | JAC's Signature Steakhouse">
      <header className="ph ph-img"><img data-img="marbling3" alt="" style={{"objectPosition": "center 45%"}} src="/images/marbling3.jpg" width="750" height="1000" decoding="async" /><div className="wrap"><h1 tabIndex="-1">La Crosse <span className="sc">Menu</span></h1><p className="lead">JAC's Signature Steakhouse<br />200 Main St.<br />Ste 101<br />La Crosse, WI 54601</p>
        <div className="btn-row"><a className="btn light" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">Reserve a Table – OpenTable</a><a className="btn outline-light" href="tel:+16085190575">Call 608-519-0575</a></div></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/menus">Dining Menus</a> / La Crosse Menu</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="photo-strip"><div className="zoom"><img data-img="bluecheeseStrip" alt="Blue cheese New York strip" src="/images/bluecheeseStrip.jpg" width="659" height="693" decoding="async" /></div><div className="zoom"><img data-img="scallops" alt="Shrimp and scallops over risotto" src="/images/scallops.jpg" width="520" height="693" decoding="async" /></div><div className="zoom"><img data-img="lavacake" alt="Warm chocolate cake with vanilla ice cream" src="/images/lavacake.jpg" width="520" height="693" decoding="async" /></div></div>
        <p className="menu-intro">Gluten-free options are available. Please inform your server of any dietary restrictions or allergies. Our kitchen handles gluten-containing ingredients, and cross-contact is possible.</p>
        <div className="tabs sticky" role="tablist" aria-label="La Crosse menus" data-tabs="lc">
          <button role="tab" id="lc-t-dinner" aria-selected="true" aria-controls="lc-dinner" data-tab="dinner">Dinner</button>
          <button role="tab" id="lc-t-lunch" aria-selected="false" aria-controls="lc-lunch" data-tab="lunch">Lunch</button>
          <button role="tab" id="lc-t-hh" aria-selected="false" aria-controls="lc-hh" data-tab="happy-hour">Happy Hour</button>
        </div>
        <div className="tabpanel" id="lc-dinner" role="tabpanel" aria-labelledby="lc-t-dinner" data-tab-panel="dinner"></div>
        <div className="tabpanel" id="lc-lunch" role="tabpanel" aria-labelledby="lc-t-lunch" data-tab-panel="lunch"></div>
        <div className="tabpanel" id="lc-hh" role="tabpanel" aria-labelledby="lc-t-hh" data-tab-panel="happy-hour"></div>
      </div></div>
    </section>
  );
}
