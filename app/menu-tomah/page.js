export const metadata = { title: "Tomah Menu | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="menu-tomah" data-title="Tomah Menu | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="bluecheeseFilet" alt="" style={{"objectPosition": "center 45%"}} src="/images/bluecheeseFilet.jpg" width="520" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Tomah <span className="sc">Menu</span></h1><p className="lead">JAC's Steakhouse<br />309 Superior Ave.<br />Tomah, WI 54660</p>
        <div className="btn-row"><span><a className="btn outline-light" href="tel:+16083724136">Call for Reservations</a><span className="btn-note on-dark">For parties of 5 or more</span></span></div></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/menus">Dining Menus</a> / Tomah Menu</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="photo-strip"><div className="zoom"><img data-img="dinnerForTwo" alt="Two plated steak dinners" src="/images/dinnerForTwo.jpg" width="530" height="693" decoding="async" /></div><div className="zoom"><img data-img="bluecheeseFilet" alt="Steak topped with blue cheese" src="/images/bluecheeseFilet.jpg" width="520" height="693" decoding="async" /></div><div className="zoom"><img data-img="cheesecake2" alt="Cheesecake with caramel and whipped cream" src="/images/cheesecake2.jpg" width="520" height="693" decoding="async" /></div></div>
        <p className="menu-intro">Gluten-free options are available. Please inform your server of any dietary restrictions or allergies. Our kitchen handles gluten-containing ingredients, and cross-contact is possible.</p>
        <div className="tabs sticky" role="tablist" aria-label="Tomah menus" data-tabs="tm">
          <button role="tab" id="tm-t-dinner" aria-selected="true" aria-controls="tm-dinner" data-tab="dinner">Dinner Menu</button>
          <button role="tab" id="tm-t-nye" aria-selected="false" aria-controls="tm-nye" data-tab="new-years-eve">New Year's Eve</button>
        </div>
        <div className="tabpanel" id="tm-dinner" role="tabpanel" aria-labelledby="tm-t-dinner" data-tab-panel="dinner"></div>
        <div className="tabpanel" id="tm-nye" role="tabpanel" aria-labelledby="tm-t-nye" data-tab-panel="new-years-eve"></div>
      </div></div>
    </section>
  );
}
