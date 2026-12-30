export const metadata = { title: "The Chef's Table | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="chefs-table" data-title="The Chef's Table | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="scallops" alt="" style={{"objectPosition": "center 45%"}} src="/images/scallops.jpg" width="520" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1">The <span className="sc">Chef's</span> Table</h1><p className="lead">The culinary team behind JAC's: experience, craftsmanship and a passion for exceptional food.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/about">About Us</a> / The Chef's Table</p></div></div>
      <div className="sec"><div className="wrap split">
        <div>
          <h2>A <span className="sc">Passion</span> for Exceptional Food</h2>
          <p>Led by Jennifer Popp and Geoffrey George, our culinary team specializes in premium cuts of steak, Wagyu beef and seafood. We believe great food begins with quality ingredients, thoughtful preparation and attention to detail. Our steaks are carefully aged to bring out their natural flavor and tenderness.</p>
        </div>
        <div className="framed"><img className="photo r43" data-img="marbling2" alt="Premium steaks with fine marbling on a cutting board" style={{"objectPosition": "center 40%"}} src="/images/marbling2.jpg" width="750" height="1000" decoding="async" /><div className="seal"><b>Crafted</b><span>With Care</span></div></div>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap grid-2">
        <div className="info"><p className="eyebrow">Chef</p><h3>Jennifer Popp</h3><p className="muted">Jennifer brings years of hands-on experience in the meat industry and hospitality to the JAC's kitchen. Her understanding of quality cuts of beef and passion for the traditional Wisconsin dining experience help shape the restaurant's culinary philosophy.</p></div>
        <div className="info"><p className="eyebrow">Chef</p><h3>Geoffrey George</h3><p className="muted">Geoffrey brings formal culinary training and a diverse educational background to JAC's, including studies at Arizona State University and Le Cordon Bleu in Scottsdale. His background in culinary arts and healthcare administration also informs his understanding of dietary needs and restrictions.</p></div>
      </div></div>
      <div className="sec"><div className="wrap">
        <div className="sec-head"><p className="eyebrow">Featured by our culinary team</p><h2><span className="sc">Signature</span> Dishes</h2></div>
        <div className="split top">
          <ul className="list-plain" style={{"font": "600 1.15rem var(--serif)"}}>
            <li>Filet and Lobster</li><li>Seafood Stuffed Lobster Tail</li><li>Shrimp and Scallops with Risotto</li><li>Lobster Bites</li><li>Steak Bruschetta</li>
          </ul>
          <div className="grid-2"><div className="zoom"><img className="photo r45" data-img="scallops" alt="Shrimp and scallops over risotto" src="/images/scallops.jpg" width="520" height="693" decoding="async" /></div><div className="zoom"><img className="photo r45" data-img="bluecheeseStrip" alt="Blue cheese New York strip steak" src="/images/bluecheeseStrip.jpg" width="659" height="693" decoding="async" /></div></div>
        </div>
        <p style={{"marginTop": "28px"}}>From the first appetizer to the last bite, our goal is to create a dining experience worth returning for.</p>
        <div className="btn-row"><a className="btn" href="/menu-la-crosse">La Crosse Menu</a><a className="btn outline" href="/menu-tomah">Tomah Menu</a></div>
      </div></div>
    </section>
  );
}
