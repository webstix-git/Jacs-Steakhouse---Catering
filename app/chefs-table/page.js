import { DiningIllu, MeatIllu } from '../../components/LineIllu';

export const metadata = { title: "The Chef's Table | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="chefs-table" data-title="The Chef's Table | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="ribeyeSteaks" alt="" style={{"objectPosition": "center 48%"}} src="/images/ribeyeSteaks.jpg" width="1024" height="787" decoding="async" /><div className="wrap"><h1 tabIndex="-1">The <span className="sc">Chef's</span> Table</h1></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/about">About Us</a> / The Chef's Table</p></div></div>
      <div className="sec"><div className="wrap split">
        <div>
          <h2>A <span className="sc">Passion</span> for Exceptional&nbsp;Food</h2>
          <p>Led by Jennifer Popp and Geoffrey George, our culinary team specializes in premium cuts of steak, Wagyu beef and seafood. We believe great food begins with quality ingredients, thoughtful preparation and attention to detail. Our steaks are carefully aged to bring out their natural flavor and tenderness.</p>
        </div>
        <div className="framed"><img className="photo r43" data-img="herbFish" alt="Herb-crusted fish with lemon and green beans" style={{"objectPosition": "center 45%"}} src="/images/herbFish.jpg" width="520" height="693" decoding="async" /><div className="seal"><b>Crafted</b><span>With Care</span></div></div>
      </div></div>
      <div className="sec-tight bg-grey"><div className="wrap grid-2">
        <div className="info"><p className="eyebrow">Chef</p><h3>Jennifer Popp</h3><p className="muted">Jennifer brings years of hands-on experience in the meat industry and hospitality to the JAC's kitchen. Her understanding of quality cuts of beef and passion for the traditional Wisconsin dining experience help shape the restaurant's culinary philosophy.</p></div>
        <div className="info"><p className="eyebrow">Chef</p><h3>Geoffrey George</h3><p className="muted">Geoffrey brings formal culinary training and a diverse educational background to JAC's, including studies at Arizona State University and Le Cordon Bleu in Scottsdale. His background in culinary arts and healthcare administration also informs his understanding of dietary needs and restrictions.</p></div>
      </div></div>
      <div className="sec"><div className="wrap">
        <div className="featured-dishes">
          <MeatIllu />
          <div className="split top">
            <div>
              <div className="sec-head"><p className="eyebrow">Featured by our culinary team</p><h2><span className="sc">Signature</span> Dishes</h2></div>
              <ul className="list-plain" style={{"font": "600 1.15rem var(--serif)"}}>
                <li>Filet and Lobster</li><li>Seafood Stuffed Lobster Tail</li><li>Shrimp and Scallops with Risotto</li><li>Lobster Bites</li><li>Steak Bruschetta</li>
              </ul>
            </div>
            <div className="grid-2"><div className="zoom"><img className="photo r45" data-img="scallopsNew" alt="Shrimp and scallops over risotto" src="/images/scallopsNew.jpg" width="520" height="693" decoding="async" /></div><div className="zoom"><img className="photo r45" data-img="blueCheeseStripNew" alt="Blue cheese New York strip steak" src="/images/blueCheeseStripNew.jpg" width="659" height="693" decoding="async" /></div></div>
          </div>
        </div>
        <p style={{"marginTop": "28px"}}>From the first appetizer to the last bite, our goal is to create a dining experience worth returning for.</p>
        <div className="btn-row"><a className="btn" href="/menu-la-crosse">La Crosse Menu</a><a className="btn outline" href="/menu-tomah">Tomah Menu</a></div>
      </div></div>
      <div className="sec bg-grey"><div className="wrap split">
        <div>
          <MeatIllu />
          <p className="eyebrow">From the board to the plate</p>
          <h2>Aged Beef and <span className="sc">Careful</span> Prep</h2>
          <p>Our steaks are carefully aged to bring out their natural flavor and tenderness. The culinary team specializes in premium cuts, Wagyu beef and seafood, and builds plates around quality ingredients, thoughtful preparation and attention to detail.</p>
          <p>Geoffrey George's background in culinary arts and healthcare administration informs the kitchen's understanding of dietary needs and restrictions. Guests should still tell their server about allergies. The kitchen handles gluten-containing ingredients, and cross-contact is possible.</p>
        </div>
        <div className="framed"><img className="photo r43" data-img="ribeyeSteaks" alt="Three plated hand-cut ribeye steaks with mashed potatoes and au jus" src="/images/ribeyeSteaks.jpg" width="1024" height="787" decoding="async" /><div className="seal"><b>Aged</b><span>For Flavor</span></div></div>
      </div></div>
      <div className="sec"><div className="wrap">
        <div className="sec-head"><DiningIllu /><p className="eyebrow">On the menu</p><h2>Signature Plates Guests <span className="sc">Return</span> For</h2></div>
        <div className="grid-3">
          <article className="card"><div className="zoom"><img className="photo" data-img="blueCheeseStripNew" alt="Blue cheese New York strip" src="/images/blueCheeseStripNew.jpg" width="659" height="693" decoding="async" /></div><div className="card-body"><h3>Steakhouse Classics</h3><p>Filet, strip, ribeye and related cuts, available without toppings or sauces upon request.</p></div></article>
          <article className="card"><div className="zoom"><img className="photo" data-img="scallopsNew" alt="Shrimp and scallops over risotto" src="/images/scallopsNew.jpg" width="520" height="693" decoding="async" /></div><div className="card-body"><h3>Seafood</h3><p>Shrimp and scallops over risotto, salmon, lobster features and other chef-led seafood plates.</p></div></article>
          <article className="card"><div className="zoom"><img className="photo" data-img="chocolateCake" alt="Warm chocolate cake with vanilla ice cream" src="/images/chocolateCake.jpg" width="520" height="693" decoding="async" /></div><div className="card-body"><h3>Desserts</h3><p>Ask your server about tonight's house-made dessert selection.</p></div></article>
        </div>
      </div></div>
    </section>
  );
}
