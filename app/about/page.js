import { CandleIllu, RoomIllu, SteakIllu } from '../../components/LineIllu';

export const metadata = { title: "About Us | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="about" data-title="About Us | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="signatureRoom" alt="" style={{"objectPosition": "center 50%"}} src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="wrap"><h1 tabIndex="-1">About <span className="sc">JAC's</span></h1><p className="lead">A great steak is the culmination of years of experience, an appreciation for quality and a passion for doing things right.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / About Us</p></div></div>
      <div className="sec"><div className="wrap split">
        <div>
          <SteakIllu />
          <p className="eyebrow">A Cut Above. A Wisconsin Tradition.</p>
          <h2>An Elevated Wisconsin <span className="sc">Supper Club</span></h2>
          <p>Today, both JAC's locations pair the warmth of a classic supper club with the culinary craftsmanship of a premier steakhouse. Expertly aged steaks, thoughtfully prepared seafood and chef-inspired dishes complement a traditional salad bar and handcrafted Old Fashioneds.</p>
          <p>Whether you're celebrating a milestone, catching up with friends or enjoying a well-deserved night out, there's always a place for you at JAC's.</p>
        </div>
        <div className="framed"><img className="photo r43" data-img="dinnerForTwoNew" alt="Two steak dinners with asparagus and baby potatoes, set for dinner for two by candlelight" style={{"objectPosition": "center 40%"}} src="/images/dinnerForTwoNew.jpg" width="530" height="693" decoding="async" /><div className="seal"><b>Supper Club</b><span>Wisconsin Style</span></div></div>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap grid-3">
        <div className="pillar"><SteakIllu /><h3>Knowing Quality</h3><p>With over 15 years in the meat industry, Jennifer and Chris understand cuts, marbling, aging, tenderness and flavor.</p></div>
        <div className="pillar"><CandleIllu /><h3>Genuine Hospitality</h3><p>They love preparing great food, getting to know their guests and making people feel welcome.</p></div>
        <div className="pillar"><RoomIllu /><h3>Family-Run, Locally Loved</h3><p>The name was chosen by their daughter Jessica: JAC's, for Jennifer And Chris.</p></div>
      </div></div>
      <div className="sec"><div className="wrap split">
        <div className="framed"><img className="photo r43" data-img="lcHolidayRoom" alt="Holiday dining room at JAC's Signature Steakhouse in La Crosse" src="/images/lcHolidayRoom.jpg" width="2048" height="1536" decoding="async" /><div className="seal"><b>Two Rooms</b><span>One Welcome</span></div></div>
        <div>
          <p className="eyebrow">Tomah and La Crosse</p>
          <h2>Two Locations, One <span className="sc">Standard</span></h2>
          <p>JAC's Steakhouse opened in downtown Tomah in July 2023, in the historic Carlton Restaurant & Lounge building. JAC's Signature Steakhouse followed in downtown La Crosse in 2026. Each location keeps its own dinner menu, and both serve the same supper-club welcome: aged steaks, a salad bar, seafood, pasta and handcrafted Old Fashioneds.</p>
          <p>La Crosse is open Tuesday through Saturday from 4 PM, with happy hour in the bar Tuesday through Thursday from 4 pm to 6 pm. Tomah is open Tuesday through Saturday from 3 PM. Food service ends at 8 PM on weekdays and 9 PM on weekends.</p>
          <div className="btn-row"><a className="btn" href="/locations">View locations & hours</a><a className="btn outline" href="/menus">Dining Menus</a></div>
        </div>
      </div></div>
      <div className="sec bg-grey"><div className="wrap">
        <div className="sec-head"><CandleIllu /><p className="eyebrow">Plan a visit</p><h2>What You Can <span className="sc">Expect</span></h2></div>
        <div className="grid-3">
          <div className="pillar"><h3>The Table</h3><p>Entrées include potato, chef’s vegetable and the salad bar. Steakhouse Classics can be served without toppings or sauces. Gluten-free options are available; please tell your server about allergies.</p></div>
          <div className="pillar"><h3>The Bar</h3><p>Cocktails are served at both locations, from JAC's Classic Old Fashioned to martinis, mocktails, wine, craft beer and premium spirits.</p></div>
          <div className="pillar"><h3>The Gathering</h3><p>Private dining rooms hold up to 40 guests in La Crosse and 55 in Tomah. Full-service catering is available for groups of 20 or more with two weeks’ notice.</p></div>
        </div>
      </div></div>
      <div className="sec"><div className="wrap grid-2">
        <a className="tile" href="/our-story"><img data-img="storefront" alt="" style={{"objectPosition": "center 65%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /><div><h3>Our Story</h3><p>From a meat business to two steakhouses.</p><span className="go">Read more →</span></div></a>
        <a className="tile" href="/chefs-table"><img data-img="scallopsNew" alt="" src="/images/scallopsNew.jpg" width="520" height="693" decoding="async" /><div><h3>The Chef's Table</h3><p>Meet the culinary team behind JAC's.</p><span className="go">Meet the team →</span></div></a>
      </div></div>
    </section>
  );
}
