import {ArrowRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {useState} from 'react';
import {STORE_INFO} from '../data/catalog';

const HERO_SLIDES = [
  {
    src: STORE_INFO.storefrontImage,
    alt: 'Fachada e balcão interno da loja Wanted Games no Viaduto Santa Ifigênia com consoles, controles e jogos',
    caption: 'Loja Física · Viaduto Santa Ifigênia, Nº 287 - Loja 03',
    subcaption: 'Vitrine com consoles novos, seminovos testados na hora e acessórios originais.',
  },
  {
    src: '/assets/aistudio/__O_COMBO_DOS_SONHOS_CHEGOU_NA_WANTED_GAMES_____Prepare-se_para_viver_grandes_aventuras_com_o_PS5_Slim_Digital___GTA_VI_______Console_PS5_Sl_JPG__80d156fc.jpg',
    alt: 'Combo PS5 Slim Digital acompanhado de Grand Theft Auto VI na Wanted Games',
    caption: 'Combo PS5 Slim Digital + GTA VI',
    subcaption: 'Console novo e lacrado acompanhado de jogo original lacrado em até 12x.',
  },
  {
    src: '/assets/aistudio/Chegou_a_hora_de_elevar_seu_n_vel_de_divers_o______Na_Wanted_Games_voc__encontra_o_Nintendo_Switch_OLED_desbloqueado__com_diversos_jogos_na_mem_JPG__a2d10b53.jpg',
    alt: 'Nintendo Switch OLED Desbloqueado com jogos na memória na Wanted Games',
    caption: 'Nintendo Switch OLED Desbloqueado',
    subcaption: 'Versões de 128GB, 256GB ou 512GB já configuradas com diversos jogos.',
  },
];

const TRUST_HIGHLIGHTS = [
  {
    value: 'Até 12x',
    label: 'Parcelamento no cartão com condições especiais na loja',
  },
  {
    value: 'Aceitamos Troca',
    label: 'Avaliamos seu console ou game usado como parte do pagamento',
  },
  {
    value: 'Novos e Lacrados',
    label: 'Consoles e mídia física com garantia e teste no balcão',
  },
  {
    value: 'Loja 03 · SP',
    label: 'Viaduto Santa Ifigênia, Nº 287 · Seg. à Sáb.',
  },
];

export function HeroSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="topo" className="border-b-2 border-[#121212] pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Authentic Brand Identity + Value Proposition */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div>
              <div className="mb-6 inline-block border-2 border-[#121212] bg-[#FAF9F6] p-2 shadow-[4px_4px_0px_#C41E22]">
                <img
                  src={STORE_INFO.logoImage}
                  alt="Logo oficial Wanted Games"
                  referrerPolicy="no-referrer"
                  className="h-28 w-auto object-contain sm:h-32"
                />
              </div>

              <p className="mb-3 text-xs font-semibold tracking-wider text-[#C41E22] uppercase">
                Viaduto Santa Ifigênia, Nº 287 · Loja 03 · São Paulo - SP
              </p>

              <h1
                className="font-display font-bold uppercase tracking-tight text-[#121212] text-balance"
                style={{fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)', lineHeight: 1.05}}
              >
                Consoles novos, seminovos e jogos que você procura.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52504C]">
                PlayStation 5, Nintendo Switch OLED desbloqueado, Xbox Series, controles originais e mídia física lacrada. Compra segura, retirada imediata no Centro de São Paulo e avaliação justa do seu game usado na troca.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalogo"
                className="inline-flex min-h-[44px] items-center gap-2 border-2 border-[#121212] bg-[#C41E22] px-6 py-3 text-sm font-bold tracking-wide text-white uppercase shadow-[4px_4px_0px_#121212] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#9B1518] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
              >
                <span>Ver Catálogo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#troca"
                className="inline-flex min-h-[44px] items-center gap-2 border-2 border-[#121212] bg-[#FAF9F6] px-6 py-3 text-sm font-bold tracking-wide text-[#121212] uppercase transition-colors duration-150 hover:bg-[#121212] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E22]"
              >
                <span>Avaliar Meu Usado</span>
              </a>
            </div>
          </div>

          {/* Right Column: Stretched Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[340px] flex-col overflow-hidden border-2 border-[#121212] bg-[#121212] shadow-[6px_6px_0px_#C41E22] sm:min-h-[420px]">
              <img
                src={currentSlide.src}
                alt={currentSlide.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full flex-1 object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold tracking-wide uppercase sm:text-2xl">
                    {currentSlide.caption}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                    {currentSlide.subcaption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto anterior"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/40 bg-black/70 text-white transition-colors hover:border-[#C41E22] hover:bg-[#C41E22] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima foto"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/40 bg-black/70 text-white transition-colors hover:border-[#C41E22] hover:bg-[#C41E22] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Store Commitment Strip */}
        <div className="mt-10 grid grid-cols-1 border-2 border-[#121212] bg-[#FAF9F6] sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.value}
              className={`p-5 ${
                idx !== 0 ? 'border-t-2 border-[#121212] sm:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l-2 sm:border-[#121212]' : ''} ${
                idx >= 2 ? 'sm:border-t-2 sm:border-[#121212] lg:border-t-0' : ''
              } ${idx > 0 ? 'lg:border-l-2 lg:border-[#121212]' : ''}`}
            >
              <p className="font-display text-xl font-bold tracking-wide text-[#C41E22] uppercase">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#52504C]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
