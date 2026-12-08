import {ArrowRight, Check, Info} from 'lucide-react';
import {useState} from 'react';
import {PARTNER_BRANDS, type PartnerBrand} from '../data/siteData';

interface PartnersPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function PartnersPage({onNavigate}: PartnersPageProps) {
  const [selectedPartner, setSelectedPartner] = useState<PartnerBrand | null>(null);

  return (
    <div>
      {/* Bright Cobalt Corporate Hero Banner */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white py-16 lg:py-20 border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-300 mb-3">
              Nos marques partenaires
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Des alliances durables avec les leaders mondiaux du laboratoire.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-blue-100 leading-relaxed">
              TechnoLab concentre son savoir-faire sur quatre grands constructeurs internationaux pour offrir aux laboratoires tunisiens la fiabilité, la proximité et la réactivité d’un représentant officiel.
            </p>
          </div>

          <div className="mt-10 pt-7 border-t border-white/20 flex flex-wrap items-center gap-6">
            {PARTNER_BRANDS.map((brand) => (
              <a
                key={brand.id}
                href={`#${brand.id}`}
                className="text-sm font-bold text-white hover:text-amber-300 transition-colors"
              >
                {brand.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Partner Sections with Real Photography */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-slate-200">
          {PARTNER_BRANDS.map((brand, index) => {
            const isEven = index % 2 === 0;
            return (
              <article
                key={brand.id}
                id={brand.id}
                className="py-16 first:pt-4 last:pb-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-blue-600">Partenaire officiel</span>
                    <span aria-hidden="true">·</span>
                    <span>{brand.origin}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">
                    {brand.name}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    {brand.specialty}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {brand.summary}
                  </p>
                  {brand.details.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-3 text-sm text-slate-600 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <ul className="mt-6 space-y-2 pt-5 border-t border-slate-100">
                    {brand.applications.map((app) => (
                      <li
                        key={app}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="w-4 h-4 text-blue-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedPartner(brand)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                    >
                      <Info className="w-4 h-4" aria-hidden="true" />
                      <span>Gammes &amp; systèmes clés</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
                    >
                      <span>Demander un accompagnement</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm aspect-[16/10]">
                    <img
                      src={brand.image}
                      alt={brand.imageAlt}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Partner Quick Technical Modal */}
      {selectedPartner && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-blue-600">
                  {selectedPartner.origin}
                </p>
                <h3
                  id="partner-modal-title"
                  className="text-xl font-bold text-slate-900 mt-1"
                >
                  {selectedPartner.name} — Systèmes déployés
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPartner(null)}
                className="text-sm font-medium text-slate-500 hover:text-slate-900 px-2 py-1"
              >
                Fermer
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedPartner.summary}
              </p>
              <div>
                <h4 className="text-xs font-semibold text-slate-500 mb-2">
                  Principales gammes représentées en Tunisie
                </h4>
                <ul className="space-y-2">
                  {selectedPartner.keySystems.map((sys) => (
                    <li
                      key={sys}
                      className="flex items-center gap-2 text-sm font-medium text-slate-800"
                    >
                      <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      <span>{sys}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedPartner(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg"
              >
                Retour
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedPartner(null);
                  onNavigate('/contact');
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
