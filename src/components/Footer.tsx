import {STORE_INFO, buildWhatsAppUrl} from '../data/catalog';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá Wanted Games! Vim pelo site e gostaria de mais informações.'
  );

  return (
    <footer className="wanted-ink-bg border-t-4 border-[#C41E22] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold tracking-tight uppercase">
              <span className="text-[#C41E22]">Wanted</span>{' '}
              <span className="text-white">Games</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-300">
              Consoles novos e seminovos, jogos originais, controles e avaliação do seu usado na hora no coração gamer de São Paulo.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-wider text-[#C41E22] uppercase">
              Loja Física & Horário
            </p>
            <p className="mt-2 text-sm font-medium text-white">{STORE_INFO.address}</p>
            <p className="text-sm text-neutral-300">{STORE_INFO.city}</p>
            <p className="mt-3 font-mono text-xs text-neutral-300 tabular-nums">
              {STORE_INFO.hoursWeek}
            </p>
            <p className="font-mono text-xs text-neutral-300 tabular-nums">
              {STORE_INFO.hoursSat}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wider text-[#C41E22] uppercase">
              Canais Oficiais
            </p>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 underline-offset-4 hover:text-white hover:underline"
                >
                  WhatsApp: {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 underline-offset-4 hover:text-white hover:underline"
                >
                  Instagram: {STORE_INFO.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-200 underline-offset-4 hover:text-white hover:underline"
                >
                  Como chegar (Google Maps)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Wanted Games · Viaduto Santa Ifigênia, Loja 03.</p>
          <p>Novos · Seminovos · Trocas · Parcelamento em até 12x</p>
        </div>
      </div>
    </footer>
  );
}
