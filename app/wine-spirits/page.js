export const metadata = { title: "Wine & Spirits List | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="wine-spirits" data-title="Wine & Spirits List | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="dinnerForTwo" alt="" style={{"objectPosition": "center 45%"}} src="/images/dinnerForTwo.jpg" width="530" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Cocktails, Wine & <span className="sc">Spirits</span></h1><p className="lead">From a classic Wisconsin Old Fashioned to handcrafted martinis, premium spirits and thoughtfully selected wines, find the perfect complement to your JAC's dining experience.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/menus">Dining Menus</a> / Wine & Spirits List</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="tabs sticky" role="tablist" aria-label="Wine and spirits list" data-tabs="ws">
          <button role="tab" id="ws-t-cocktails" aria-selected="true" aria-controls="ws-cocktails" data-tab="signature-cocktails">Signature Cocktails</button>
          <button role="tab" id="ws-t-wine" aria-selected="false" aria-controls="ws-wine" data-tab="wine">Wine</button>
          <button role="tab" id="ws-t-beer" aria-selected="false" aria-controls="ws-beer" data-tab="craft-beer">Craft Beer</button>
          <button role="tab" id="ws-t-spirits" aria-selected="false" aria-controls="ws-spirits" data-tab="premium-spirits">Premium Spirits</button>
        </div>
        <div className="tabpanel" id="ws-cocktails" role="tabpanel" aria-labelledby="ws-t-cocktails" data-tab-panel="signature-cocktails"></div>
        <div className="tabpanel" id="ws-wine" role="tabpanel" aria-labelledby="ws-t-wine" data-tab-panel="wine"></div>
        <div className="tabpanel" id="ws-beer" role="tabpanel" aria-labelledby="ws-t-beer" data-tab-panel="craft-beer"></div>
        <div className="tabpanel" id="ws-spirits" role="tabpanel" aria-labelledby="ws-t-spirits" data-tab-panel="premium-spirits"></div>
      </div></div>
    </section>
  );
}
