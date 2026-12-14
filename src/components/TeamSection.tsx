import { TEAM_MEMBERS } from '../data/prodwareData';

export function TeamSection() {
  return (
    <section className="bg-[#F6F6F4] border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs text-neutral-500 mb-3">Il Team e i Ruoli</p>
            <h2 className="font-editorial text-3xl sm:text-4xl leading-[1.1] tracking-tight text-[#09090B] text-balance">
              Competenze tecniche, design e tutela legale in un unico gruppo.
            </h2>
            <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
              Ogni progetto ProdWare nasce dall’integrazione diretta tra direzione strategica,
              gestione operativa, design dell’identità (incluso il logo ufficiale) e supervisione
              legale e amministrativa. I cinque soci indicati nella bozza di Atto Costitutivo e
              Statuto S.r.l. separano le cariche legali dalle deleghe operative interne (Art. 15).
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-neutral-300 divide-y divide-neutral-200">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="p-5 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4 font-medium text-base text-[#09090B]">
                  {member.name}
                </div>
                <div className="sm:col-span-3 font-mono text-xs font-medium text-neutral-500">
                  {member.role}
                </div>
                <div className="sm:col-span-5 text-sm text-neutral-600 leading-relaxed">
                  {member.focus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
