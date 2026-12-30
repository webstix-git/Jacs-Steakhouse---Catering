import DineGallery from '../components/DineGallery';
import GoogleLogo from '../components/GoogleLogo';
import { CateringIllu, DiningIllu, DrinksIllu, MeatIllu, RestaurantIllu } from '../components/LineIllu';

export const metadata = { title: "JAC's Steakhouse | Tomah & La Crosse, Wisconsin" };

function HomeQuote({ highlight, quote, name, source, google }) {
  return (
    <figure className="quote">
      <div className="q-top"><span className="q-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>{google ? <GoogleLogo className="g-logo q-g" /> : null}</div>
      <p className="q-line"><mark className="q-hl">{highlight}</mark></p>
      <blockquote>{quote}</blockquote>
      <figcaption><cite>{name}</cite><span className="q-src">{source}</span></figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <section className="page home" data-page="home" data-title="JAC's Steakhouse | Tomah & La Crosse, Wisconsin">
      <div className="hero">
        <img data-img="hero" alt="Three plated hand-cut ribeye steaks with mashed potatoes and au jus" fetchPriority="high" src="/images/hero.jpg" width="1430" height="1100" decoding="async" />
        <div className="wrap">
          <p className="eyebrow">Tomah · La Crosse · Wisconsin</p>
          <h1 tabIndex="-1"><span className="sc">A Cut Above.</span> <span>A Wisconsin Tradition.</span></h1>
          <div className="g-badges">
            <a className="g-badge" href="https://share.google/vaTNbtCfHwAJgPEYw" target="_blank" rel="noopener" aria-label="La Crosse: rated 4.3 out of 5 on Google, 78 reviews">
              <svg className="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
              <span className="g-txt"><span className="g-loc">La Crosse</span><span className="g-row"><b className="g-score">4.3</b><span className="g-star" aria-hidden="true">★</span><span className="g-count">(78 reviews)</span></span></span>
            </a>
            <a className="g-badge" href="https://share.google/PHlozVHDxB2vixwoT" target="_blank" rel="noopener" aria-label="Tomah: rated 4.4 out of 5 on Google, 328 reviews">
              <svg className="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
              <span className="g-txt"><span className="g-loc">Tomah</span><span className="g-row"><b className="g-score">4.4</b><span className="g-star" aria-hidden="true">★</span><span className="g-count">(328 reviews)</span></span></span>
            </a>
          </div>
          <div className="btn-row">
            <a className="btn outline-light" href="/menu-la-crosse">La Crosse Menu</a>
            <a className="btn outline-light" href="/menu-tomah">Tomah Menu</a>
          </div>
        </div>
      </div>
    
      <div className="sec"><div className="wrap split">
        <div>
          <p className="eyebrow">Welcome to JAC's</p>
          <h2>Quality You Can <span className="sc">Taste.</span> Hospitality You Can <span className="sc">Feel.</span></h2>
          <p>JAC's Steakhouse is a premier dining destination in Western Wisconsin, with locations in Tomah and La Crosse. We serve aged, high-quality steaks, seafood, pasta and classic American favorites, along with crafted drinks, in a warm and welcoming room.</p>
          <p>Whether you're celebrating a special event, sitting down to a family dinner or grabbing drinks with friends, we'll make a place for you.</p>
          <div className="btn-row"><a className="btn" href="/our-story">Our Story</a><a className="btn outline" href="/locations">Find a Location</a></div>
        </div>
        <div className="framed"><img className="photo r11" data-img="dinnerForTwo" alt="Two steak dinners with asparagus and baby potatoes, set for dinner for two by candlelight" style={{"objectPosition": "center 45%"}} src="/images/dinnerForTwo.jpg" width="530" height="693" decoding="async" /><div className="seal"><b>Welcome</b><span>To Our Table</span></div></div>
      </div></div>
    
      <div className="sec bg-grey"><div className="wrap">
        <div className="sec-head"><MeatIllu /><p className="eyebrow">From the kitchen</p><h2>Featured <span className="sc">Dining</span></h2><p className="lead muted">A taste of what's on the table.</p></div>
        <div className="grid-4">
          <article className="card"><div className="zoom"><img className="photo" data-img="bluecheeseStrip" alt="Blue cheese New York strip with crispy onions, baby potatoes and green beans" src="/images/bluecheeseStrip.jpg" width="659" height="693" decoding="async" /></div><div className="card-body"><h3>Blue Cheese New York Strip</h3><p>14 oz. strip topped with crumbled blue cheese and crispy tobacco onions, finished with a red wine demi-glace.</p></div></article>
          <article className="card"><div className="zoom"><img className="photo" data-img="scallops" alt="Seared jumbo shrimp and sea scallops over risotto" src="/images/scallops.jpg" width="520" height="693" decoding="async" /></div><div className="card-body"><h3>Shrimp and Scallops</h3><p>Jumbo shrimp and sea scallops served over creamy asparagus risotto.</p></div></article>
          <article className="card"><div className="zoom"><img className="photo" data-img="salmon" alt="Grilled salmon with fruit salsa, mashed potatoes and green beans" src="/images/salmon.jpg" width="520" height="693" decoding="async" /></div><div className="card-body"><h3>Faroe Islands Salmon</h3><p>Grilled over creamy Parmesan risotto and finished with a pomegranate citrus salsa.</p></div></article>
          <article className="card"><div className="zoom"><img className="photo" data-img="cheesecake1" alt="Slice of cheesecake with caramel drizzle and whipped cream" src="/images/cheesecake1.jpg" width="520" height="693" decoding="async" /></div><div className="card-body"><h3>House-Made Desserts</h3><p>Ask your server about tonight's fresh selection.</p></div></article>
        </div>
        <div className="btn-row"><a className="btn" href="/menu-la-crosse">La Crosse Menu</a><a className="btn outline" href="/menu-tomah">Tomah Menu</a></div>
      </div></div>

      <div className="sec bg-black bar-sec" data-mark="Cheers"><div className="wrap">
        <div className="sec-head"><DrinksIllu className="line-illu on-dark" /><p className="eyebrow">Wine & Spirits</p><h2>Raise a <span className="sc">Glass</span></h2><p className="lead">From a classic Wisconsin Old Fashioned to handcrafted martinis, premium spirits and thoughtfully selected wines.</p></div>
        <div className="grid-3">
          <div className="bar-col"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M5 7h14l-1.5 13h-11z" /><path d="M5.6 12h12.8" /><rect x="9" y="9" width="5" height="5" transform="rotate(12 11.5 11.5)" /></svg><h3>Old Fashioneds</h3><ul className="list-plain"><li>JAC's Classic</li><li>Wisconsin Style</li><li>Southern Peach</li><li>Black Cherry</li><li>Spiced Cranberry</li></ul></div>
          <div className="bar-col"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M3 4h18l-9 9z" /><path d="M12 13v7M8 20h8" /><circle cx="14" cy="7" r="1.2" /></svg><h3>Martinis</h3><ul className="list-plain"><li>Lemon Drop</li><li>Pineapple Upside Down</li><li>Ruby Rye</li><li>French Fig</li><li>Pistachio</li></ul></div>
          <div className="bar-col"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M7 3h10c0 6-1.5 10-5 10S7 9 7 3z" /><path d="M7.3 7h9.4M12 13v7M8 20h8" /></svg><h3>Wine & Beer</h3><ul className="list-plain"><li>Meiomi Pinot Noir</li><li>Robert Mondavi Cabernet Sauvignon</li><li>Kendall-Jackson Chardonnay</li><li>New Glarus Spotted Cow</li><li>Toppling Goliath Pseudo Sue</li></ul></div>
        </div>
        <div className="btn-row"><a className="btn light" href="/wine-spirits">View Wine & Spirits List</a></div>
      </div></div>
    
      <div className="sec"><div className="wrap split rev">
        <div>
          <MeatIllu />
          <p className="eyebrow">Jennifer & Chris</p>
          <h2>The <span className="sc">Heart</span> Behind JAC's</h2>
          <p>The name JAC's comes from <b>J</b>ennifer <b>A</b>nd <b>C</b>hris. With over 15 years in the meat industry, Jennifer and Chris Popp have spent their careers perfecting their craft, from their own meat business to running JAC's Steakhouse in Tomah and now JAC's Signature Steakhouse in La Crosse.</p>
          <p>They know exactly what quality looks like, and they deliver it to every guest.</p>
          <div className="btn-row"><a className="btn" href="/our-story">Read Their Story</a><a className="btn outline" href="/chefs-table">Meet the Culinary Team</a></div>
        </div>
        <div className="framed"><img className="photo r11" data-img="marbling3" alt="Hand-cut, well-marbled steaks on a cutting board" src="/images/marbling3.jpg" width="750" height="1000" decoding="async" /><div className="seal"><b>15+ Years</b><span>In the Meat Industry</span></div></div>
      </div></div>
    
      <div className="sec bg-grey"><div className="wrap">
        <div className="grid-2">
          <div className="split top feature-card" style={{"gridTemplateColumns": "1fr", "gap": "20px"}}>
            <div className="zoom"><img className="photo r169" data-img="signatureRoom" alt="The upper-level dining room at JAC's Signature Steakhouse in La Crosse, with black railings and brass handrails" src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /></div>
            <div><DiningIllu /><p className="eyebrow">Private Dining</p><h3>The Reserve Room & The Signature Room</h3><p className="muted">Private rooms at both locations for rehearsal dinners, corporate gatherings, holiday parties and milestone celebrations. Reserve for a few hours or an entire day.</p><a className="link-arrow" href="/private-dining">Explore private dining</a></div>
          </div>
          <div className="split top feature-card" style={{"gridTemplateColumns": "1fr", "gap": "20px"}}>
            <div className="zoom"><img className="photo r169" data-img="cateringSteaks" alt="Three plated ribeye steaks with mashed potatoes, vegetable slaw and au jus" style={{"objectPosition": "center 45%"}} src="/images/cateringSteaks.jpg" width="1024" height="787" decoding="async" /></div>
            <div><CateringIllu /><p className="eyebrow">Catering</p><h3>Full-Service, On-Site Catering</h3><p className="muted">Bring the JAC's experience to your next event. Minimum of 20 guests, with at least two weeks' notice. Call to inquire.</p><a className="link-arrow" href="/catering">Explore catering</a></div>
          </div>
        </div>
      </div></div>
    
      <div className="sec"><div className="wrap">
        <div className="rev-head">
          <div><p className="eyebrow">Reviews</p><h2>What <span className="sc">Guests</span> Are Saying</h2></div>
          <div className="g-badges">
            <a className="g-badge" href="https://share.google/vaTNbtCfHwAJgPEYw" target="_blank" rel="noopener" aria-label="La Crosse: rated 4.3 out of 5 on Google, 78 reviews">
              <svg className="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
              <span className="g-txt"><span className="g-loc">La Crosse</span><span className="g-row"><b className="g-score">4.3</b><span className="g-star" aria-hidden="true">★</span><span className="g-count">(78 reviews)</span></span></span>
            </a>
            <a className="g-badge" href="https://share.google/PHlozVHDxB2vixwoT" target="_blank" rel="noopener" aria-label="Tomah: rated 4.4 out of 5 on Google, 328 reviews">
              <svg className="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
              <span className="g-txt"><span className="g-loc">Tomah</span><span className="g-row"><b className="g-score">4.4</b><span className="g-star" aria-hidden="true">★</span><span className="g-count">(328 reviews)</span></span></span>
            </a>
          </div>
        </div>
        <div className="tabs rev-tabs" role="tablist" aria-label="Reviews by location" data-rev-tabs="home">
          <button role="tab" id="home-rev-lc" aria-selected="true" aria-controls="home-reviews-lc" data-rev="la-crosse">La Crosse</button>
          <button role="tab" id="home-rev-tm" aria-selected="false" aria-controls="home-reviews-tm" data-rev="tomah">Tomah</button>
        </div>
        <div className="grid-3 rev-panel" id="home-reviews-lc" role="tabpanel" aria-labelledby="home-rev-lc">
          <HomeQuote highlight="the real star of the evening was the steak" quote="“The salad bar was fresh and delicious, but the real star of the evening was the steak. I honestly cannot remember ever having a steak that was this tender. It practically melted in my mouth!”" name="Tina M." source="Google review · La Crosse" google />
          <HomeQuote highlight="the ribeye was absolutely delicious" quote="“Definitely worth it for a cozy date night or a special family dinner in a charming vintage-style venue. The self-serve salad bar is a great touch, and the ribeye was absolutely delicious! Plus, the service was fantastic.”" name="Pia H." source="Google review · La Crosse" google />
          <HomeQuote highlight="These were exceptional" quote="“Great happy hour specials, great service! If you like scallops, you’ll know what I’m talking about: when they’re good, they’re perfect. These were exceptional. The ribeye was cooked perfectly and was full of flavor.”" name="Mike Z." source="Google review · La Crosse" google />
          <HomeQuote highlight="we enjoyed every bite" quote="“I had the scallops and shrimp; it came with a side of delicious risotto and grilled asparagus, plus the salad bar! The food came out piping hot, was very flavorful and we enjoyed every bite!”" name="Mike & Julie T." source="Google review · La Crosse" google />
          <HomeQuote highlight="perfect prime rib" quote="“Excellent service, perfect prime rib, and wonderful salad bar.”" name="Brendan C." source="Google review · La Crosse" google />
          <HomeQuote highlight="the food was amazing" quote="“The atmosphere was great, come as you are, and the food was amazing. Steak was great and the drinks were even better! Thanks for a great night!”" name="Sara T." source="Google review · La Crosse" google />
          <HomeQuote highlight="The food was absolutely delicious" quote="“I can’t say enough about the customer service we received from everyone. The food was absolutely delicious! Salad was very fresh and so good! I highly recommend the shrimp dumpling appetizer, so scrumptious! I can’t wait to go again.”" name="Rhonda" source="OpenTable review · La Crosse" />
          <HomeQuote highlight="probably the best pork dinner I have ever had" quote="“We started with the duck wontons, which were wonderful. For my main course, I had the 10oz Pork Ribeye and it was probably the best pork dinner I have ever had. It was so tender, you could cut it with a butter knife.”" name="Joe B." source="Tripadvisor review · La Crosse" />
          <HomeQuote highlight="The Ribeye was done perfectly" quote="“The Ribeye was done perfectly. Wait staff was extremely friendly and attentive. Excellent.”" name="Mary" source="OpenTable review · La Crosse" />
        </div>
        <div className="grid-3 rev-panel" id="home-reviews-tm" role="tabpanel" aria-labelledby="home-rev-tm" hidden>
          <HomeQuote highlight="juicy, tender, and seasoned just right" quote="“I had a steak for my main and it was spot on: juicy, tender, and seasoned just right. The old fashioned was amazing too! Perfectly balanced and made just how I like it.”" name="Britenie S." source="Google review · Tomah" google />
          <HomeQuote highlight="the best old fashioned in town" quote="“Definitely the best restaurant in Tomah now with the best old fashioned in town! Got the ribeye and lobster mac and cheese and it was superb. Definitely could beat or [be] on the same level with the big name supper clubs in WI.”" name="Kimochi Foodie" source="Google review · Tomah" google />
          <HomeQuote highlight="the prime rib was the best he has ever had" quote="“My father, whose 86th birthday we were celebrating, said that the prime rib was the best he has ever had. Our waitress was amazing. Very attentive and she could describe anything on the menu in detail.”" name="Scott O." source="Google review · Tomah" google />
          <HomeQuote highlight="the shrimp and prime rib combo is what dreams are made of" quote="“We ordered the surf and turf and let me tell you… the shrimp and prime rib combo is what dreams are made of. The prime rib was tender, flavorful, and melt-in-your-mouth good. The salad bar was fresh and fully loaded.”" name="Joni M." source="Google review · Tomah" google />
          <HomeQuote highlight="The prime rib is tender and tasty" quote="“The staff is friendly and helpful, the drinks are great, and the food is delicious and well prepared. The walleye cheeks are a ‘must have’ appetizer. The prime rib is tender and tasty.”" name="Lisa P." source="Google review · Tomah" google />
          <HomeQuote highlight="the New York strips cooked to perfection" quote="“Our server Linda was wonderful! The old fashioned drinks were delightful. We had the New York strips cooked to perfection. The soup and salad bar was equally great. Highly recommend!”" name="Rex & Theresa M." source="Google review · Tomah" google />
          <HomeQuote highlight="hands-down the best fish of my life" quote="“Three words: IT. IS. AMAZING. I braved the fish fry. Friends, I am not exaggerating when I say it was hands-down the best fish of my life. Crispy, flaky, perfect. Chris and Jennifer clearly know exactly what they’re doing.”" name="Jay B." source="Google review · Tomah" google />
          <HomeQuote highlight="Excellent food and service" quote="“Excellent food and service! We had the kindest waitress who was very helpful with recommendations from the menu. The owner came out to visit and check in as well! Highly recommend the garlic and herb shrimp and the ribeye!”" name="Google Reviewer" source="Google review · Tomah" google />
          <HomeQuote highlight="Probably the best steakhouse in Tomah" quote="“Probably the best steakhouse in Tomah. The food was good. I ordered filet mignon and it was done properly. And for dessert I had turtle cheesecake.”" name="Lev F." source="Google review · Tomah" google />
        </div>
        <div className="btn-row" style={{"justifyContent": "center"}}><a className="btn outline" href="/testimonials">View all Reviews</a></div>
      </div></div>

      <div className="sec bg-grey dine-show">
        <div className="wrap">
          <div className="dine-intro">
            <DiningIllu />
            <p className="eyebrow">At the table</p>
            <h2>See What You'll <span className="sc">Find</span></h2>
            <p>Aged steaks from the meat program Jennifer and Chris built, seafood, house-made desserts and the dining rooms at both locations. Use this look at the food and rooms, then open a menu or the gallery before you visit.</p>
          </div>
          <DineGallery />
          <div className="btn-row"><a className="btn" href="/gallery">View Gallery</a><a className="btn outline" href="/menus">View Menus</a></div>
          <dialog className="lb" id="lightbox" aria-label="Photo viewer"><div className="lb-inner"><button className="pv" id="lbPrev" aria-label="Previous photo">‹</button><div className="lb-stage"><img id="lbImg" alt="" /><button className="x" id="lbClose" aria-label="Close">×</button></div><button className="nx" id="lbNext" aria-label="Next photo">›</button></div></dialog>
        </div>
      </div>
    
      <div className="sec"><div className="wrap">
        <div className="sec-head center"><RestaurantIllu /><p className="eyebrow">Two locations. One welcome.</p><h2>Find Your <span className="sc">JAC's</span></h2></div>
        <div className="grid-2 loc-cards">
          <article className="card"><div className="zoom"><img className="photo" data-img="storefront" alt="JAC's Signature Steakhouse storefront in downtown La Crosse" style={{"aspectRatio": "16/9", "objectPosition": "center 70%"}} src="/images/storefront.jpg" width="1000" height="1000" decoding="async" /></div><div className="card-body"><h3>La Crosse, WI</h3><p className="loc-addr">JAC's Signature Steakhouse<br />200 Main St.<br />Ste 101<br />La Crosse, WI 54601</p><p><a href="tel:+16085190575">608-519-0575</a></p><p><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p><div className="btn-row loc-btns"><a className="btn" href="/menu-la-crosse">View La Crosse Menu</a><a className="btn outline" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">Reserve a Table – OpenTable</a></div><a className="link-arrow loc-more" href="/la-crosse">Location details</a></div></article>
          <article className="card"><div className="zoom"><img className="photo" data-img="tomahStorefront" alt="JAC's Steakhouse storefront on Superior Avenue in downtown Tomah" style={{"aspectRatio": "16/9", "objectPosition": "center 56%"}} src="/images/tomahStorefront.jpg" width="585" height="510" decoding="async" /></div><div className="card-body"><h3>Tomah, WI</h3><p className="loc-addr">JAC's Steakhouse<br />309 Superior Ave.<br />Tomah, WI 54660</p><p><a href="tel:+16083724136">608-372-4136</a></p><p><a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a></p><div className="btn-row loc-btns"><a className="btn" href="/menu-tomah">View Tomah Menu</a><span><a className="btn outline" href="tel:+16083724136">Call for Reservations</a><span className="btn-note">For parties of 5 or more</span></span></div><a className="link-arrow loc-more" href="/tomah">Location details</a></div></article>
        </div>
      </div></div>
    
      <div className="sec bg-black center cta-img"><img data-img="signatureRoom" alt="" style={{"objectPosition": "center 50%"}} src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="wrap">
        <div className="orn" aria-hidden="true"><i></i></div>
        <h2>Save a <span className="sc">Seat</span> at Our Table</h2>
        <p className="lead seat-lead"><span>Reserve a table in La Crosse on OpenTable, call Tomah for parties of 5 or more,</span> <span>email <a href="mailto:saharajensis1036@gmail.com">saharajensis1036@gmail.com</a>, or send us a note about your&nbsp;event.</span></p>
        <div className="btn-row seat-btns"><a className="btn light" href="https://www.opentable.com/r/jacs-signature-steakhouse-la-crosse" target="_blank" rel="noopener">La Crosse: Reserve a Table – OpenTable</a><a className="btn light" href="tel:+16083724136">Tomah: Call for Reservations</a></div>
        <div className="btn-row seat-contact"><a className="btn outline-light" href="/contact">Contact Us</a></div>
      </div></div>
    </section>
  );
}
