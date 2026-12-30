export const metadata = { title: "Private Dining Rooms | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="private-dining" data-title="Private Dining Rooms | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="signatureRoom" alt="" style={{"objectPosition": "center 50%"}} src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Private <span className="sc">Dining</span> Rooms</h1><p className="lead">Make your next occasion a signature experience. Exclusive dining areas at both locations accommodate large parties.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Private Dining Rooms</p></div></div>
      <div className="sec bg-grey"><div className="wrap center">
        <div className="orn" aria-hidden="true"><i></i></div>
        <p className="pd-intro">From rehearsal dinners and corporate gatherings to holiday parties, birthdays and anniversary celebrations, our private dining rooms provide the perfect setting where exceptional food and genuine Wisconsin hospitality come together. Reserve a space for a few hours or for an entire day.</p>
      </div></div>
      <div className="sec-tight"><div className="wrap split">
        <div className="info"><p className="eyebrow">La Crosse</p><h2>The <span className="sc">Signature</span> Room</h2>
          <p>Located on the upper level of JAC's Signature Steakhouse, The Signature Room offers an intimate private dining experience for gatherings of up to 40 guests.</p>
          <dl><dt>Capacity</dt><dd>Up to 40 guests</dd><dt>Please note</dt><dd>This space is accessed by stairs.</dd></dl>
          <div className="btn-row"><a className="btn" href="tel:+16085190575">Call La Crosse</a><a className="btn outline" href="/la-crosse">La Crosse Location</a></div></div>
        <div className="framed"><img className="photo r43" data-img="signatureRoom" alt="Upper-level dining room at JAC's Signature Steakhouse in La Crosse" src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="seal"><b>Up to 40</b><span>Guests</span></div></div>
      </div></div>
      <div className="sec"><div className="wrap split rev">
        <div className="info"><p className="eyebrow">Tomah</p><h2>The <span className="sc">Reserve</span> Room</h2>
          <p>Located on the lower level of JAC's Steakhouse, The Reserve Room offers a private setting for gatherings of up to 55 guests. The space features its own bar and a restroom on the same level.</p>
          <dl><dt>Capacity</dt><dd>Up to 55 guests</dd><dt>Please note</dt><dd>This space is accessed by stairs.</dd></dl>
          <div className="btn-row"><a className="btn" href="tel:+16083724136">Call Tomah</a><a className="btn outline" href="/tomah">Tomah Location</a></div></div>
        <div className="framed"><img className="photo r43" data-img="bluecheeseStrip" alt="Blue cheese New York strip steak, a dish served at JAC's Tomah" src="/images/bluecheeseStrip.jpg" width="659" height="693" decoding="async" /><div className="seal"><b>Up to 55</b><span>Guests</span></div></div>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap grid-2">
        <div><h3>Perfect For</h3><ul className="check"><li>Rehearsal dinners</li><li>Corporate gatherings</li><li>Holiday parties</li><li>Birthdays</li><li>Anniversary celebrations</li></ul></div>
        <div><h3>Plan Your Event</h3><p className="muted">Contact the location where you'd like to host your event to discuss dates, menu and details. You can also send us a note and we'll follow up.</p><a className="btn" href="/contact">Send an Inquiry</a></div>
      </div></div>
    </section>
  );
}
