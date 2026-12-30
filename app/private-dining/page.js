import { DiningIllu } from '../../components/LineIllu';

export const metadata = { title: "Private Dining Rooms | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="private-dining" data-title="Private Dining Rooms | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="lcEventRoom" alt="" style={{"objectPosition": "center 46%"}} src="/images/lcEventRoom.jpg" width="2048" height="1536" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Private <span className="sc">Dining</span> Rooms</h1><p className="lead">Make your next occasion a signature experience. Exclusive dining areas at both locations accommodate large parties.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Private Dining Rooms</p></div></div>
      <div className="sec bg-grey"><div className="wrap center">
        <DiningIllu />
        <div className="orn" aria-hidden="true"><i></i></div>
        <p className="pd-intro">From rehearsal dinners and corporate gatherings to holiday parties, birthdays and anniversary celebrations, our private dining rooms provide the perfect setting where exceptional food and genuine Wisconsin hospitality come together. Reserve a space for a few hours or for an entire day.</p>
      </div></div>
      <div className="sec-tight"><div className="wrap split">
        <div className="info"><p className="eyebrow">La Crosse</p><h2>The <span className="sc">Signature</span> Room</h2>
          <p>Located on the upper level of JAC's Signature Steakhouse, The Signature Room offers an intimate private dining experience for gatherings of up to 40 guests.</p>
          <dl><dt>Capacity</dt><dd>Up to 40 guests</dd><dt>Please note</dt><dd>This space is accessed by stairs.</dd></dl>
          <div className="btn-row"><a className="btn" href="tel:+16085190575">Call La Crosse</a><a className="btn outline" href="/la-crosse">La Crosse Location</a></div></div>
        <div className="framed"><img className="photo r43" data-img="lcSetTables" alt="Banquet tables set for a private dinner in La Crosse" src="/images/lcSetTables.jpg" width="2048" height="1536" decoding="async" /><div className="seal"><b>Up to 40</b><span>Guests</span></div></div>
      </div></div>
      <div className="sec"><div className="wrap split rev">
        <div className="info"><p className="eyebrow">Tomah</p><h2>The <span className="sc">Reserve</span> Room</h2>
          <p>Located on the lower level of JAC's Steakhouse, The Reserve Room offers a private setting for gatherings of up to 55 guests. The space features its own bar and a restroom on the same level.</p>
          <dl><dt>Capacity</dt><dd>Up to 55 guests</dd><dt>Please note</dt><dd>This space is accessed by stairs.</dd></dl>
          <div className="btn-row"><a className="btn" href="tel:+16083724136">Call Tomah</a><a className="btn outline" href="/tomah">Tomah Location</a></div></div>
        <div className="framed"><img className="photo r43" data-img="reserveRoom" alt="The Reserve Room at JAC's Steakhouse in Tomah" src="/images/reserveRoom.jpg" width="768" height="1024" decoding="async" /><div className="seal"><b>Up to 55</b><span>Guests</span></div></div>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap grid-2">
        <div><h3>Perfect For</h3><ul className="check"><li>Rehearsal dinners</li><li>Corporate gatherings</li><li>Holiday parties</li><li>Birthdays</li><li>Anniversary celebrations</li></ul></div>
        <div><h3>Plan Your Event</h3><p className="muted">Contact the location where you'd like to host your event to discuss dates, menu and details. You can also send us a note and we'll follow up.</p><a className="btn" href="/contact">Send an Inquiry</a></div>
      </div></div>
      <div className="sec"><div className="wrap">
        <div className="sec-head"><DiningIllu /><p className="eyebrow">Before you reserve</p><h2>What to <span className="sc">Know</span></h2></div>
        <div className="grid-3">
          <div className="info"><h3>Access</h3><p className="muted">The Signature Room is on the upper level in La Crosse. The Reserve Room is on the lower level in Tomah. Both spaces are accessed by stairs. Call the location if you have questions about access.</p></div>
          <div className="info"><h3>Length of Stay</h3><p className="muted">Reserve a private dining space for a few hours or for an entire day. Share your preferred date, start time and guest count when you call.</p></div>
          <div className="info"><h3>Menu</h3><p className="muted">Private events can draw from the dinner menus at each location. For groups of 20 or more away from the restaurant, full-service catering is also available.</p></div>
        </div>
        <div className="btn-row"><a className="btn" href="tel:+16085190575">Call La Crosse</a><a className="btn outline" href="tel:+16083724136">Call Tomah</a><a className="btn outline" href="/catering">Catering Services</a></div>
      </div></div>
    </section>
  );
}
