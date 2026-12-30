import GoogleLogo from '../../components/GoogleLogo';

export const metadata = { title: "Testimonials | JAC's Steakhouse" };

function Quote({ quote, name, source, highlight }) {
  var google = source === 'Google review';
  return (
    <figure className="quote">
      <div className="q-top">
        <span className="q-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
        {google ? <GoogleLogo className="g-logo q-g" /> : null}
      </div>
      {highlight ? <p className="q-line"><mark className="q-hl">{highlight}</mark></p> : null}
      <blockquote>{quote}</blockquote>
      <figcaption><cite>{name}</cite><span className="q-src">{source}</span></figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <section className="page" data-page="testimonials" data-title="Testimonials | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="signatureRoom" alt="" style={{"objectPosition": "center 48%"}} src="/images/signatureRoom.jpg" width="1600" height="900" decoding="async" /><div className="wrap"><h1 tabIndex="-1"><span className="sc">Testimonials</span></h1></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Resources / Testimonials</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="tabs rev-tabs" role="tablist" aria-label="Reviews by location" data-rev-tabs="page">
          <button role="tab" id="page-rev-lc" aria-selected="true" aria-controls="reviews-la-crosse" data-rev="la-crosse">La Crosse</button>
          <button role="tab" id="page-rev-tm" aria-selected="false" aria-controls="reviews-tomah" data-rev="tomah">Tomah</button>
        </div>
        <div className="rev-panel" id="reviews-tomah" role="tabpanel" aria-labelledby="page-rev-tm" hidden>
        <div className="rev-head">
          <div><p className="eyebrow">Tomah, WI</p><h2>JAC’s Steakhouse <span className="sc">(Tomah)</span></h2></div>
          <a className="g-badge" href="https://share.google/PHlozVHDxB2vixwoT" target="_blank" rel="noopener" aria-label="Tomah: rated 4.4 out of 5 on Google, 328 reviews. Read all reviews on Google">
            <GoogleLogo />
            <span className="g-txt"><span className="g-loc">Read all reviews</span><span className="g-row"><b className="g-score">4.4</b><span className="g-star" aria-hidden="true">★</span><span className="g-count">(328 reviews)</span></span></span>
          </a>
        </div>
        <div className="grid-3">
          <Quote name="Britenie S." source="Google review" highlight="juicy, tender, and seasoned just right" quote="“Had such an awesome dinner at Jac’s Steakhouse in Tomah! … I had a steak for my main and it was spot on: juicy, tender, and seasoned just right. The old fashioned was amazing too! Perfectly balanced and made just how I like it. … Our server Linda was absolutely wonderful: friendly, attentive, and just had great energy the whole night.”" />
          <Quote name="Scott O." source="Google review" highlight="the prime rib was the best he has ever had" quote="“My father, whose 86th birthday we were celebrating, said that the prime rib was the best he has ever had. I had the ribeye, which was delicious, done medium rare of course. My wife had the garlic shrimp, which again, were delicious. … Our waitress was amazing. Very attentive and she could describe anything on the menu in detail.”" />
          <Quote name="Kimochi Foodie" source="Google review" highlight="the best old fashioned in town" quote="“Definitely the best restaurant in Tomah now with the best old fashioned in town! Got the ribeye and lobster mac and cheese and it was superb. Definitely could beat or [be] on the same level with the big name supper clubs in WI.”" />
          <Quote name="Lisa P." source="Google review" highlight="The prime rib is tender and tasty" quote="“The local community can really use a good supper club restaurant, and Jac’s certainly fits the bill! The staff is friendly and helpful, the drinks are great, and the food is delicious and well prepared. … The walleye cheeks are a ‘must have’ appetizer … The prime rib is tender and tasty.”" />
          <Quote name="Joni M." source="Google review" highlight="the shrimp and prime rib combo is what dreams are made of" quote="“We ordered the surf and turf and let me tell you… the shrimp and prime rib combo is what dreams are made of. The prime rib was tender, flavorful, and melt-in-your-mouth good, and the shrimp? Perfectly cooked and seasoned. … The salad bar was fresh and fully loaded.”" />
          <Quote name="Rex & Theresa M." source="Google review" highlight="the New York strips cooked to perfection" quote="“Our server Linda was wonderful! The old fashions were delightful. We had the New York strips cooked to perfection. The soup and salad bar was equally great. Highly recommend! Thank you Linda and Jac’s Steakhouse for a wonderful meal and evening.”" />
          <Quote name="Jay B." source="Google review" highlight="hands-down the best fish of my life" quote="“Three words: IT. IS. AMAZING. … I braved the fish fry. Friends, I am not exaggerating when I say it was hands-down the best fish of my life. Crispy, flaky, perfect. … Chris and Jennifer clearly know exactly what they’re doing.”" />
          <Quote name="Google Reviewer" source="Google review" highlight="Excellent food and service" quote="“Excellent food and service! We had the kindest waitress who was very helpful with recommendations from the menu. The owner came out to visit and check in as well! Highly recommend the garlic and herb shrimp and the ribeye!”" />
          <Quote name="Lev F." source="Google review" highlight="Probably the best steakhouse in Tomah" quote="“Probably the best steakhouse in Tomah. The food was good. I ordered filet mignon and it was done properly. And for dessert I had turtle cheesecake.”" />
        </div>
        </div>
    
        <div className="rev-panel" id="reviews-la-crosse" role="tabpanel" aria-labelledby="page-rev-lc">
        <div className="rev-head">
          <div><p className="eyebrow">La Crosse, WI</p><h2>JAC’s <span className="sc">Signature</span> Steakhouse (La Crosse)</h2></div>
          <a className="g-badge" href="https://share.google/vaTNbtCfHwAJgPEYw" target="_blank" rel="noopener" aria-label="La Crosse: rated 4.3 out of 5 on Google, 78 reviews. Read all reviews on Google">
            <GoogleLogo />
            <span className="g-txt"><span className="g-loc">Read all reviews</span><span className="g-row"><b className="g-score">4.3</b><span className="g-star" aria-hidden="true">★</span><span className="g-count">(78 reviews)</span></span></span>
          </a>
        </div>
        <div className="grid-3">
          <Quote name="Tina M." source="Google review" highlight="the real star of the evening was the steak" quote="“From the moment we walked through the door, we knew we were somewhere special. … The salad bar was fresh and delicious, but the real star of the evening was the steak. I honestly cannot remember ever having a steak that was this tender. It practically melted in my mouth! … The food was outstanding, the service was exceptional.”" />
          <Quote name="Pia H." source="Google review" highlight="the ribeye was absolutely delicious" quote="“A new must-try steakhouse in downtown La Crosse! … Definitely worth it for a cozy date night or a special family dinner in a charming vintage-style venue. The self-serve salad bar is a great touch, and the ribeye was absolutely delicious! Plus, the service was fantastic.”" />
          <Quote name="Mike Z." source="Google review" highlight="These were exceptional" quote="“Great happy hour specials, great service! … We had the ribeye and shrimp and scallops. If you like scallops, you’ll know what I’m talking about: when they’re good, they’re perfect. These were exceptional. The ribeye was cooked perfectly and was full of flavor.”" />
          <Quote name="Mike & Julie T." source="Google review" highlight="we enjoyed every bite" quote="“I had the scallops and shrimp; it came with a side of delicious risotto and grilled asparagus, plus the salad bar! The salad bar had wonderful salads and a delicious soup! … The food came out piping hot, was very flavorful and we enjoyed every bite!”" />
          <Quote name="Brendan C." source="Google review" highlight="perfect prime rib" quote="“Excellent service, perfect prime rib, and wonderful salad bar.”" />
          <Quote name="Sara T." source="Google review" highlight="the food was amazing" quote="“The atmosphere was great, come as you are … and the food was amazing. Steak was great and the drinks were even better! Thanks for a great night!”" />
          <Quote name="Rhonda" source="OpenTable review" highlight="The food was absolutely delicious" quote="“I can’t say enough about the customer service we received from everyone. … The food was absolutely delicious! Salad was very fresh and so good! … I highly recommend the shrimp dumpling appetizer, so scrumptious! I can’t wait to go again.”" />
          <Quote name="Joe B." source="Tripadvisor review" highlight="probably the best pork dinner I have ever had" quote="“We started with the duck wontons, which were wonderful. For my main course, I had the 10oz Pork Ribeye and it was probably the best pork dinner I have ever had. It was so tender, you could cut it with a butter knife.”" />
          <Quote name="Mary" source="OpenTable review" highlight="The Ribeye was done perfectly" quote="“The Ribeye was done perfectly. Wait staff was extremely friendly and attentive. Excellent.”" />
        </div>
        </div>
      </div></div>
      <div className="sec bg-grey cta-frame"><div className="wrap center">
        <div className="orn" aria-hidden="true"><i></i></div>
        <h2>Share Your <span className="sc">Experience</span></h2>
        <p className="lead">Dined with us? We’d love to hear from you on Google.</p>
        <div className="btn-row"><a className="btn" href="https://share.google/PHlozVHDxB2vixwoT" target="_blank" rel="noopener">Review JAC’s Steakhouse (Tomah)</a><a className="btn" href="https://share.google/vaTNbtCfHwAJgPEYw" target="_blank" rel="noopener">Review JAC’s Signature Steakhouse (La Crosse)</a></div>
      </div></div>
    </section>
  );
}
