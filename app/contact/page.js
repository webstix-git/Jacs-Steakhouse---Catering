export const metadata = { title: "Contact Us | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="contact" data-title="Contact Us | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="signatureRoom" alt="" style={{"objectPosition": "center 50%"}} src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="wrap"><h1 tabIndex="-1"><span className="sc">Contact</span> Us</h1><p className="lead">Questions, catering, private events or feedback? We'd love to hear from you.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Contact Us</p></div></div>
      <div className="sec"><div className="wrap split top c-split">
        <div className="form-box">
          <h2>Send Us a <span className="sc">Message</span></h2>
          <p className="muted">For table reservations, book La Crosse on <a href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">OpenTable</a> or<br />call Tomah at <a href="tel:+16083724136">608-372-4136</a>.</p>
          <p className="req-note">Fields Marked With An Asterisk (<i aria-hidden="true">*</i>) Are Required.</p>
          <form className="form" id="contactForm" noValidate>
            <div className="full"><div className="status" id="formStatus" role="alert" aria-live="assertive" tabIndex="-1" hidden></div></div>
            <div className="field"><label htmlFor="f-name">Name <i aria-hidden="true">*</i></label><input id="f-name" name="name" type="text" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="f-email">Email <i aria-hidden="true">*</i></label><input id="f-email" name="email" type="email" autoComplete="email" required /></div>
            <div className="field"><label htmlFor="f-phone">Phone number <i aria-hidden="true">*</i></label><input id="f-phone" name="phone" type="tel" autoComplete="tel" required /></div>
            <div className="field"><label htmlFor="f-loc">Location <i aria-hidden="true">*</i></label><select id="f-loc" name="location" required><option value="">Select a location</option><option>Tomah</option><option>La Crosse</option><option>Not sure / Both</option></select></div>
            <div className="field"><label htmlFor="f-type">Inquiry type <i aria-hidden="true">*</i></label><select id="f-type" name="inquiry_type" required><option value="">Select a topic</option><option>General question</option><option>Catering</option><option>Private dining</option><option>Feedback</option><option>Other</option></select></div>
            <div className="field"><label htmlFor="f-guests">Guests (if an event)</label><input id="f-guests" name="guests" type="number" min="1" inputMode="numeric" /></div>
            <div className="field"><label htmlFor="f-date">Event date (optional)</label><input id="f-date" name="event_date" type="date" /></div>
            <div className="field hp" aria-hidden="true"><label htmlFor="f-hp">Leave this field empty</label><input id="f-hp" name="_honey" type="text" tabIndex="-1" autoComplete="off" /></div>
            <div className="field full"><label htmlFor="f-msg">Message</label><textarea id="f-msg" name="message"></textarea></div>
            <div className="full"><button className="btn" type="submit" id="submitBtn">Submit Inquiry</button></div>
          </form>
        </div>
        <aside>
          <div className="info"><h3>La Crosse</h3><p>JAC's Signature Steakhouse<br />200 Main St.<br />Ste 101<br />La Crosse, WI 54601</p><a className="big-phone" href="tel:+16085190575">608-519-0575</a><div className="hours"><h4>Business Hours</h4><dl><dt>Operating days</dt><dd>Tue to Sat</dd><dt>Opens</dt><dd>4 PM</dd><dt>Weekday food service ends</dt><dd>8 PM</dd><dt>Weekend food service ends</dt><dd>9 PM</dd></dl></div><div className="btn-row"><a className="btn" href="/menu-la-crosse">View La Crosse Menu</a><a className="btn outline" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">Reserve a Table – OpenTable</a></div></div>
          <div className="info" style={{"marginTop": "20px"}}><h3>Tomah</h3><p>JAC's Steakhouse<br />309 Superior Ave.<br />Tomah, WI 54660</p><a className="big-phone" href="tel:+16083724136">608-372-4136</a><div className="hours"><h4>Business Hours</h4><dl><dt>Operating days</dt><dd>Tue to Sat</dd><dt>Opens</dt><dd>3 PM</dd><dt>Weekday food service ends</dt><dd>8 PM</dd><dt>Weekend food service ends</dt><dd>9 PM</dd></dl></div><div className="btn-row"><a className="btn" href="/menu-tomah">View Tomah Menu</a><span><a className="btn outline" href="tel:+16083724136">Call for Reservations</a><span className="btn-note">For parties of 5 or more</span></span></div></div>
          <div className="info" style={{"marginTop": "20px"}}><h3>Email</h3><p style={{"margin": "0"}}><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p></div>
        </aside>
      </div></div>
    </section>
  );
}
