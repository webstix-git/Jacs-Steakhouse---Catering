import { Suspense } from 'react';
import './globals.css';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SiteRuntime from '../components/SiteRuntime';
import jsonLd from '../lib/jsonld.json';

const BODY_CLASS_SCRIPT = "(function(){var p=location.pathname.replace(/\\/+$/,'')||'/';var hero={'/about':1,'/our-story':1,'/chefs-table':1,'/menus':1,'/menu-la-crosse':1,'/menu-tomah':1,'/wine-spirits':1,'/catering':1,'/catering-packages':1,'/private-dining':1,'/testimonials':1,'/locations':1,'/tomah':1,'/la-crosse':1,'/faq':1,'/gallery':1,'/contact':1,'/privacy-policy':1,'/ai-policy':1,'/ai-readiness':1};if(p==='/'){document.body.classList.add('is-home');}else if(hero[p]){document.body.classList.add('has-hero');}var header=document.querySelector('.site-header');if(header&&(p==='/'||hero[p])){header.classList.add('top');}})();";

export const metadata = {
  title: "JAC's Steakhouse | Tomah & La Crosse, Wisconsin",
  description: "JAC's Steakhouse serves expertly aged steaks, seafood and handcrafted Old Fashioneds in Tomah and La Crosse, Wisconsin. Catering and private dining available."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&family=Sacramento&family=Montserrat:ital,wght@0,500;0,600;0,700;1,400&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">Skip to main content</a>
        <TopBar />
        <Header />
        <script dangerouslySetInnerHTML={{ __html: BODY_CLASS_SCRIPT }} />
        <main id="main" tabIndex="-1">
          {children}
        </main>
        <Footer />
        <button className="to-top" type="button" aria-label="Back to top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V6" /><path d="M6 11l6-6 6 6" /></svg></button>
        <Suspense fallback={null}>
          <SiteRuntime />
        </Suspense>
      </body>
    </html>
  );
}
