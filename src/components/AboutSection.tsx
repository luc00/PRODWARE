import { MISSION_VISION, VALUES } from '../data/prodwareData';

export function AboutSection() {
  return (
    <section className="bg-[#F6F6F4] border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs text-neutral-500 mb-3">Identità e Metodo</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-[#09090B] text-balance">
              Tecnologia, intelligenza artificiale e solidità contrattuale per il lavoro reale.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-neutral-600 leading-relaxed">
            ProdWare è una realtà specializzata nella progettazione di soluzioni informatiche su
            misura: uniamo sviluppo software, AI responsabile e un impianto contrattuale
            trasparente dall’analisi alla manutenzione.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-neutral-300 items-stretch mb-14">
          <div className="bg-white p-7 sm:p-9 flex flex-col justify-between border-b md:border-b-0 md:border-r border-neutral-300">
            <p className="font-mono text-xs text-neutral-500 mb-4">01 · Mission</p>
            <p className="font-editorial text-2xl sm:text-[1.75rem] leading-[1.2] text-[#09090B]">
              {MISSION_VISION.mission}
            </p>
          </div>

          <div className="bg-[#09090B] text-white p-7 sm:p-9 flex flex-col justify-between">
            <p className="font-mono text-xs text-neutral-400 mb-4">02 · Vision</p>
            <p className="font-editorial text-2xl sm:text-[1.75rem] leading-[1.2] text-white">
              {MISSION_VISION.vision}
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="text-sm font-medium text-[#09090B]">I nove principi operativi</h3>
            <span className="font-mono text-xs text-neutral-500 tabular-nums">01 — 09</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-300 border border-neutral-300">
            {VALUES.map((item) => (
              <div key={item.number} className="bg-white p-6 sm:p-7 flex flex-col justify-between gap-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-base font-semibold text-[#09090B] tracking-tight">
                    {item.title}
                  </h4>
                  <span className="font-mono text-xs text-neutral-400 tabular-nums shrink-0">
                    {item.number}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
