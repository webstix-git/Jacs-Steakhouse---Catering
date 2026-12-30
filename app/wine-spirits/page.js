import { PAGE_HTML, CAT_HTML } from '../../lib/content-html';

export const metadata = { title: "Wine & Spirits List | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="wine-spirits" data-title="Wine & Spirits List | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="signatureRoom" alt="" style={{"objectPosition": "center 48%"}} src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Cocktails, Wine & <span className="sc">Spirits</span></h1><p className="lead">From a classic Wisconsin Old Fashioned to handcrafted martinis, premium spirits and thoughtfully selected wines, find the perfect complement to your JAC's dining experience.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/menus">Dining Menus</a> / Wine & Spirits List</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="photo-strip"><div className="zoom"><img data-img="lcBlueMartini" alt="A blue martini served at JAC's" src="/images/lcBlueMartini.jpg" width="1060" height="1061" decoding="async" /></div><div className="zoom"><img data-img="lcRedMartini" alt="A red martini served at JAC's" style={{"objectPosition": "center 68%"}} src="/images/lcRedMartini.jpg" width="1536" height="2048" decoding="async" /></div><div className="zoom"><img data-img="tmCreamCocktail" alt="A creamy cocktail with raspberry, lemon and straws" style={{"objectPosition": "center 40%"}} src="/images/tmCreamCocktail.jpg" width="720" height="1280" decoding="async" /></div></div>
        <div className="tabs sticky" role="tablist" aria-label="Wine and spirits list" data-tabs="ws">
          <button role="tab" id="ws-t-cocktails" aria-selected="true" aria-controls="ws-cocktails" data-tab="signature-cocktails">Signature Cocktails</button>
          <button role="tab" id="ws-t-wine" aria-selected="false" aria-controls="ws-wine" data-tab="wine">Wine</button>
          <button role="tab" id="ws-t-beer" aria-selected="false" aria-controls="ws-beer" data-tab="craft-beer">Craft Beer</button>
          <button role="tab" id="ws-t-spirits" aria-selected="false" aria-controls="ws-spirits" data-tab="premium-spirits">Premium Spirits</button>
        </div>
        <div className="menu-layout">
          <nav className="menu-cats" id="menuCats" aria-label="Drink categories">
            <div className="menu-tools">
              <label className="menu-search"><span className="sr-only">Search the drinks list</span><input type="search" id="menuSearch" placeholder="Search drinks" autoComplete="off" /></label>
              <button className="btn" type="button" id="menuDownload" data-menu="ws">Download Menu PDF</button>
            </div>
            <div className="menu-cats-list" dangerouslySetInnerHTML={{ __html: CAT_HTML.ws }} />
          </nav>
          <div className="menu-body">
            <p className="menu-empty" id="menuEmpty">No drinks match that search.</p>
            <div className="tabpanel" id="ws-cocktails" role="tabpanel" aria-labelledby="ws-t-cocktails" data-tab-panel="signature-cocktails" dangerouslySetInnerHTML={{ __html: PAGE_HTML['ws-cocktails'] }} />
            <div className="tabpanel" id="ws-wine" role="tabpanel" aria-labelledby="ws-t-wine" data-tab-panel="wine" dangerouslySetInnerHTML={{ __html: PAGE_HTML['ws-wine'] }} />
            <div className="tabpanel" id="ws-beer" role="tabpanel" aria-labelledby="ws-t-beer" data-tab-panel="craft-beer" dangerouslySetInnerHTML={{ __html: PAGE_HTML['ws-beer'] }} />
            <div className="tabpanel" id="ws-spirits" role="tabpanel" aria-labelledby="ws-t-spirits" data-tab-panel="premium-spirits" dangerouslySetInnerHTML={{ __html: PAGE_HTML['ws-spirits'] }} />
          </div>
        </div>
      </div></div>
    </section>
  );
}
