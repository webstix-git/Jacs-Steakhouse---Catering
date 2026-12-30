import { PAGE_HTML, CAT_HTML } from '../../lib/content-html';

export const metadata = { title: "Tomah Menu | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="menu-tomah" data-title="Tomah Menu | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="cateringSteaks" alt="" style={{"objectPosition": "center 48%"}} src="/images/cateringSteaks.jpg" width="1024" height="787" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Tomah <span className="sc">Menu</span></h1><p className="lead">JAC's Steakhouse<br />309 Superior Ave.<br />Tomah, WI 54660</p>
        <div className="btn-row"><span><a className="btn outline-light" href="tel:+16083724136">Call for Reservations</a><span className="btn-note on-dark">For parties of 5 or more</span></span></div></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/menus">Dining Menus</a> / Tomah Menu</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="photo-strip"><div className="zoom"><img data-img="tmShank" alt="Bone-in shank with mashed potatoes and jus" style={{"objectPosition": "center 42%"}} src="/images/tmShank.jpg" width="1536" height="2048" decoding="async" /></div><div className="zoom"><img data-img="tmRosemaryChicken" alt="Rosemary chicken with mashed potatoes and carrots" style={{"objectPosition": "center 48%"}} src="/images/tmRosemaryChicken.jpg" width="1536" height="2048" decoding="async" /></div><div className="zoom"><img data-img="tmCheesecakeSlice" alt="Cheesecake slice with whipped cream and raspberries" src="/images/tmCheesecakeSlice.jpg" width="1536" height="2048" decoding="async" /></div></div>
        <p className="menu-intro">Gluten-free options are available. Please inform your server of any dietary restrictions or allergies. Our kitchen handles gluten-containing ingredients, and cross-contact is possible.</p>
        <div className="tabs sticky" role="tablist" aria-label="Tomah menus" data-tabs="tm">
          <button role="tab" id="tm-t-dinner" aria-selected="true" aria-controls="tm-dinner" data-tab="dinner">Dinner Menu</button>
          <button role="tab" id="tm-t-nye" aria-selected="false" aria-controls="tm-nye" data-tab="new-years-eve">New Year's Eve</button>
        </div>
        <div className="menu-layout">
          <nav className="menu-cats" id="menuCats" aria-label="Menu categories">
            <div className="menu-tools">
              <label className="menu-search"><span className="sr-only">Search the menu</span><input type="search" id="menuSearch" placeholder="Search the menu" autoComplete="off" /></label>
              <button className="btn" type="button" id="menuDownload" data-menu="tm">Download Menu PDF</button>
            </div>
            <div className="menu-cats-list" dangerouslySetInnerHTML={{ __html: CAT_HTML.tm }} />
          </nav>
          <div className="menu-body">
            <p className="menu-empty" id="menuEmpty">No menu items match that search.</p>
            <div className="tabpanel" id="tm-dinner" role="tabpanel" aria-labelledby="tm-t-dinner" data-tab-panel="dinner" dangerouslySetInnerHTML={{ __html: PAGE_HTML['tm-dinner'] }} />
            <div className="tabpanel" id="tm-nye" role="tabpanel" aria-labelledby="tm-t-nye" data-tab-panel="new-years-eve" dangerouslySetInnerHTML={{ __html: PAGE_HTML['tm-nye'] }} />
          </div>
        </div>
      </div></div>
    </section>
  );
}
