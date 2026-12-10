/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NewsArticle, PageId, StoreProduct } from './data/clubData';
import { ClubFooter, ClubHeader } from './components/LayoutChrome';
import { HomePage } from './components/HomePage';
import { SquadPage } from './components/SquadPage';
import { StandingsPage } from './components/StandingsPage';
import { NewsPage } from './components/NewsPage';
import { ClubOutlookPage } from './components/ClubOutlookPage';
import { FansPage } from './components/FansPage';
import { CartItem, StorePage } from './components/StorePage';
import { HistoryPage } from './components/HistoryPage';

const CART_STORAGE_KEY = 'sanliurfaspor_store_cart_v1';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'news') {
      setSelectedArticle(null);
    }
  };

  const handleSelectArticle = (article: NewsArticle) => {
    setSelectedArticle(article);
    setActivePage('news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: StoreProduct, size: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#111512]">
      <ClubHeader
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (selectedArticle ? `-${selectedArticle.id}` : '')}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomePage onNavigate={handleNavigate} onSelectArticle={handleSelectArticle} />
            )}
            {activePage === 'squad' && <SquadPage />}
            {activePage === 'standings' && <StandingsPage />}
            {activePage === 'news' && (
              <NewsPage
                selectedArticle={selectedArticle}
                onSelectArticle={setSelectedArticle}
              />
            )}
            {activePage === 'club' && <ClubOutlookPage onNavigate={handleNavigate} />}
            {activePage === 'fans' && <FansPage onNavigate={handleNavigate} />}
            {activePage === 'history' && <HistoryPage onNavigate={handleNavigate} />}
            {activePage === 'store' && (
              <StorePage
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                cartOpen={cartOpen}
                setCartOpen={setCartOpen}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <ClubFooter onNavigate={handleNavigate} />
    </div>
  );
}
