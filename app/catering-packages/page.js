import { BuffetIllu, CalendarIllu, DiningPlateIllu } from '../../components/CateringIllu';

export const metadata = { title: "Catering Menu Packages | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="catering-packages" data-title="Catering Menu Packages | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="cateringSteaks" alt="" style={{"objectPosition": "center 48%"}} src="/images/cateringSteaks.jpg" width="1024" height="787" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Catering Menu <span className="sc">Packages</span></h1><p className="lead">Personalize the menu for your event. Call to inquire.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/catering">Catering Services</a> / Catering Menu Packages</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="split">
          <p className="lead muted">Choose a catering style to see how that option works. Both styles are full-service and on-site, with a minimum of 20 guests and at least two weeks’ notice.</p>
          <div className="framed"><img className="photo r43" data-img="tmCateringLine" alt="JAC's catering buffet with salads, bread and desserts" src="/images/tmCateringLine.jpg" width="960" height="720" decoding="async" /><div className="seal"><b>On Site</b><span>Full Service</span></div></div>
        </div>
        <div className="grid-2 cat-opts" role="tablist" aria-label="Catering package options" data-cat-tabs>
          <button type="button" className="info cat-opt" role="tab" id="cat-t-plate" aria-selected="true" aria-controls="cat-plate" data-cat="plate">
            <DiningPlateIllu />
            <p className="eyebrow">Option one</p>
            <h3>Customizable Per-Plate Menu</h3>
            <p className="muted">A specific catering menu allows guests to personalize selections for their events. These options are priced per plate.</p>
          </button>
          <button type="button" className="info cat-opt" role="tab" id="cat-t-buffet" aria-selected="false" aria-controls="cat-buffet" data-cat="buffet">
            <BuffetIllu />
            <p className="eyebrow">Option two</p>
            <h3>Buffet-Style Menu</h3>
            <p className="muted">A buffet-style menu is also available for events that call for a relaxed, family-style service.</p>
          </button>
        </div>

        <div className="cat-panel" id="cat-plate" role="tabpanel" aria-labelledby="cat-t-plate">
          <div className="sec-head" style={{"marginTop": "40px"}}><p className="eyebrow">Option one details</p><h2>Per-Plate <span className="sc">Catering</span></h2></div>
          <div className="split top">
            <div>
              <p>The customizable per-plate menu is built around individual place settings. Guests receive a plated meal, and the menu can be personalized for the event rather than served family-style down the table.</p>
              <p>This option is priced per plate. Call with your guest count, date and the style of gathering so the kitchen can confirm current plate pricing and the selections available for your date.</p>
              <ul className="check">
                <li>Individual plated service</li>
                <li>Menu personalized for the event</li>
                <li>Priced per plate</li>
                <li>Dinner-menu special requests welcome with advance notice</li>
              </ul>
            </div>
            <div className="info">
              <DiningPlateIllu />
              <h3>How to Book Per-Plate Catering</h3>
              <p className="muted">Share the occasion, expected guest count, date and any dietary notes. We will walk through plate options and any dinner-menu items you would like added.</p>
              <p style={{"marginTop": "1rem"}}><b>Call to inquire:</b></p>
              <p style={{"margin": "0"}}>La Crosse: <a href="tel:+16085190575">608-519-0575</a></p>
              <p>Tomah: <a href="tel:+16083724136">608-372-4136</a></p>
              <a className="btn" href="/contact">Send an Inquiry</a>
            </div>
          </div>
        </div>

        <div className="cat-panel" id="cat-buffet" role="tabpanel" aria-labelledby="cat-t-buffet" hidden>
          <div className="sec-head" style={{"marginTop": "40px"}}><p className="eyebrow">Option two details</p><h2>Buffet-Style <span className="sc">Catering</span></h2></div>
          <div className="split top">
            <div>
              <p>The buffet-style menu is available for events that call for a relaxed, family-style service. Guests serve themselves from the spread, which suits gatherings where people mingle rather than sit for a formal plated course.</p>
              <p>Call with your guest count, date and the pace of the event. The team will confirm buffet selections, setup and whether a dinner-menu special request should be added in advance.</p>
              <ul className="check">
                <li>Relaxed, family-style service</li>
                <li>Guests serve themselves from the buffet</li>
                <li>Fits mingling celebrations and casual events</li>
                <li>Dinner-menu special requests welcome with advance notice</li>
              </ul>
            </div>
            <div className="info">
              <BuffetIllu />
              <h3>How to Book Buffet Catering</h3>
              <p className="muted">Tell us the occasion, guest count, date and whether you prefer a more casual flow. We will confirm buffet details and any extra items from the dinner menu.</p>
              <p style={{"marginTop": "1rem"}}><b>Call to inquire:</b></p>
              <p style={{"margin": "0"}}>La Crosse: <a href="tel:+16085190575">608-519-0575</a></p>
              <p>Tomah: <a href="tel:+16083724136">608-372-4136</a></p>
              <a className="btn" href="/contact">Send an Inquiry</a>
            </div>
          </div>
        </div>

        <div className="split top" style={{"marginTop": "48px"}}>
          <div>
            <h2>Making Your Event <span className="sc">Extra Special</span></h2>
            <p>Our team is happy to work with you to make your event extra special. You may request an item from our dinner service menu that is not listed among the catering options, provided you communicate the request in advance.</p>
            <p>Browse the <a href="/menu-la-crosse">La Crosse</a> and <a href="/menu-tomah">Tomah</a> dinner menus for ideas.</p>
          </div>
          <div className="info"><h3>Before You Book</h3>
            <CalendarIllu />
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
