import { DiningPlateIllu, PhoneIllu, PlateIllu } from '../../components/CateringIllu';

export const metadata = { title: "Catering Services | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="catering" data-title="Catering Services | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="tmCateringLine" alt="" style={{"objectPosition": "center 42%"}} src="/images/tmCateringLine.jpg" width="960" height="720" decoding="async" /><div className="wrap"><h1 tabIndex="-1"><span className="sc">Catering</span> Services</h1><p className="lead">Bring the JAC's experience to your next event.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Catering Services</p></div></div>
      <div className="sec"><div className="wrap split">
        <div>
          <PlateIllu />
          <p className="eyebrow">Full-service, on-site catering</p>
          <h2>The Quality and <span className="sc">Hospitality</span> of JAC's, at Your Gathering</h2>
          <p>Enjoy the quality food and genuine hospitality of JAC's Steakhouse at your next gathering. We offer full-service, on-site catering for special occasions, corporate events, celebrations and private gatherings.</p>
          <ul className="check"><li><b>Minimum of 20 guests</b></li><li><b>At least two weeks' advance notice</b> requested</li><li>Customizable per-plate menu options or buffet-style service</li><li>Special requests from our dinner menu, arranged in advance</li></ul>
          <div className="btn-row"><a className="btn" href="/catering-packages">Catering Menu Packages</a><a className="btn outline" href="/contact">Send an Inquiry</a></div>
        </div>
        <div className="framed"><img className="photo r43" data-img="tmMeatCheeseBoard" alt="Catering board of meats, cheeses, grapes and rosemary" src="/images/tmMeatCheeseBoard.jpg" width="960" height="720" decoding="async" /><div className="seal"><b>Gather</b><span>At Your Event</span></div></div>
      </div></div>
      <div className="sec bg-grey"><div className="wrap">
        <div className="sec-head"><p className="eyebrow">How catering works</p><h2>From Inquiry to <span className="sc">Service</span></h2></div>
        <div className="grid-3">
          <div className="info"><PhoneIllu /><p className="eyebrow">01</p><h3>Call or Write</h3><p className="muted">Contact La Crosse or Tomah with the date, guest count, venue and the kind of gathering you are planning. A minimum of 20 guests and at least two weeks’ notice are required.</p></div>
          <div className="info"><PlateIllu /><p className="eyebrow">02</p><h3>Choose a Style</h3><p className="muted">Select a customizable per-plate menu or a buffet-style menu. You may also request an item from the dinner service menu if you ask in advance.</p></div>
          <div className="info"><DiningPlateIllu /><p className="eyebrow">03</p><h3>We Serve On Site</h3><p className="muted">Catering is full-service and on-site for special occasions, corporate events, celebrations and private gatherings. The team brings JAC's food and hospitality to your event.</p></div>
        </div>
        <div className="btn-row"><a className="btn" href="/catering-packages">See catering styles</a></div>
      </div></div>
      <div className="sec"><div className="wrap split">
        <div className="framed"><img className="photo r43" data-img="brusselsSprouts" alt="Roasted Brussels sprouts with bacon and Parmesan" src="/images/brusselsSprouts.jpg" width="520" height="693" decoding="async" /><div className="seal"><b>20+</b><span>Guests</span></div></div>
        <div>
          <h2>Occasions We <span className="sc">Cater</span></h2>
          <p>Full-service catering is available for special occasions, corporate events, celebrations and private gatherings. If you would rather host at the restaurant, private dining rooms are available at both locations.</p>
          <ul className="check"><li>Special occasions and celebrations</li><li>Corporate events</li><li>Private gatherings</li><li>Dinner-menu special requests, arranged in advance</li></ul>
          <div className="btn-row"><a className="btn outline" href="/private-dining">Private Dining</a><a className="btn outline" href="/contact">Send an Inquiry</a></div>
        </div>
      </div></div>
      <div className="sec bg-black center cta-img"><img data-img="duckWontons" alt="" style={{"objectPosition": "center 50%"}} src="/images/duckWontons.jpg" width="1024" height="768" decoding="async" /><div className="wrap">
        <p className="eyebrow">Call to inquire</p>
        <h2>Let's Talk About Your <span className="sc">Event</span></h2>
        <p className="lead">Contact us to discuss your event, menu options and catering needs. Email <a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a>.</p>
        <div className="grid-2" style={{"maxWidth": "760px", "margin": "24px auto 0"}}>
          <div className="bar-col"><p className="eyebrow" style={{"marginBottom": ".3rem"}}>La Crosse</p><a className="big-phone" href="tel:+16085190575">608-519-0575</a></div>
          <div className="bar-col"><p className="eyebrow" style={{"marginBottom": ".3rem"}}>Tomah</p><a className="big-phone" href="tel:+16083724136">608-372-4136</a></div>
        </div>
      </div></div>
    </section>
  );
}
