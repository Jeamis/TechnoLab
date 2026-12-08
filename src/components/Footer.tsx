import {Mail, MapPin, Phone} from 'lucide-react';
import {COMPANY_INFO, SOLUTION_DOMAINS} from '../data/siteData';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="bg-white rounded-md px-3 py-2 inline-block"
              aria-label="TechnoLab Tunisie — Accueil"
            >
              <img
                src="/assets/aistudio/image_db69c6e8.png"
                alt="TechnoLab Technologie et Laboratoire"
                className="h-8 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </button>
            <p className="text-sm text-slate-400 leading-relaxed">
              {COMPANY_INFO.foundedNote}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/partenaires')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Marques partenaires
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Services &amp; Training Center
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/blog')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Blog &amp; Guides SEO
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact &amp; Devis
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Pôles technologiques */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Pôles Technologiques
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SOLUTION_DOMAINS.map((domain) => (
                <li key={domain.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/', `#${domain.id}`)}
                    className="text-left text-slate-400 hover:text-white transition-colors"
                  >
                    {domain.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Coordonnées Tunisie
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TechnoLab Tunisie. Tous droits réservés.</p>
          <p>
            Distributeur officiel : Beckman Coulter · METTLER TOLEDO · SCIEX · IMMUNOTECH CZ
          </p>
        </div>
      </div>
    </footer>
  );
}
