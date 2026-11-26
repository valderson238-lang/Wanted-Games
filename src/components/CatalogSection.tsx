import {Plus, Search, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
  type ProductVariant,
  formatBRL,
} from '../data/catalog';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, variant?: ProductVariant) => void;
}

export function CatalogSection({onSelectProduct, onQuickAdd}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesQuery =
        q.length === 0 ||
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.shortSpecs.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="catalogo" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Controls */}
        <div className="flex flex-col gap-6 border-b-2 border-[#121212] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C41E22] uppercase">
              Vitrine Wanted Games
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#121212] uppercase sm:text-4xl">
              Catálogo em Destaque
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52504C]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar PS5, Switch, GTA VI..."
              aria-label="Buscar produtos no catálogo"
              className="min-h-[42px] w-full border-2 border-[#121212] bg-[#FAF9F6] pr-9 pl-10 text-sm text-[#121212] placeholder:text-[#52504C]/70 focus:border-[#C41E22] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#52504C] hover:text-[#121212] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filtrar por categoria"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] border-2 px-4 py-2 text-xs font-bold tracking-wide uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E22] ${
                  isActive
                    ? 'border-[#121212] bg-[#121212] text-white'
                    : 'border-[#121212] bg-[#FAF9F6] text-[#121212] hover:border-[#C41E22] hover:text-[#C41E22]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 border-2 border-[#121212] bg-[#FAF9F6] p-10 text-center">
            <p className="font-display text-xl font-bold uppercase text-[#121212]">
              Nenhum produto encontrado
            </p>
            <p className="mt-2 text-sm text-[#52504C]">
              Não encontramos itens com "{searchQuery}". Você pode limpar o filtro ou consultar nossa equipe diretamente pelo WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center border-2 border-[#121212] bg-[#C41E22] px-5 py-2 text-xs font-bold tracking-wide text-white uppercase hover:bg-[#9B1518] cursor-pointer"
            >
              Mostrar Todos os Produtos
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const displayPrice = product.variants?.[0]?.price ?? product.price;
              const installment = displayPrice / 12;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between border-2 border-[#121212] bg-[#FAF9F6] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#C41E22]"
                >
                  <div>
                    {/* Product Image Container */}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full overflow-hidden border-b-2 border-[#121212] bg-[#141414] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E22]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>

                    {/* Clean Unboxed Metadata & Title */}
                    <div className="p-5 pb-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#52504C]">
                        <span className="uppercase">{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#C41E22] font-semibold">{product.condition}</span>
                      </div>

                      <h3 className="mt-1.5 font-sans text-base font-bold leading-snug text-[#121212]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#C41E22] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-1.5 text-xs text-[#52504C]">{product.shortSpecs}</p>
                    </div>
                  </div>

                  {/* Price & Actions Footer */}
                  <div className="mt-auto border-t border-[#121212]/15 px-5 py-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <p className="font-mono text-lg font-semibold tracking-tight text-[#121212] tabular-nums">
                          {product.variants ? 'A partir de ' : ''}
                          {formatBRL(displayPrice)}
                        </p>
                        <p className="text-xs text-[#52504C] tabular-nums">
                          ou 12x de {formatBRL(installment)}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#121212]">
                        {product.availability}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="min-h-[40px] flex-1 border-2 border-[#121212] bg-white px-3 py-2 text-xs font-bold tracking-wide text-[#121212] uppercase transition-colors hover:bg-[#121212] hover:text-white whitespace-nowrap cursor-pointer"
                      >
                        Ver Detalhes
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product, product.variants?.[0])}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border-2 border-[#121212] bg-[#C41E22] px-4 py-2 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#9B1518] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Adicionar</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
