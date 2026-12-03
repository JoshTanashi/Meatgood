import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Fab from './components/Fab.jsx';
import Sprite from './components/Sprite.jsx';
import { useRouteBrand } from './lib/brand.jsx';
import Welcome from './pages/Welcome.jsx';
import Home from './pages/Home.jsx';
import Brand from './pages/Brand.jsx';
import Products from './pages/Products.jsx';
import Product from './pages/Product.jsx';
import Specials from './pages/Specials.jsx';
import Trade from './pages/Trade.jsx';
import Stores from './pages/Stores.jsx';
import InStore from './pages/InStore.jsx';
import TakeAway from './pages/TakeAway.jsx';
import Recipes from './pages/Recipes.jsx';
import Recipe from './pages/Recipe.jsx';
import Factory from './pages/Factory.jsx';
import FoodSafety from './pages/FoodSafety.jsx';
import About from './pages/About.jsx';
import Franchise from './pages/Franchise.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const Admin = lazy(() => import('./pages/Admin.jsx'));

/** Page change: swap straight away, back to the top, focus moves to the content. */
function usePageChange() {
  const location = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [location.pathname]);
  return location;
}

/**
 * First visit to the home page: the "What would you like today?" chooser opens over
 * the home page. Home still paints at once (fast first paint, and search engines see it).
 */
function useFirstVisit() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let seen = true;
    try { seen = Boolean(localStorage.getItem('mg-welcomed')); } catch { /* treat as seen */ }
    if (pathname === '/' && !seen) setShow(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return [show, () => setShow(false)];
}

export default function App() {
  useRouteBrand();
  const [welcome, closeWelcome] = useFirstVisit();
  const shown = usePageChange();
  const routes = (
    <Routes location={shown}>
      <Route path="/" element={<Home />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/brands/:slug" element={<Brand />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<Product />} />
      <Route path="/specials" element={<Specials />} />
      <Route path="/trade" element={<Trade />} />
      <Route path="/stores" element={<Stores />} />
      <Route path="/in-store" element={<InStore />} />
      <Route path="/take-away" element={<TakeAway />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/recipes/:id" element={<Recipe />} />
      <Route path="/factory" element={<Factory />} />
      <Route path="/food-safety" element={<FoodSafety />} />
      <Route path="/about" element={<About />} />
      <Route path="/franchise" element={<Franchise />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin" element={<Suspense fallback={<div className="band">Loading…</div>}><Admin /></Suspense>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
  if (shown.pathname === '/welcome') {
    return <><Sprite /><div className="page">{routes}</div></>;
  }
  return (
    <>
      <Sprite />
      <Header />
      <main id="main" tabIndex={-1} className="page" style={{ outline: 'none' }}>{routes}</main>
      <Fab />
      <Footer />
      {welcome && <Welcome overlay onDone={closeWelcome} />}
    </>
  );
}
