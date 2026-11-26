import {Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Repeat} from 'lucide-react';
import {useState} from 'react';
import {STORE_INFO, buildWhatsAppUrl} from '../data/catalog';

const TRADE_IN_SYSTEMS = [
  'PlayStation 4 (Slim / Pro)',
  'PlayStation 5',
  'Xbox Series S',
  'Xbox Series X',
  'Xbox One (S / X)',
  'Nintendo Switch (V1 / V2 / Lite / OLED)',
  'Jogos Físicos / Controles Originais',
];

const TRADE_IN_CONDITIONS = [
  'Completo com caixa, cabos e controle original',
  'Console + cabos + controle original (sem caixa)',
  'Somente console ou com detalhes estéticos',
];

const TARGET_CONSOLES = [
  'PS5 Slim Edição Digital',
  'Combo PS5 Slim + GTA VI',
  'Nintendo Switch OLED Desbloqueado',
  'PS5 Edição Limitada Wolverine',
  'Xbox Series X / Seminovo',
  'Quero apenas vender / receber proposta',
];

export function TradeInAndStoreSection() {
  const [tradeItem, setTradeItem] = useState(TRADE_IN_SYSTEMS[0]);
  const [condition, setCondition] = useState(TRADE_IN_CONDITIONS[0]);
  const [targetConsole, setTargetConsole] = useState(TARGET_CONSOLES[0]);
  const [extraNotes, setExtraNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const tradeMessage = [
    'Olá Wanted Games! Gostaria de avaliar meu usado na troca:',
    `• Meu item: ${tradeItem}`,
    `• Estado: ${condition}`,
    `• Interesse em: ${targetConsole}`,
    extraNotes.trim() ? `• Detalhes: ${extraNotes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const tradeWhatsAppUrl = buildWhatsAppUrl(tradeMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(tradeMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="troca"
      className="border-t-2 border-[#121212] bg-[#E8E5DD]/80 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Trade-In Section */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between border-2 border-[#121212] bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C41E22] uppercase">
                Troca Inteligente
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#121212] uppercase sm:text-4xl">
                Aceitamos seu game usado na troca
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52504C]">
                Quer dar upgrade para o PlayStation 5, garantir o Nintendo Switch OLED desbloqueado ou trocar seus jogos antigos? Trazendo seu console para avaliação na loja ou enviando os dados abaixo, abatemos o valor na hora.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="trade-item"
                    className="block text-xs font-bold tracking-wide text-[#121212] uppercase"
                  >
                    O que você tem para troca?
                  </label>
                  <select
                    id="trade-item"
                    value={tradeItem}
                    onChange={(e) => setTradeItem(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full border-2 border-[#121212] bg-white px-3 py-2 text-sm text-[#121212] focus:border-[#C41E22] focus:outline-none"
                  >
                    {TRADE_IN_SYSTEMS.map((sys) => (
                      <option key={sys} value={sys}>
                        {sys}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="trade-target"
                    className="block text-xs font-bold tracking-wide text-[#121212] uppercase"
                  >
                    Qual produto deseja levar?
                  </label>
                  <select
                    id="trade-target"
                    value={targetConsole}
                    onChange={(e) => setTargetConsole(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full border-2 border-[#121212] bg-white px-3 py-2 text-sm text-[#121212] focus:border-[#C41E22] focus:outline-none"
                  >
                    {TARGET_CONSOLES.map((target) => (
                      <option key={target} value={target}>
                        {target}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="trade-condition"
                  className="block text-xs font-bold tracking-wide text-[#121212] uppercase"
                >
                  Estado de conservação e acessórios
                </label>
                <select
                  id="trade-condition"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full border-2 border-[#121212] bg-white px-3 py-2 text-sm text-[#121212] focus:border-[#C41E22] focus:outline-none"
                >
                  {TRADE_IN_CONDITIONS.map((cond) => (
                    <option key={cond} value={cond}>
                      {cond}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="trade-notes"
                  className="block text-xs font-bold tracking-wide text-[#121212] uppercase"
                >
                  Jogos inclusos ou observações (opcional)
                </label>
                <input
                  id="trade-notes"
                  type="text"
                  value={extraNotes}
                  onChange={(e) => setExtraNotes(e.target.value)}
                  placeholder="Ex: 2 controles originais + 3 jogos em mídia física"
                  className="mt-1.5 min-h-[42px] w-full border-2 border-[#121212] bg-white px-3 py-2 text-sm text-[#121212] placeholder:text-[#52504C]/70 focus:border-[#C41E22] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[#121212]/15">
              <a
                href={tradeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border-2 border-[#121212] bg-[#C41E22] px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-[3px_3px_0px_#121212] transition-colors hover:bg-[#9B1518]"
              >
                <Repeat className="h-4 w-4" aria-hidden="true" />
                <span>Enviar para Avaliação no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[44px] items-center gap-2 border-2 border-[#121212] bg-white px-4 py-2.5 text-xs font-bold tracking-wide text-[#121212] uppercase transition-colors hover:bg-[#121212] hover:text-white cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>Texto Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copiar Dados</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Promo / Store Showcase Card */}
          <div className="flex flex-col border-2 border-[#121212] bg-[#121212] shadow-[6px_6px_0px_#C41E22] lg:col-span-5">
            <div className="relative flex-1 min-h-[300px] overflow-hidden">
              <img
                src="/assets/aistudio/Comece_a_semana_no_melhor_estilo_gamer______A_Wanted_Games_est__pronta_para_receber_voc__com_consoles_novos_e_seminovos__condi__es_especiais_e_JPG__3ad08280.jpg"
                alt="Consoles novos e seminovos aceitos na Wanted Games: PS5, Xbox Series S, PS4 e Nintendo Switch"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
            <div className="border-t-2 border-[#121212] bg-[#121212] p-5 text-white">
              <p className="font-display text-xl font-bold tracking-wide uppercase">
                Avaliação rápida na hora
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                Testamos seu aparelho no balcão da Loja 03 e você já sai com seu console novo ou seminovo configurado e com garantia.
              </p>
            </div>
          </div>
        </div>

        {/* Part 2: Physical Store & Location */}
        <div
          id="loja"
          className="mt-14 grid grid-cols-1 gap-8 border-2 border-[#121212] bg-[#FAF9F6] p-6 sm:p-8 lg:grid-cols-12 lg:items-stretch"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="overflow-hidden border-2 border-[#121212] bg-[#121212]">
              <img
                src={STORE_INFO.storefrontImage}
                alt="Balcão e prateleiras reais da Wanted Games no Viaduto Santa Ifigênia, Loja 03"
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-full"
              />
            </div>
            <div className="overflow-hidden border-2 border-[#121212] bg-[#121212]">
              <img
                src={STORE_INFO.shelvesImage}
                alt="Prateleira de consoles PS5, Xbox One S e controles originais na Wanted Games"
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-full"
              />
            </div>
          </div>

          <div id="localizacao" className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C41E22] uppercase">
                Visite Nossa Loja Física
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#121212] uppercase">
                Santa Ifigênia, Loja 03
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52504C]">
                Venha conferir de perto nossa vitrine de consoles, controles especiais e jogos lacrados. Atendimento direto no balcão com teste completo na sua frente.
              </p>

              <dl className="mt-6 space-y-4 border-t border-[#121212]/15 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C41E22]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold tracking-wide text-[#52504C] uppercase">
                      Endereço
                    </dt>
                    <dd className="font-semibold text-[#121212]">
                      {STORE_INFO.address}
                    </dd>
                    <dd className="text-xs text-[#52504C]">{STORE_INFO.city}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C41E22]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold tracking-wide text-[#52504C] uppercase">
                      Horário de Atendimento
                    </dt>
                    <dd className="font-mono text-xs font-semibold text-[#121212] tabular-nums">
                      {STORE_INFO.hoursWeek}
                    </dd>
                    <dd className="font-mono text-xs font-semibold text-[#121212] tabular-nums">
                      {STORE_INFO.hoursSat}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C41E22]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold tracking-wide text-[#52504C] uppercase">
                      WhatsApp e Vendas
                    </dt>
                    <dd className="font-mono text-sm font-semibold text-[#121212] tabular-nums">
                      {STORE_INFO.phoneDisplay}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 border-2 border-[#121212] bg-[#121212] px-4 py-2 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#C41E22] whitespace-nowrap"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Abrir no Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 border-2 border-[#121212] bg-white px-4 py-2 text-xs font-bold tracking-wide text-[#121212] uppercase transition-colors hover:border-[#C41E22] hover:text-[#C41E22] whitespace-nowrap"
              >
                <span>{STORE_INFO.instagramHandle}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
