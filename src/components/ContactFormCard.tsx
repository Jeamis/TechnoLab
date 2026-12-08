import {CheckCircle2, Send} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {CLIENT_SECTORS} from '../data/siteData';

interface ContactFormCardProps {
  compact?: boolean;
  defaultSector?: string;
}

export function ContactFormCard({compact = false, defaultSector = ''}: ContactFormCardProps) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState(defaultSector);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedMessage) {
      setError('Veuillez renseigner tous les champs obligatoires.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Veuillez saisir une adresse email valide.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setError('Veuillez saisir un numéro de téléphone valide (8 chiffres minimum).');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setSector(defaultSector);
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-8 text-slate-900">
        <div className="w-11 h-11 rounded-md bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-5">
          <CheckCircle2 className="w-6 h-6 text-emerald-600" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          Demande enregistrée avec succès
        </h3>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          Merci {fullName}. Votre demande concernant{' '}
          <span className="font-medium text-slate-900">
            {organization || 'votre laboratoire'}
          </span>{' '}
          a bien été préparée pour notre équipe technique à Tunis (contact@technolab.com.tn).
          Un ingénieur spécialisé vous répondra dans les plus brefs délais.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
          >
            Envoyer une autre demande
          </button>
          <a
            href={`mailto:contact@technolab.com.tn?subject=${encodeURIComponent(
              `Demande TechnoLab - ${organization || fullName}`,
            )}&body=${encodeURIComponent(
              `Nom: ${fullName}\nOrganisation: ${organization}\nTéléphone: ${phone}\nSecteur: ${sector}\n\n${message}`,
            )}`}
            className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-md transition-colors"
          >
            Ouvrir dans votre messagerie
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 text-slate-900"
    >
      <div className={compact ? 'space-y-4' : 'space-y-5'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={compact ? 'home-fullname' : 'contact-fullname'}
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Nom &amp; Prénom <span className="text-rose-600">*</span>
            </label>
            <input
              id={compact ? 'home-fullname' : 'contact-fullname'}
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Dr. Ahmed Ben Ali"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor={compact ? 'home-org' : 'contact-org'}
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Organisation / Laboratoire
            </label>
            <input
              id={compact ? 'home-org' : 'contact-org'}
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Laboratoire / Hôpital / Industrie"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={compact ? 'home-email' : 'contact-email'}
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Adresse Email <span className="text-rose-600">*</span>
            </label>
            <input
              id={compact ? 'home-email' : 'contact-email'}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom@laboratoire.tn"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor={compact ? 'home-phone' : 'contact-phone'}
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Téléphone <span className="text-rose-600">*</span>
            </label>
            <input
              id={compact ? 'home-phone' : 'contact-phone'}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+216 XX XXX XXX"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={compact ? 'home-sector' : 'contact-sector'}
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Secteur d’activité
          </label>
          <select
            id={compact ? 'home-sector' : 'contact-sector'}
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
          >
            <option value="">Sélectionner votre secteur</option>
            {CLIENT_SECTORS.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={compact ? 'home-message' : 'contact-message'}
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Votre message ou besoin technique <span className="text-rose-600">*</span>
          </label>
          <textarea
            id={compact ? 'home-message' : 'contact-message'}
            required
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Précisez les équipements, marques (Beckman Coulter, METTLER TOLEDO, SCIEX) ou services souhaités..."
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors resize-y"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="px-3.5 py-2.5 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-md"
          >
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <p className="text-xs text-slate-500">
            Ou appelez directement au{' '}
            <a
              href="tel:+21671766745"
              className="font-mono font-semibold text-blue-600 hover:underline tabular-nums"
            >
              +216 71 766 745
            </a>
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Envoyer la demande</span>
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
