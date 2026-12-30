import { CandleIllu, SteakIllu, StorefrontIllu } from '../../components/LineIllu';

export const metadata = { title: "Our Story | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="our-story" data-title="Our Story | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="storefront" alt="" style={{"objectPosition": "center 62%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /><div className="wrap"><h1 tabIndex="-1">Our <span className="sc">Story</span></h1><p className="lead">The name JAC's comes from Jennifer And Chris: the heart behind it all.</p></div></header>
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
        <div className="framed left"><img className="photo r43" data-img="dinnerForTwoNew" alt="Two plated steak dinners on a candlelit table" style={{"objectPosition": "center 40%"}} src="/images/dinnerForTwoNew.jpg" width="530" height="693" decoding="async" /><div className="seal"><b>Since 2023</b><span>Serving Wisconsin</span></div></div>
        <div>
          <StorefrontIllu />
          <h2>Growing with Our <span className="sc">Community</span></h2>
          <p>JAC's Steakhouse in Tomah quickly became a dining destination. Its growing reputation for exceptional steaks and genuine Wisconsin hospitality inspired Jennifer and Chris to share the experience with a wider community, and in 2026 they opened JAC's Signature Steakhouse in downtown La Crosse.</p>
          <p>There's always a place for you at JAC's.</p>
          <div className="btn-row"><a className="btn" href="/locations">Visit Us</a><a className="btn outline" href="/chefs-table">The Chef's Table</a></div>
        </div>
      </div></div>
      <div className="sec"><div className="wrap">
        <div className="sec-head"><p className="eyebrow">Today at JAC's</p><h2>What Guests Find at the <span className="sc">Table</span></h2></div>
        <div className="grid-3">
          <div className="info"><SteakIllu /><h3>The Meat</h3><p className="muted">Jennifer and Chris spent a decade running a slaughterhouse, learning cuts, marbling, aging, tenderness and flavor before they ever opened a dining room. That background still shapes the steaks on the plate.</p></div>
          <div className="info"><CandleIllu /><h3>The Hospitality</h3><p className="muted">Eight years running a bar and grill in Ontario, Wisconsin, taught them that a good meal is also a welcome. Guests come for celebrations, family dinners and a night out with friends.</p></div>
          <div className="info"><StorefrontIllu /><h3>The Name</h3><p className="muted">Their daughter Jessica named the restaurant JAC's, for Jennifer And Chris. The name is a family mark on both the Tomah original and the La Crosse Signature Steakhouse.</p></div>
        </div>
        <div className="btn-row"><a className="btn" href="/about">About JAC's</a><a className="btn outline" href="/menus">View Menus</a></div>
      </div></div>
    </section>
  );
}
