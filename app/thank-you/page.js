import { PlaceSettingIllu } from '../../components/LineIllu';

export const metadata = { title: "Thank You | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="thank-you" data-title="Thank You | JAC's Steakhouse">
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/contact">Contact Us</a> / Thank You</p></div></div>
      <div className="sec nf"><div className="wrap center">
        <PlaceSettingIllu />
        <p className="eyebrow">Message received</p>
        <h1 tabIndex="-1"><span className="sc">Thank You!</span></h1>
        <p className="lead">Your message is on its way to the JAC's team. We'll be in touch as soon as we can. For anything urgent, please call us directly.</p>
        <p><a href="tel:+16085190575">La Crosse 608-519-0575</a>  ·  <a href="tel:+16083724136">Tomah 608-372-4136</a></p>
        <p><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p>
        <div className="btn-row"><a className="btn" href="/">Back to Home</a><a className="btn outline" href="/menus">View Menus</a></div>
      </div></div>
    </section>
  );
}
