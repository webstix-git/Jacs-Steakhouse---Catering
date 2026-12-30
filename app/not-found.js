export const metadata = { title: "Page Not Found | JAC's Steakhouse" };

export default function NotFound() {
  return (
    <section className="page" data-page="404" data-title="Page Not Found | JAC's Steakhouse">
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Page Not Found</p></div></div>
      <div className="sec nf"><div className="wrap center">
        <p className="big-num" aria-hidden="true">404</p>
        <h1 tabIndex="-1" style={{"fontSize": "clamp(1.8rem,4vw,2.8rem)"}}>This Page Isn't on the <span className="sc">Menu</span></h1>
        <p className="lead">The page you're looking for may have moved or no longer exists. Let's get you back to the table.</p>
        <div className="btn-row"><a className="btn" href="/">Back to Home</a><a className="btn outline" href="/menus">View Menus</a><a className="btn outline" href="/contact">Contact Us</a></div>
      </div></div>
    </section>
  );
}
