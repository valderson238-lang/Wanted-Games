import {Menu, ShoppingBag, X} from 'lucide-react';
import {useState} from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  {label: 'Catálogo', href: '#catalogo'},
  {label: 'Troca de Usados', href: '#troca'},
  {label: 'A Loja', href: '#loja'},
  {label: 'Localização', href: '#localizacao'},
];

export function Navbar({cartCount, onOpenCart}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#121212] bg-[#F2F0EB]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#topo"
          className="font-display text-2xl font-bold tracking-tight uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C41E22]"
        >
          <span className="text-[#C41E22]">Wanted</span>{' '}
          <span className="text-[#121212]">Games</span>
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#121212]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C41E22] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#C41E22] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C41E22]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 border-2 border-[#121212] bg-[#C41E22] px-4 py-2 text-xs font-bold tracking-wide text-white uppercase shadow-[3px_3px_0px_#121212] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#9B1518] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Sacola</span>
            <span className="font-mono tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-[#121212] bg-[#FAF9F6] text-[#121212] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E22]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-[#121212]/20 bg-[#FAF9F6] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 text-sm font-semibold text-[#121212] hover:text-[#C41E22]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
