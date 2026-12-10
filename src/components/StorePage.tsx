import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_PRODUCTS, StoreProduct } from '../data/clubData';
import { ResilientImage } from './ResilientImage';
import { SanliurfasporCrest } from './UrfaBranding';

export interface CartItem {
  product: StoreProduct;
  size: string;
  quantity: number;
}

interface StorePageProps {
  cart: CartItem[];
  onAddToCart: (product: StoreProduct, size: string) => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

type StoreCategory = 'Tümü' | 'Forma' | 'Sweatshirt' | 'Atkı & Aksesuar' | 'Koleksiyon';

const ProductVisualFallback: React.FC<{ product: StoreProduct }> = ({ product }) => {
  if (product.image) {
    return (
      <ResilientImage
        src={product.image}
        alt={product.name}
        aspectClass="aspect-[4/3]"
      />
    );
  }

  return (
    <div className="aspect-[4/3] w-full bg-[#F2F0E8] border-b border-[#E2DFD3] flex items-center justify-center p-6 relative overflow-hidden">
      {product.variantStyle === 'jersey-away' && (
        <svg viewBox="0 0 220 180" className="w-44 h-36" fill="none">
          <path
            d="M68 20L32 42L44 76L62 68V166H158V68L176 76L188 42L152 20L132 14C125 24 95 24 88 14L68 20Z"
            fill="#FAFAF7"
            stroke="#111512"
            strokeWidth="2.5"
          />
          <rect x="62" y="72" width="96" height="14" fill="#0E6B3A" />
          <rect x="62" y="88" width="96" height="6" fill="#EAB308" />
          <path d="M88 14C95 26 125 26 132 14" stroke="#0E6B3A" strokeWidth="3.5" />
          <circle cx="132" cy="48" r="10" fill="#0E6B3A" stroke="#EAB308" strokeWidth="2" />
        </svg>
      )}
      {product.variantStyle === 'scarf-forza' && (
        <svg viewBox="0 0 240 160" className="w-48 h-32" fill="none">
          <rect x="28" y="54" width="184" height="44" rx="4" fill="#0E6B3A" stroke="#0B0E0C" strokeWidth="2" />
          <rect x="52" y="54" width="24" height="44" fill="#EAB308" />
          <rect x="108" y="54" width="24" height="44" fill="#EAB308" />
          <rect x="164" y="54" width="24" height="44" fill="#EAB308" />
          <text
            x="120"
            y="81"
            textAnchor="middle"
            fill="#0B0E0C"
            fontSize="12"
            fontWeight="800"
            fontFamily="Barlow Condensed, sans-serif"
          >
            FORZA GÜNEYLİLER · 1969
          </text>
        </svg>
      )}
      {product.variantStyle === 'jacket-obsidian' && (
        <svg viewBox="0 0 220 180" className="w-44 h-36" fill="none">
          <path
            d="M68 20L30 44L40 84L60 76V166H160V76L180 84L190 44L152 20L132 14H88L68 20Z"
            fill="#0B0E0C"
            stroke="#222924"
            strokeWidth="2.5"
          />
          <line x1="110" y1="16" x2="110" y2="166" stroke="#EAB308" strokeWidth="2.5" />
          <rect x="122" y="42" width="18" height="22" rx="2" fill="#0E6B3A" stroke="#EAB308" strokeWidth="1.5" />
        </svg>
      )}
      {product.variantStyle === 'cap-urfa' && (
        <svg viewBox="0 0 220 160" className="w-44 h-32" fill="none">
          <path
            d="M48 98C48 56 76 34 110 34C144 34 172 56 172 98H48Z"
            fill="#0E6B3A"
            stroke="#0B0E0C"
            strokeWidth="2.5"
          />
          <path d="M40 98H188C194 98 196 112 174 114H48L40 98Z" fill="#094D29" stroke="#0B0E0C" strokeWidth="2" />
          <circle cx="110" cy="68" r="12" fill="#0B0E0C" stroke="#EAB308" strokeWidth="2" />
          <text x="110" y="72" textAnchor="middle" fill="#EAB308" fontSize="9" fontWeight="800">
            1969
          </text>
        </svg>
      )}
    </div>
  );
};

export const StorePage: React.FC<StorePageProps> = ({
  cart,
  onAddToCart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  cartOpen,
  setCartOpen,
}) => {
  const [category, setCategory] = useState<StoreCategory>('Tümü');
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [formError, setFormError] = useState('');

  const categories: StoreCategory[] = ['Tümü', 'Forma', 'Sweatshirt', 'Atkı & Aksesuar', 'Koleksiyon'];

  const filteredProducts =
    category === 'Tümü'
      ? STORE_PRODUCTS
      : STORE_PRODUCTS.filter((p) => p.category === category);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 1500;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 89;

  const openProduct = (product: StoreProduct) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 3 || customerPhone.trim().length < 7 || customerAddress.trim().length < 10) {
      setFormError('Lütfen ad soyad, telefon ve açık teslimat adresini eksiksiz giriniz.');
      return;
    }
    setFormError('');
    onClearCart();
    setOrderCompleted(true);
  };

  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      {/* Mağaza Üst Alan */}
      <section className="bg-[#0B0E0C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#EAB308]">
              URFASTORE · RESMİ KULÜP MAĞAZASI
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              2026–27 Sezonu Lisanslı Ürünler
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
              Her UrfaStore alışverişi doğrudan Şanlıurfaspor Kulübü'ne gelir sağlar. 1.500 TL ve
              üzeri siparişlerde ücretsiz kargo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderCompleted(false);
              setCartOpen(true);
            }}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-[#EAB308] hover:bg-[#FACC15] text-[#0B0E0C] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Sepetim ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
          </button>
        </div>
      </section>

      {/* Kategori Filtreleri ve 3 Sütunlu Ürün Izgarası */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F0E8] border border-[#E2DFD3] rounded-lg w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#0E6B3A] text-white'
                  : 'text-neutral-700 hover:text-[#111512]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-[#E2DFD3] rounded-lg overflow-hidden flex flex-col justify-between group hover:border-[#0E6B3A] transition-colors"
            >
              <button
                type="button"
                onClick={() => openProduct(product)}
                className="text-left block w-full focus-visible:outline-2 focus-visible:outline-[#0E6B3A]"
              >
                <ProductVisualFallback product={product} />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>{product.category}</span>
                    <span className="font-semibold text-[#0E6B3A]">{product.tag}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#111512] group-hover:text-[#0E6B3A] transition-colors leading-snug">
                    {product.name}
                  </h2>
                  <p className="font-mono text-base font-bold text-[#111512] tabular-nums pt-1">
                    {product.price.toLocaleString('tr-TR')} TL
                  </p>
                </div>
              </button>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openProduct(product)}
                  className="w-full py-2.5 px-4 rounded-md bg-[#F2F0E8] hover:bg-[#0E6B3A] text-[#111512] hover:text-white text-sm font-semibold transition-colors"
                >
                  Beden Seç ve Sepete Ekle
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ürün Detay Modalı */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white border border-[#E2DFD3] rounded-lg max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-6 bg-[#F2F0E8] flex items-center">
              <div className="w-full">
                <ProductVisualFallback product={selectedProduct} />
              </div>
            </div>
            <div className="md:col-span-6 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-[#0E6B3A]">
                    {selectedProduct.category} · {selectedProduct.tag}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Kapat"
                    className="p-1 text-neutral-500 hover:text-[#111512]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#111512]">
                  {selectedProduct.name}
                </h2>
                <p className="font-mono text-xl font-bold text-[#0E6B3A] tabular-nums">
                  {selectedProduct.price.toLocaleString('tr-TR')} TL
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="pt-2 space-y-2">
                  <p className="text-xs font-semibold text-neutral-700">Beden Seçimi</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                          selectedSize === size
                            ? 'bg-[#0B0E0C] text-white border-[#0B0E0C]'
                            : 'bg-white text-neutral-700 border-[#E2DFD3] hover:border-[#0B0E0C]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(selectedProduct, selectedSize);
                  setSelectedProduct(null);
                  setOrderCompleted(false);
                  setCartOpen(true);
                }}
                className="w-full py-3 px-4 rounded-md bg-[#0E6B3A] hover:bg-[#094D29] text-white text-sm font-semibold transition-colors"
              >
                Sepete Ekle — {selectedProduct.price.toLocaleString('tr-TR')} TL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Kayar Sepet Çekmecesi */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Alışveriş Sepeti"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-[#E2DFD3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <SanliurfasporCrest className="w-6 h-7" />
                <h2 className="font-display text-2xl font-bold text-[#111512]">
                  UrfaStore Sepetim
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Sepeti Kapat"
                className="p-2 text-neutral-500 hover:text-[#111512]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {orderCompleted ? (
                <div className="bg-[#F2F0E8] border border-[#0E6B3A]/30 rounded-lg p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#0E6B3A] font-semibold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Sipariş #URF-2026 Onaylandı</span>
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    Teşekkürler <span className="font-semibold">{customerName}</span>. Lisanslı
                    Şanlıurfaspor ürünleriniz hazırlanıyor ve kargo takip bilgisi telefonunuza
                    iletilecektir.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className="w-10 h-10 text-neutral-300 mx-auto" />
                  <p className="font-display text-2xl font-bold text-[#111512]">
                    Sepetiniz şu an boş
                  </p>
                  <p className="text-sm text-neutral-500">
                    2026–27 sezonu resmi formalarını ve taraftar ürünlerini inceleyin.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={`${item.product.id}-${item.size}`}
                        className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2DFD3]"
                      >
                        <div className="space-y-1 flex-1">
                          <p className="text-sm font-semibold text-[#111512]">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-neutral-500">
                            Beden: {item.size} ·{' '}
                            <span className="font-mono tabular-nums">
                              {item.product.price.toLocaleString('tr-TR')} TL
                            </span>
                          </p>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                              aria-label="Adet azalt"
                              className="p-1.5 border border-[#E2DFD3] rounded hover:bg-[#F2F0E8]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-xs font-semibold w-5 text-center tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                              aria-label="Adet artır"
                              className="p-1.5 border border-[#E2DFD3] rounded hover:bg-[#F2F0E8]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <div className="text-right space-y-2">
                          <p className="font-mono text-sm font-bold text-[#111512] tabular-nums">
                            {(item.product.price * item.quantity).toLocaleString('tr-TR')} TL
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label="Ürünü kaldır"
                            className="text-neutral-400 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4 ml-auto" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Kapıda Ödeme / Sipariş Doğrulama Formu */}
                  <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-2">
                    <p className="text-xs font-semibold text-[#0E6B3A]">
                      TESLİMAT VE SİPARİŞ BİLGİLERİ
                    </p>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ad Soyad"
                      className="w-full px-3 py-2 text-sm border border-[#E2DFD3] rounded-md focus:outline-none focus:border-[#0E6B3A]"
                    />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Telefon (05XX XXX XX XX)"
                      className="w-full px-3 py-2 text-sm border border-[#E2DFD3] rounded-md focus:outline-none focus:border-[#0E6B3A]"
                    />
                    <textarea
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Açık Teslimat Adresi (İl / İlçe / Mahalle)"
                      className="w-full px-3 py-2 text-sm border border-[#E2DFD3] rounded-md focus:outline-none focus:border-[#0E6B3A]"
                    />
                    {formError && <p className="text-xs text-red-700 font-medium">{formError}</p>}
                  </form>
                </>
              )}
            </div>

            {cart.length > 0 && !orderCompleted && (
              <div className="p-5 border-t border-[#E2DFD3] bg-[#FAFAF7] space-y-3">
                <div className="space-y-1 text-xs text-neutral-600">
                  <div className="flex justify-between">
                    <span>Ara Toplam</span>
                    <span className="font-mono tabular-nums">
                      {subtotal.toLocaleString('tr-TR')} TL
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Kargo</span>
                    <span className="font-mono tabular-nums">
                      {shippingCost === 0 ? 'Ücretsiz' : `${shippingCost} TL`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#111512] pt-1 border-t border-[#E2DFD3]">
                    <span>Toplam (Kapıda Ödeme / Havale)</span>
                    <span className="font-mono tabular-nums">
                      {(subtotal + shippingCost).toLocaleString('tr-TR')} TL
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="checkout-form"
                  className="w-full py-3 px-4 rounded-md bg-[#0E6B3A] hover:bg-[#094D29] text-white text-sm font-semibold transition-colors"
                >
                  Siparişi Onayla
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
