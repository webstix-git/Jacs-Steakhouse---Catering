export const metadata = { title: "Dining Menus | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="menus" data-title="Dining Menus | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="bluecheeseStrip" alt="" style={{"objectPosition": "center 45%"}} src="/images/bluecheeseStrip.jpg" width="659" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Dining <span className="sc">Menus</span></h1><p className="lead">Aged steaks, seafood, pasta and handcrafted drinks. Each location has its own menu.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Dining Menus</p></div></div>
      <div className="sec"><div className="wrap grid-3">
        <a className="tile" href="/menu-la-crosse"><img data-img="bluecheeseStrip" alt="" src="/images/bluecheeseStrip.jpg" width="659" height="693" decoding="async" /><div><h3>La Crosse Menu</h3><p>Dinner, lunch and happy hour at JAC's Signature Steakhouse.</p><span className="go">View menu →</span></div></a>
        <a className="tile" href="/menu-tomah"><img data-img="dinnerForTwo" alt="" src="/images/dinnerForTwo.jpg" width="530" height="693" decoding="async" /><div><h3>Tomah Menu</h3><p>Dinner at JAC's Steakhouse, plus Friday fish fry and Saturday prime rib.</p><span className="go">View menu →</span></div></a>
        <a className="tile" href="/wine-spirits"><img data-img="salmon" alt="" style={{"objectPosition": "right 20%"}} src="/images/salmon.jpg" width="520" height="693" decoding="async" /><div><h3>Wine & Spirits List</h3><p>Signature cocktails, wine, craft beer and premium spirits.</p><span className="go">View list →</span></div></a>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap"><p style={{"margin": "0"}}>Gluten-free options are available. Please inform your server of any dietary restrictions or allergies. Our kitchen handles gluten-containing ingredients, and cross-contact is possible.</p></div></div>
    </section>
  );
}
