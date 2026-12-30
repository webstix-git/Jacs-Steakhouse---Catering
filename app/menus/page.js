export const metadata = { title: "Dining Menus | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="menus" data-title="Dining Menus | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="hero" alt="" style={{"objectPosition": "center 42%"}} src="/images/hero.jpg" width="1430" height="1100" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Dining <span className="sc">Menus</span></h1><p className="lead">Aged steaks, seafood, pasta and handcrafted drinks. Each location has its own menu.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Dining Menus</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="grid-3">
        <a className="tile" href="/menu-la-crosse"><img data-img="blueCheeseStripNew" alt="" src="/images/blueCheeseStripNew.jpg" width="659" height="693" decoding="async" /><div><h3>La Crosse Menu</h3><p>Dinner, lunch and happy hour at JAC's Signature Steakhouse.</p><span className="go">View menu →</span></div></a>
        <a className="tile" href="/menu-tomah"><img data-img="dinnerForTwoNew" alt="" src="/images/dinnerForTwoNew.jpg" width="530" height="693" decoding="async" /><div><h3>Tomah Menu</h3><p>Dinner at JAC's Steakhouse, plus Friday fish fry and Saturday prime rib.</p><span className="go">View menu →</span></div></a>
        <a className="tile" href="/wine-spirits"><img data-img="salmonCocktail" alt="" style={{"objectPosition": "right 20%"}} src="/images/salmonCocktail.jpg" width="520" height="693" decoding="async" /><div><h3>Wine & Spirits List</h3><p>Signature cocktails, wine, craft beer and premium spirits.</p><span className="go">View list →</span></div></a>
        </div>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap"><p style={{"margin": "0"}}>Gluten-free options are available. Please inform your server of any dietary restrictions or allergies. Our kitchen handles gluten-containing ingredients, and cross-contact is possible.</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="sec-head"><p className="eyebrow">How the menus differ</p><h2>Choose the <span className="sc">Location</span> First</h2></div>
        <div className="grid-2">
          <div className="info"><h3>La Crosse</h3><p className="muted">Dinner, lunch and happy hour. Happy hour is in the bar area only, Tuesday through Thursday, 4 pm to 6 pm. The plate charge for an entrée includes potato, chef’s vegetable and the salad bar. Tables of seven or more are subject to 20% gratuity. Card payments are priced 3.5% higher than the cash prices on the menu.</p><div className="btn-row"><a className="btn" href="/menu-la-crosse">La Crosse Menu</a></div></div>
          <div className="info"><h3>Tomah</h3><p className="muted">Dinner, including Friday Fish Fry and Saturday Night Prime Rib, plus a special New Year’s Eve menu. Entrées include potato, chef’s vegetable and one trip to the soup and salad bar. Gratuity may be charged on tables of 6 or more, and those tables receive one check. Both cash and card totals are shown before payment.</p><div className="btn-row"><a className="btn" href="/menu-tomah">Tomah Menu</a></div></div>
        </div>
      </div></div>
      <div className="sec bg-black bar-sec" data-mark="Cheers"><div className="wrap center">
        <p className="eyebrow">At both locations</p>
        <h2>Cocktails, Wine & <span className="sc">Spirits</span></h2>
        <p className="lead">Old Fashioneds, specialty drinks, martinis, mocktails, house and bottle wines, craft beer and premium spirits. Ask your server about the specialty drink.</p>
        <div className="btn-row"><a className="btn light" href="/wine-spirits">View Wine & Spirits List</a></div>
      </div></div>
    </section>
  );
}
