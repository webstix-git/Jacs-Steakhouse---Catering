export const metadata = { title: "Gallery | JAC's Steakhouse" };

export default function Page() {
  return (
    <section className="page" data-page="gallery" data-title="Gallery | JAC's Steakhouse">
      <header className="ph ph-img"><img data-img="lavacake" alt="" style={{"objectPosition": "center 45%"}} src="/images/lavacake.jpg" width="520" height="693" decoding="async" /><div className="wrap"><h1 tabIndex="-1"><span className="sc">Gallery</span></h1><p className="lead">A look at the food, the cuts and the rooms at JAC's.</p></div></header>
      <div className="crumb-bar"><div className="wrap"><p className="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a> / Resources / Gallery</p></div></div>
      <div className="sec"><div className="wrap">
        <div className="tabs sticky" role="tablist" aria-label="Gallery categories" id="galleryTabs">
          <button role="tab" id="gal-t-all" aria-selected="true" aria-controls="galleryGrid" data-gal="all">All</button>
          <button role="tab" id="gal-t-food" aria-selected="false" aria-controls="galleryGrid" data-gal="food">Food</button>
          <button role="tab" id="gal-t-cuts" aria-selected="false" aria-controls="galleryGrid" data-gal="cuts">Cuts</button>
          <button role="tab" id="gal-t-rooms" aria-selected="false" aria-controls="galleryGrid" data-gal="rooms">Rooms</button>
        </div>
        <div className="masonry" id="galleryGrid" role="tabpanel" aria-labelledby="gal-t-all"></div>
      </div></div>
      <dialog className="lb" id="lightbox" aria-label="Photo viewer"><div className="lb-inner"><div className="lb-stage"><img id="lbImg" alt="" /><button className="x" id="lbClose" aria-label="Close">×</button><button className="pv" id="lbPrev" aria-label="Previous photo">‹</button><button className="nx" id="lbNext" aria-label="Next photo">›</button></div><p id="lbCap"></p></div></dialog>
    </section>
  );
}
