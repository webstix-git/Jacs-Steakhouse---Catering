export const metadata = { title: "FAQ | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="faq" data-title="FAQ | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="cheesecake2" alt="" style={{"objectPosition": "center 45%"}} src="/images/cheesecake2.jpg" width="520" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Frequently Asked <span className="sc">Questions</span></h1><p className="lead">Quick answers about reservations, menus, catering and private dining.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Resources / FAQ</p></div></div>
      <div className="sec"><div className="wrap faq" style={{"maxWidth": "900px"}} id="faqList"></div></div>
      <div className="sec-tight bg-grey center cta-frame"><div className="wrap"><div className="orn" aria-hidden="true"><i></i></div><h3>Still Have a Question?</h3><div className="btn-row"><a className="btn" href="/contact">Contact Us</a></div></div></div>
    </section>
  );
}
