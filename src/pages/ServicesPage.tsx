import {ArrowRight, Check} from 'lucide-react';
import {
  CORPORATE_PRINCIPLES,
  LEGACY_IMAGES,
  SERVICE_OFFERINGS,
} from '../data/siteData';

interface ServicesPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function ServicesPage({onNavigate}: ServicesPageProps) {
  return (
    <div>
      {/* Luminous Split Hero */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-blue-600 mb-3">
              Services &amp; Accompagnement humain
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Plus de 25 ans aux côtés des laboratoires tunisiens.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              De l’étude initiale d’aménagement à la maintenance certifiée sur site, nos ingénieurs et formateurs assurent la sérénité quotidienne de vos équipes.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <span>Planifier un échange technique</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[16/10]">
              <img
                src={LEGACY_IMAGES.turnkeyLab}
                alt="Laboratoire moderne conçu clé en main par TechnoLab"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ce que nous savons faire (Alternating with Real Photos) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-blue-600 mb-2">
              Ce que nous savons faire
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Une palette complète de services pour sécuriser vos résultats.
            </h2>
          </div>

          <div className="space-y-16">
            {SERVICE_OFFERINGS.map((service, index) => {
              const imageRight = index % 2 === 1;
              return (
                <article
                  key={service.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <div
                    className={`lg:col-span-6 ${
                      imageRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-xs font-semibold text-blue-600 mb-2">
                      {service.subtitle}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-3 pt-5 border-t border-slate-100">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-blue-600 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      imageRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notre mission et principes de conduite */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold text-blue-600 mb-2">
              Nos valeurs humaines &amp; éthiques
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Notre mission est une ode pour le progrès.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Chaque partenariat engagé par TechnoLab repose sur six principes fondamentaux d’intégrité, de respect et de responsabilité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORPORATE_PRINCIPLES.map((principle) => (
              <div
                key={principle.id}
                className="bg-white border border-slate-200 rounded-xl p-7 hover:border-blue-300 transition-colors"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
