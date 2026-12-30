export const metadata = { title: "About Us | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="about" data-title="About Us | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="marbling4" alt="" style={{"objectPosition": "center 45%"}} src="/images/marbling4.jpg" width="750" height="1000" decoding="async" /><div className="wrap"><h1 tabIndex="-1">About <span className="sc">JAC's</span></h1><p className="lead">A great steak is the culmination of years of experience, an appreciation for quality and a passion for doing things right.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / About Us</p></div></div>
      <div className="sec"><div className="wrap split">
        <div>
          <p className="eyebrow">A Cut Above. A Wisconsin Tradition.</p>
          <h2>An Elevated Wisconsin <span className="sc">Supper Club</span></h2>
          <p>Today, both JAC's locations pair the warmth of a classic supper club with the culinary craftsmanship of a premier steakhouse. Expertly aged steaks, thoughtfully prepared seafood and chef-inspired dishes complement a traditional salad bar and handcrafted Old Fashioneds.</p>
          <p>Whether you're celebrating a milestone, catching up with friends or enjoying a well-deserved night out, there's always a place for you at JAC's.</p>
        </div>
        <div className="framed"><img className="photo r43" data-img="marbling4" alt="Well-marbled ribeye steaks on a cutting board" style={{"objectPosition": "center 35%"}} src="/images/marbling4.jpg" width="750" height="1000" decoding="async" /><div className="seal"><b>Supper Club</b><span>Wisconsin Style</span></div></div>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap grid-3">
        <div className="pillar"><h3>Knowing Quality</h3><p>With over 15 years in the meat industry, Jennifer and Chris understand cuts, marbling, aging, tenderness and flavor.</p></div>
        <div className="pillar"><h3>Genuine Hospitality</h3><p>They love preparing great food, getting to know their guests and making people feel welcome.</p></div>
        <div className="pillar"><h3>Family-Run, Locally Loved</h3><p>The name was chosen by their daughter Jessica: JAC's, for Jennifer And Chris.</p></div>
      </div></div>
      <div className="sec"><div className="wrap grid-2">
        <a className="tile" href="/our-story"><img data-img="storefront" alt="" style={{"objectPosition": "center 65%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /><div><h3>Our Story</h3><p>From a meat business to two steakhouses.</p><span className="go">Read more →</span></div></a>
        <a className="tile" href="/chefs-table"><img data-img="scallops" alt="" src="/images/scallops.jpg" width="520" height="693" decoding="async" /><div><h3>The Chef's Table</h3><p>Meet the culinary team behind JAC's.</p><span className="go">Meet the team →</span></div></a>
      </div></div>
    </section>
  );
}
