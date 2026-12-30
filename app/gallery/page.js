import { galleryHtml } from '../../lib/content-html';

export const metadata = { title: "Gallery | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="gallery" data-title="Gallery | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="lcEventRoom" alt="" style={{"objectPosition": "center 46%"}} src="/images/lcEventRoom.jpg" width="2048" height="1536" decoding="async" /><div className="wrap"><h1 tabIndex="-1"><span className="sc">Gallery</span></h1><p className="lead">A look at the food, desserts, cuts and the place at JAC's.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Resources / Gallery</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="tabs sticky" role="tablist" aria-label="Gallery categories" id="galleryTabs">
          <button role="tab" id="gal-t-all" aria-selected="true" aria-controls="galleryGrid" data-gal="all">All</button>
          <button role="tab" id="gal-t-food" aria-selected="false" aria-controls="galleryGrid" data-gal="food">Food</button>
          <button role="tab" id="gal-t-desserts" aria-selected="false" aria-controls="galleryGrid" data-gal="desserts">Desserts</button>
          <button role="tab" id="gal-t-cuts" aria-selected="false" aria-controls="galleryGrid" data-gal="cuts">Cuts</button>
          <button role="tab" id="gal-t-place" aria-selected="false" aria-controls="galleryGrid" data-gal="place">Place</button>
        </div>
        <div className="masonry" id="galleryGrid" role="tabpanel" aria-labelledby="gal-t-all" dangerouslySetInnerHTML={{ __html: galleryHtml('all') }} />
      </div></div>
      <div className="sec bg-black center cta-img"><img data-img="reserveRoom" alt="" style={{"objectPosition": "center 42%"}} src="/images/reserveRoom.jpg" width="768" height="1024" decoding="async" /><div className="wrap">
        <div className="orn" aria-hidden="true"><i></i></div>
        <h2>Save a <span className="sc">Seat</span> at Our Table</h2>
        <p className="lead">The plates, desserts, cuts and dining rooms in the gallery are waiting in Tomah and La Crosse. Choose a menu, find a location, or reserve a table.</p>
        <div className="btn-row"><a className="btn light" href="/menus">View Menus</a><a className="btn outline-light" href="/locations">Find a Location</a><a className="btn outline-light" href="/contact">Contact Us</a></div>
      </div></div>
      <dialog className="lb" id="lightbox" aria-label="Photo viewer"><div className="lb-inner"><button className="pv" id="lbPrev" aria-label="Previous photo">‹</button><div className="lb-stage"><img id="lbImg" alt="" /><button className="x" id="lbClose" aria-label="Close">×</button></div><button className="nx" id="lbNext" aria-label="Next photo">›</button></div></dialog>
    </section>
  );
}
