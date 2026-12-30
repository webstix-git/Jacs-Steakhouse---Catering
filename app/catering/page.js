export const metadata = { title: "Catering Services | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="catering" data-title="Catering Services | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="marbling2" alt="" style={{"objectPosition": "center 45%"}} src="/images/marbling2.jpg" width="750" height="1000" decoding="async" /><div className="wrap"><h1 tabIndex="-1"><span className="sc">Catering</span> Services</h1><p className="lead">Bring the JAC's experience to your next event.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Catering Services</p></div></div>
      <div className="sec"><div className="wrap split">
        <div>
          <p className="eyebrow">Full-service, on-site catering</p>
          <h2>The Quality and <span className="sc">Hospitality</span> of JAC's, at Your Gathering</h2>
          <p>Enjoy the quality food and genuine hospitality of JAC's Steakhouse at your next gathering. We offer full-service, on-site catering for special occasions, corporate events, celebrations and private gatherings.</p>
          <ul className="check"><li><b>Minimum of 20 guests</b></li><li><b>At least two weeks' advance notice</b> requested</li><li>Customizable per-plate menu options or buffet-style service</li><li>Special requests from our dinner menu, arranged in advance</li></ul>
          <div className="btn-row"><a className="btn" href="/catering-packages">Catering Menu Packages</a><a className="btn outline" href="/contact">Send an Inquiry</a></div>
        </div>
        <div className="framed"><img className="photo r43" data-img="hero" alt="Platter of plated ribeye steaks with mashed potatoes and vegetables" src="/images/hero.jpg" width="1430" height="1100" decoding="async" /><div className="seal"><b>Gather</b><span>At Your Event</span></div></div>
      </div></div>
      <div className="sec bg-black bar-sec" data-mark="Celebrate"><div className="wrap center">
        <p className="eyebrow">Call to inquire</p>
        <h2>Let's Talk About Your <span className="sc">Event</span></h2>
        <p className="lead">Contact us to discuss your event, menu options and catering needs.</p>
        <div className="grid-2" style={{"maxWidth": "760px", "margin": "24px auto 0"}}>
          <div className="bar-col"><p className="eyebrow" style={{"marginBottom": ".3rem"}}>La Crosse</p><a className="big-phone" href="tel:+16085190575">608-519-0575</a></div>
          <div className="bar-col"><p className="eyebrow" style={{"marginBottom": ".3rem"}}>Tomah</p><a className="big-phone" href="tel:+16083724136">608-372-4136</a></div>
        </div>
      </div></div>
    </section>
  );
}
