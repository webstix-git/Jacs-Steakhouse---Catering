const PHOTOS = [
  { src: '/images/ribeyeSteaks.jpg', w: 1024, h: 787, alt: 'Three plated hand-cut ribeye steaks with mashed potatoes and au jus', pos: 'center 50%' },
  { src: '/images/blueCheeseStripNew.jpg', w: 659, h: 693, alt: 'Blue cheese New York strip with crispy onions, baby potatoes and green beans', pos: 'center 48%' },
  { src: '/images/scallopsNew.jpg', w: 520, h: 693, alt: 'Seared jumbo shrimp and sea scallops over risotto', pos: 'center 55%' },
  { src: '/images/grilledSalmon.jpg', w: 520, h: 693, alt: 'Grilled salmon with mashed potatoes, vegetable slaw and Brussels sprouts', pos: 'center 48%' },
  { src: '/images/herbFish.jpg', w: 520, h: 693, alt: 'Herb-crusted fish with lemon and green beans', pos: 'center 52%' },
  { src: '/images/salmonCocktail.jpg', w: 520, h: 693, alt: 'Grilled salmon with fruit salsa, green beans and a pink cocktail', pos: 'center 55%' },
  { src: '/images/dinnerForTwoNew.jpg', w: 530, h: 693, alt: 'Two steak dinners with asparagus and baby potatoes, set for dinner for two by candlelight', pos: 'center 45%' },
  { src: '/images/duckWontons.jpg', w: 1024, h: 768, alt: 'Crispy duck wontons with bacon jam', pos: 'center 50%' },
  { src: '/images/caramelCheesecake.jpg', w: 520, h: 693, alt: 'Slice of cheesecake with caramel drizzle and whipped cream', pos: 'center 50%' }
];

export default function DineGallery() {
  return (
    <div className="dine-grid" id="dineGrid">
      {PHOTOS.map(function (photo, i) {
        return (
          <button type="button" className="zoom" key={photo.src} data-dine={i} aria-label={'Open photo: ' + photo.alt}>
            <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} decoding="async" style={{ objectPosition: photo.pos }} />
          </button>
        );
      })}
    </div>
  );
}
