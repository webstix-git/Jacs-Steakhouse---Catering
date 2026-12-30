'use client';

import { useEffect, useState } from 'react';

const SLIDES = [
  { src: '/images/ribeyeSteaks.jpg', w: 1024, h: 787, alt: 'Three plated hand-cut ribeye steaks with mashed potatoes and au jus', pos: 'center 50%' },
  { src: '/images/blueCheeseStripNew.jpg', w: 659, h: 693, alt: 'Blue cheese New York strip with crispy onions, baby potatoes and green beans', pos: 'center 48%' },
  { src: '/images/blueCheeseSteak.jpg', w: 520, h: 693, alt: 'Steak topped with blue cheese crumbles, roasted potatoes and green beans', pos: 'center 58%' },
  { src: '/images/scallopsNew.jpg', w: 520, h: 693, alt: 'Seared jumbo shrimp and sea scallops over risotto', pos: 'center 55%' },
  { src: '/images/grilledSalmon.jpg', w: 520, h: 693, alt: 'Grilled salmon with mashed potatoes, vegetable slaw and Brussels sprouts', pos: 'center 48%' },
  { src: '/images/herbFish.jpg', w: 520, h: 693, alt: 'Herb-crusted fish with lemon and green beans', pos: 'center 52%' },
  { src: '/images/salmonCocktail.jpg', w: 520, h: 693, alt: 'Grilled salmon with fruit salsa, green beans and a pink cocktail', pos: 'center 55%' },
  { src: '/images/dinnerForTwoNew.jpg', w: 530, h: 693, alt: 'Two steak dinners with asparagus and baby potatoes, set for dinner for two by candlelight', pos: 'center 45%' },
  { src: '/images/duckWontons.jpg', w: 1024, h: 768, alt: 'Crispy duck wontons with bacon jam', pos: 'center 50%' },
  { src: '/images/brusselsSprouts.jpg', w: 520, h: 693, alt: 'Roasted Brussels sprouts with bacon and Parmesan', pos: 'center 48%' },
  { src: '/images/caramelCheesecake.jpg', w: 520, h: 693, alt: 'Slice of cheesecake with caramel drizzle and whipped cream', pos: 'center 50%' },
  { src: '/images/cheesecakeCaramel.jpg', w: 520, h: 693, alt: 'Cheesecake with caramel sauce and whipped cream', pos: 'center 48%' },
  { src: '/images/chocolateCake.jpg', w: 520, h: 693, alt: 'Warm chocolate cake with vanilla ice cream', pos: 'center 52%' },
  { src: '/images/signatureRoomNew.jpg', w: 1024, h: 576, alt: "The Signature Room at JAC's Signature Steakhouse in La Crosse", pos: 'center 50%' },
  { src: '/images/reserveRoom.jpg', w: 768, h: 1024, alt: "The Reserve Room at JAC's Steakhouse in Tomah", pos: 'center 45%' }
];

export default function DineCarousel() {
  const [index, setIndex] = useState(0);
  const total = SLIDES.length;
  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;
  const focus = SLIDES[index];
  const prev = SLIDES[prevIndex];
  const next = SLIDES[nextIndex];

  useEffect(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var t = setInterval(function () {
      setIndex(function (n) { return (n + 1) % total; });
    }, 3500);
    return function () { clearInterval(t); };
  }, [total]);

  function go(nextIndexValue) {
    setIndex((nextIndexValue + total) % total);
  }

  return (
    <div className="dine-carousel" aria-roledescription="carousel" aria-label="At the table photos">
      <button type="button" className="dine-side dine-prev" onClick={function () { go(prevIndex); }} aria-label="Previous table photo">
        <img src={prev.src} alt="" width={prev.w} height={prev.h} decoding="async" style={{ objectPosition: prev.pos }} />
      </button>
      <figure className="dine-focus">
        <img key={focus.src} src={focus.src} alt={focus.alt} width={focus.w} height={focus.h} decoding="async" style={{ objectPosition: focus.pos }} />
      </figure>
      <button type="button" className="dine-side dine-next" onClick={function () { go(nextIndex); }} aria-label="Next table photo">
        <img src={next.src} alt="" width={next.w} height={next.h} decoding="async" style={{ objectPosition: next.pos }} />
      </button>
    </div>
  );
}
