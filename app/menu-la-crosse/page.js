import { PAGE_HTML, CAT_HTML } from '../../lib/content-html';

export const metadata = { title: "La Crosse Menu | JAC's Signature Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="menu-la-crosse" data-title="La Crosse Menu | JAC's Signature Steakhouse">
      <header className="ph ph-img"><img data-img="ribeyeSteaks" alt="" style={{"objectPosition": "center 48%"}} src="/images/ribeyeSteaks.jpg" width="1024" height="787" decoding="async" /><div className="wrap"><h1 tabIndex="-1">La Crosse <span className="sc">Menu</span></h1><p className="lead">JAC's Signature Steakhouse<br />200 Main St.<br />Ste 101<br />La Crosse, WI 54601</p>
        <div className="btn-row"><a className="btn light" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">Reserve a Table – OpenTable</a><a className="btn outline-light" href="tel:+16085190575">Call 608-519-0575</a></div></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/menus">Dining Menus</a> / La Crosse Menu</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="photo-strip"><div className="zoom"><img data-img="lcSteakPlate" alt="Steak with mashed potatoes, vegetables and au jus" src="/images/lcSteakPlate.jpg" width="2048" height="1875" decoding="async" /></div><div className="zoom"><img data-img="lcLobsterTail" alt="Lobster tail with asparagus and mashed potatoes" src="/images/lcLobsterTail.jpg" width="1536" height="2048" decoding="async" /></div><div className="zoom"><img data-img="lcApplePastry" alt="Apple pastry with ice cream and caramel" src="/images/lcApplePastry.jpg" width="2048" height="1536" decoding="async" /></div></div>
        <p className="menu-intro">Gluten-free options are available. Please inform your server of any dietary restrictions or allergies. Our kitchen handles gluten-containing ingredients, and cross-contact is possible.</p>
        <div className="tabs sticky" role="tablist" aria-label="La Crosse menus" data-tabs="lc">
          <button role="tab" id="lc-t-dinner" aria-selected="true" aria-controls="lc-dinner" data-tab="dinner">Dinner</button>
          <button role="tab" id="lc-t-lunch" aria-selected="false" aria-controls="lc-lunch" data-tab="lunch">Lunch</button>
          <button role="tab" id="lc-t-hh" aria-selected="false" aria-controls="lc-hh" data-tab="happy-hour">Happy Hour</button>
        </div>
        <div className="menu-layout">
          <nav className="menu-cats" id="menuCats" aria-label="Menu categories">
            <div className="menu-tools">
              <label className="menu-search"><span className="sr-only">Search the menu</span><input type="search" id="menuSearch" placeholder="Search the menu" autoComplete="off" /></label>
              <button className="btn" type="button" id="menuDownload" data-menu="lc">Download Menu PDF</button>
            </div>
            <div className="menu-cats-list" dangerouslySetInnerHTML={{ __html: CAT_HTML.lc }} />
          </nav>
          <div className="menu-body">
            <p className="menu-empty" id="menuEmpty">No menu items match that search.</p>
            <div className="tabpanel" id="lc-dinner" role="tabpanel" aria-labelledby="lc-t-dinner" data-tab-panel="dinner" dangerouslySetInnerHTML={{ __html: PAGE_HTML['lc-dinner'] }} />
            <div className="tabpanel" id="lc-lunch" role="tabpanel" aria-labelledby="lc-t-lunch" data-tab-panel="lunch" dangerouslySetInnerHTML={{ __html: PAGE_HTML['lc-lunch'] }} />
            <div className="tabpanel" id="lc-hh" role="tabpanel" aria-labelledby="lc-t-hh" data-tab-panel="happy-hour" dangerouslySetInnerHTML={{ __html: PAGE_HTML['lc-hh'] }} />
          </div>
        </div>
      </div></div>
    </section>
  );
}
