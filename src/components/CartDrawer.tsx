import {MessageCircle, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {type Product, type ProductVariant, buildWhatsAppUrl, formatBRL} from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const PAYMENT_OPTIONS = [
  'Cartão de Crédito (até 12x)',
  'Pix / Dinheiro na Retirada',
  'Usado na Troca + Diferença',
];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const unitPrice = item.variant?.price ?? item.product.price;
    return sum + unitPrice * item.quantity;
  }, 0);

  const whatsappOrderText = [
    `Olá Wanted Games! Gostaria de reservar/consultar este pedido:`,
    customerName.trim() ? `Cliente: ${customerName.trim()}` : null,
    '',
    ...items.map((item) => {
      const unitPrice = item.variant?.price ?? item.product.price;
      const variantLabel = item.variant ? ` (${item.variant.label})` : '';
      return `• ${item.quantity}x ${item.product.name}${variantLabel} — ${formatBRL(
        unitPrice * item.quantity
      )}`;
    }),
    '',
    `Subtotal estimado: ${formatBRL(subtotal)}`,
    `Forma de pagamento: ${paymentMethod}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const whatsappCheckoutUrl = buildWhatsAppUrl(whatsappOrderText);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l-2 border-[#121212] bg-[#F2F0EB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#121212] bg-[#FAF9F6] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C41E22]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold tracking-wide text-[#121212] uppercase"
            >
              Sua Sacola de Pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#121212] bg-white text-[#121212] hover:bg-[#121212] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 text-[#52504C]/50" aria-hidden="true" />
              <p className="mt-4 font-display text-xl font-bold text-[#121212] uppercase">
                Sua sacola está vazia
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#52504C]">
                Adicione consoles, jogos ou controles do catálogo para montar seu orçamento e enviar direto para o WhatsApp da loja.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[42px] border-2 border-[#121212] bg-[#C41E22] px-5 py-2 text-xs font-bold tracking-wide text-white uppercase hover:bg-[#9B1518] cursor-pointer"
              >
                Explorar Catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const unitPrice = item.variant?.price ?? item.product.price;
                return (
                  <div
                    key={item.key}
                    className="flex gap-3.5 border-2 border-[#121212] bg-[#FAF9F6] p-3"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="h-20 w-24 shrink-0 border border-[#121212] object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <p className="text-sm font-bold leading-snug text-[#121212]">
                          {item.product.name}
                        </p>
                        {item.variant && (
                          <p className="mt-0.5 text-xs font-medium text-[#C41E22]">
                            {item.variant.label}
                          </p>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#121212] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Diminuir quantidade"
                            className="flex h-7 w-7 items-center justify-center text-[#121212] hover:bg-[#E8E5DD] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 font-mono text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-7 w-7 items-center justify-center text-[#121212] hover:bg-[#E8E5DD] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="font-mono text-sm font-semibold text-[#121212] tabular-nums">
                          {formatBRL(unitPrice * item.quantity)}
                        </p>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remover ${item.product.name}`}
                          className="p-1 text-[#52504C] hover:text-[#C41E22] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Checkout Preferences */}
              <div className="mt-6 space-y-3 border-t-2 border-[#121212] pt-4">
                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-bold tracking-wide text-[#121212] uppercase"
                  >
                    Seu Nome (opcional)
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Como prefere ser chamado?"
                    className="mt-1 min-h-[40px] w-full border-2 border-[#121212] bg-white px-3 py-1.5 text-sm text-[#121212] focus:border-[#C41E22] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-payment"
                    className="block text-xs font-bold tracking-wide text-[#121212] uppercase"
                  >
                    Preferência de Pagamento
                  </label>
                  <select
                    id="cart-payment"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 min-h-[40px] w-full border-2 border-[#121212] bg-white px-3 py-1.5 text-sm text-[#121212] focus:border-[#C41E22] focus:outline-none"
                  >
                    {PAYMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t-2 border-[#121212] bg-[#FAF9F6] p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold tracking-wide text-[#52504C] uppercase">
                Subtotal Estimado
              </span>
              <span className="font-mono text-xl font-bold text-[#121212] tabular-nums">
                {formatBRL(subtotal)}
              </span>
            </div>
            <p className="mt-0.5 text-right text-xs text-[#52504C] tabular-nums">
              ou até 12x de {formatBRL(subtotal / 12)} no cartão
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#121212] bg-[#C41E22] px-5 py-3 text-xs font-bold tracking-wide text-white uppercase shadow-[3px_3px_0px_#121212] transition-colors hover:bg-[#9B1518]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enviar Pedido pelo WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClearCart}
                className="min-h-[38px] w-full text-xs font-semibold text-[#52504C] hover:text-[#121212] cursor-pointer"
              >
                Esvaziar sacola
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
