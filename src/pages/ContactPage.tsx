import {Clock, Mail, MapPin, Phone} from 'lucide-react';
import {ContactFormCard} from '../components/ContactFormCard';
import {COMPANY_INFO} from '../data/siteData';

export function ContactPage() {
  return (
    <div className="bg-slate-50">
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Form */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-blue-600 mb-2">
                Contactez-nous
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
                Parlons de votre projet de laboratoire.
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Siège social
                    </div>
                    <div className="text-sm text-slate-900 mt-0.5 leading-snug">
                      {COMPANY_INFO.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Email commercial &amp; technique
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm text-slate-900 hover:text-blue-600 transition-colors mt-0.5 block font-medium"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Ligne directe
                    </div>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-mono tabular-nums font-semibold text-slate-900 hover:text-blue-600 transition-colors mt-0.5 block"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Horaires d’accueil
                    </div>
                    <div className="text-sm text-slate-900 mt-0.5">
                      Lundi – Vendredi · 08:30 – 17:30
                    </div>
                  </div>
                </div>
              </div>

              <ContactFormCard />
            </div>

            {/* Right Warm Cobalt Brand Panel featuring attached stippled TL mark */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white rounded-xl p-8 lg:mt-16 shadow-sm">
              <div>
                <p className="text-xs font-semibold text-amber-300">
                  TECHNOLAB TUNISIE · DEPUIS +25 ANS
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  Un interlocuteur humain et technique dédié à votre secteur.
                </h2>
                <p className="mt-3 text-sm text-blue-100 leading-relaxed">
                  Biologie clinique, contrôle qualité pharmaceutique et agroalimentaire, métrologie OIML, spectrométrie de masse ou aménagement clé en main : votre message est traité directement par l’ingénieur de votre spécialité.
                </p>
              </div>

              <div className="my-10 flex items-center justify-center bg-white rounded-xl p-8">
                <img
                  src="/assets/aistudio/image_75ef50de.png"
                  alt="Emblème TL TechnoLab Tunisie"
                  className="max-h-56 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="pt-5 border-t border-white/20 text-xs text-blue-100 flex items-center justify-between">
                <span>El Menzah 5 · Tunis</span>
                <span>Intervention sur toute la Tunisie</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
