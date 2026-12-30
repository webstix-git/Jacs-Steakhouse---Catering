export const metadata = { title: "Our Story | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="our-story" data-title="Our Story | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="storefront" alt="" style={{"objectPosition": "center 70%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Our <span className="sc">Story</span></h1><p className="lead">The name JAC's comes from Jennifer And Chris: the heart behind it all.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/about">About Us</a> / Our Story</p></div></div>
      <div className="sec"><div className="wrap split top">
        <div>
          <h2>Two <span className="sc">Passions,</span> One <span className="sc">Table</span></h2>
          <p>For owners Jennifer and Chris Popp, an appreciation for quality began long before they opened their first steakhouse. From 2009 to 2019, they owned and operated a slaughterhouse, developing firsthand expertise in quality cuts, marbling, aging, tenderness and flavor. They understand that an exceptional steak begins long before it reaches the grill.</p>
          <p>During eight years operating a bar and grill in Ontario, Wisconsin, Jennifer and Chris discovered another passion: hospitality. They loved preparing great food, getting to know their guests and making people feel welcome.</p>
          <p>When the opportunity arose to purchase the historic Carlton Restaurant & Lounge in downtown Tomah, they jumped at the chance to bring their two passions together and breathe new life into a longtime local dining establishment.</p>
          <p>Their daughter Jessica came up with a name that was both simple and meaningful: JAC's, Jennifer and Chris' Steakhouse. It reflects their journey together, the family behind the restaurant and the pride they take in welcoming others to their table.</p>
        </div>
        <div>
          <div className="framed stack"><img className="photo r43" data-img="storefront" alt="JAC's Signature Steakhouse storefront in downtown La Crosse" style={{"objectPosition": "center 70%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /></div>
          <ol className="timeline">
            <li><b>2009–2019</b>Jennifer and Chris own and operate a slaughterhouse.</li>
            <li><b>Ontario, Wisconsin</b>Eight years running a bar and grill, and discovering a passion for hospitality.</li>
            <li><b>July 2023</b>JAC's Steakhouse welcomes its first guests in downtown Tomah.</li>
            <li><b>2026</b>JAC's Signature Steakhouse opens in downtown La Crosse.</li>
          </ol>
        </div>
      </div></div>
      <div className="sec bg-grey"><div className="wrap split">
        <div className="framed left"><img className="photo r43" data-img="dinnerForTwo" alt="Two plated steak dinners on a candlelit table" style={{"objectPosition": "center 40%"}} src="/images/dinnerForTwo.jpg" width="530" height="693" decoding="async" /><div className="seal"><b>Since 2023</b><span>Serving Wisconsin</span></div></div>
        <div>
          <h2>Growing with Our <span className="sc">Community</span></h2>
          <p>JAC's Steakhouse in Tomah quickly became a dining destination. Its growing reputation for exceptional steaks and genuine Wisconsin hospitality inspired Jennifer and Chris to share the experience with a wider community, and in 2026 they opened JAC's Signature Steakhouse in downtown La Crosse.</p>
          <p>There's always a place for you at JAC's.</p>
          <div className="btn-row"><a className="btn" href="/locations">Visit Us</a><a className="btn outline" href="/chefs-table">The Chef's Table</a></div>
        </div>
      </div></div>
    </section>
  );
}
