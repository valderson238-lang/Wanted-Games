import {Check, MessageCircle, Plus, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  type Product,
  type ProductVariant,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant?: ProductVariant) => void;
}

export function ProductModal({product, onClose, onAddToCart}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(undefined);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants?.[0]?.id);
      setActiveImageIdx(0);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const finalPrice = activeVariant?.price ?? product.price;
  const installment = finalPrice / 12;
  const activeImage = product.gallery[activeImageIdx] ?? product.image;

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Olá Wanted Games! Tenho interesse no produto: ${product.name}${
      activeVariant ? ` (${activeVariant.label})` : ''
    } - Valor ref. ${formatBRL(finalPrice)}. Ainda está disponível?`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border-2 border-[#121212] bg-[#F2F0EB] shadow-[8px_8px_0px_#C41E22]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="sticky top-3 float-right z-10 m-3 inline-flex h-10 w-10 items-center justify-center border-2 border-[#121212] bg-[#FAF9F6] text-[#121212] hover:bg-[#C41E22] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Gallery */}
          <div className="border-b-2 border-[#121212] bg-[#141414] p-4 md:col-span-6 md:border-r-2 md:border-b-0">
            <div className="aspect-[4/3] w-full overflow-hidden border border-white/15 bg-black">
              <img
                src={activeImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-[4/3] overflow-hidden border-2 cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#C41E22]'
                        : 'border-white/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} - foto ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Purchase Module */}
          <div className="flex flex-col justify-between p-6 md:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#52504C]">
                <span className="uppercase">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#C41E22]">{product.condition}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#121212] uppercase sm:text-3xl"
              >
                {product.name}
              </h2>

              <div className="mt-4 border-y-2 border-[#121212] py-4">
                <p className="font-mono text-2xl font-semibold text-[#121212] tabular-nums">
                  {formatBRL(finalPrice)}
                </p>
                <p className="mt-0.5 text-xs text-[#52504C] tabular-nums">
                  Em até 12x de {formatBRL(installment)} no cartão · Condições especiais à vista na loja
                </p>
              </div>

              {product.variants && product.variants.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold tracking-wide text-[#121212] uppercase">
                    Escolha a versão / opção:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.variants.map((variant) => {
                      const isSelected = variant.id === activeVariant?.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`min-h-[40px] border-2 px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#121212] bg-[#121212] text-white'
                              : 'border-[#121212] bg-[#FAF9F6] text-[#121212] hover:border-[#C41E22]'
                          }`}
                        >
                          {variant.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#52504C]">{product.description}</p>

              <ul className="mt-4 space-y-2">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#121212]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C41E22]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 pt-4 border-t border-[#121212]/15">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeVariant);
                  onClose();
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#121212] bg-[#C41E22] px-5 py-3 text-xs font-bold tracking-wide text-white uppercase shadow-[3px_3px_0px_#121212] transition-colors hover:bg-[#9B1518] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Adicionar à Sacola</span>
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#121212] bg-[#FAF9F6] px-5 py-3 text-xs font-bold tracking-wide text-[#121212] uppercase transition-colors hover:bg-[#121212] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar Disponibilidade no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
