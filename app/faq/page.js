import { faqListHtml } from '../../lib/content-html';

export const metadata = { title: "FAQ | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="faq" data-title="FAQ | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="signatureRoom" alt="" style={{"objectPosition": "center 48%"}} src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Frequently Asked <span className="sc">Questions</span></h1><p className="lead">Answers about visiting, hours, menus, payment, the restaurant, catering and private dining.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Resources / FAQ</p></div></div>
      <div className="sec"><div className="wrap faq" style={{"maxWidth": "900px"}}>
        <div id="faqList" dangerouslySetInnerHTML={{ __html: faqListHtml() }} />
      </div></div>
      <div className="sec-tight bg-grey center cta-frame"><div className="wrap"><div className="orn" aria-hidden="true"><i></i></div><h3>Still Have a Question?</h3><p>Email <a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p><div className="btn-row"><a className="btn" href="/contact">Contact Us</a></div></div></div>
    </section>
  );
}
