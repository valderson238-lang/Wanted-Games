/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Check} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CartDrawer, type CartItem} from './components/CartDrawer';
import {CatalogSection} from './components/CatalogSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProductModal} from './components/ProductModal';
import {TradeInAndStoreSection} from './components/TradeInAndStoreSection';
import {type Product, type ProductVariant} from './data/catalog';

const CART_STORAGE_KEY = 'wanted_games_cart_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!addedFeedback) return;
    const timer = window.setTimeout(() => setAddedFeedback(null), 2600);
    return () => window.clearTimeout(timer);
  }, [addedFeedback]);

  const handleAddToCart = (product: Product, variant?: ProductVariant) => {
    const itemKey = variant ? `${product.id}__${variant.id}` : product.id;
    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === itemKey);
      if (existing) {
        return prev.map((entry) =>
          entry.key === itemKey ? {...entry, quantity: entry.quantity + 1} : entry
        );
      }
      return [...prev, {key: itemKey, product, variant, quantity: 1}];
    });
    setAddedFeedback(
      `${product.name}${variant ? ` (${variant.label})` : ''} adicionado à sacola.`
    );
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? {...entry, quantity: entry.quantity + delta} : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="wanted-paper-bg min-h-screen flex flex-col text-[#121212]">
      <Navbar cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <CatalogSection
          onSelectProduct={(product) => setSelectedProduct(product)}
          onQuickAdd={handleAddToCart}
        />
        <TradeInAndStoreSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Non-intrusive Cart Feedback Toast */}
      {addedFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-40 flex max-w-sm items-center gap-3 border-2 border-[#121212] bg-[#121212] px-4 py-3 text-xs font-medium text-white shadow-[4px_4px_0px_#C41E22]"
        >
          <Check className="h-4 w-4 shrink-0 text-[#C41E22]" aria-hidden="true" />
          <span className="flex-1">{addedFeedback}</span>
          <button
            type="button"
            onClick={() => {
              setAddedFeedback(null);
              setIsCartOpen(true);
            }}
            className="font-bold text-[#C41E22] underline underline-offset-2 whitespace-nowrap cursor-pointer"
          >
            Ver sacola
          </button>
        </div>
      )}
    </div>
  );
}
