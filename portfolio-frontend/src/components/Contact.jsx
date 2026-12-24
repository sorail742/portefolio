import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Mail, Github, Linkedin, Smartphone, MapPin, Send, CheckCircle, XCircle, Copy, Check, MessageCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';
import { profile } from '../data/profile';
import { whatsappUrl } from './WhatsAppButton';

const SUBJECTS = ['job', 'freelance', 'internship', 'other'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Validation champ par champ, messages dans la langue active.
// Retourne un objet { champ: clé d'erreur } vide si tout est valide.
function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'name';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'email';
  if (values.message.trim().length < 10) errors.message = 'message';
  return errors;
}

export default function Contact() {
  const { t, tr, lang } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'freelance', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [copied, setCopied] = useState(false);
  const sendingRef = useRef(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleChange = (e) => {
    const next = { ...formData, [e.target.name]: e.target.value };
    setFormData(next);
    // L'erreur d'un champ disparaît dès qu'il redevient valide
    if (errors[e.target.name] && !validate(next)[e.target.name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[e.target.name];
        return copy;
      });
    }
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const handleBlur = (e) => {
    const fieldErrors = validate(formData);
    if (fieldErrors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: fieldErrors[e.target.name] }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sendingRef.current) return; // anti double envoi
    // Champ piège anti robot : rempli, on fait semblant de réussir sans envoyer
    if (formData.website) {
      setStatus('success');
      return;
    }
    const fieldErrors = validate(formData);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      document.getElementById(`contact-${Object.keys(fieldErrors)[0]}`)?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus('loading');

    // Identifiants EmailJS déjà configurés par Sory (clé publique prévue
    // pour le navigateur). L'envoi réel n'est pas testé ici pour ne pas
    // envoyer de faux message : en cas d'échec, les replis email et
    // WhatsApp restent visibles sous le formulaire.
    const serviceID = 'service_l35wsw7';
    const templateID = 'template_g449lme';
    const publicKey = 'MS5HiWTONgye26QV3';

    const templateParams = {
      from_name: formData.name.trim(),
      name: formData.name.trim(),
      from_email: formData.email.trim(),
      email: formData.email.trim(),
      temps: new Date().toLocaleString('fr-FR'),
      reply_to: formData.email.trim(),
      subject: translations.fr.contact.subjects[formData.subject],
      message: `Objet : ${translations.fr.contact.subjects[formData.subject]}\n\n${formData.message.trim()}`,
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setStatus('success');
        setFormData({ name: '', email: '', subject: 'freelance', message: '', website: '' });
        setErrors({});
      })
      .catch((err) => {
        console.error("Échec de l'envoi du message", err);
        setStatus('error');
      })
      .finally(() => {
        sendingRef.current = false;
      });
  };

  const fieldClass = (field) =>
    `w-full bg-slate-900/50 border rounded-lg px-4 py-3.5 text-base text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
      errors[field]
        ? 'border-red-400 focus:border-red-400 focus:ring-red-400/40'
        : 'border-slate-600 focus:border-cyanAccent focus:ring-cyanAccent/40'
    }`;

  const fieldError = (field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-300">
        {t(`contact.errors.${errors[field]}`)}
      </p>
    ) : null;

  return (
    <section id="contact" className="py-16 md:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <SectionTitle number="07" center className="mb-4">{t('contact.title')}</SectionTitle>
          <p className="text-slate-300 text-lg max-w-xl mx-auto mb-12">
            {t('contact.intro')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 text-left">
            <div>
              <h3 className="text-xl font-display font-semibold text-slate-100 mb-6">{t('contact.info')}</h3>
              <div className="space-y-4 text-base">
                <div className="flex items-center gap-3">
                  <a href={`mailto:${profile.email}`} className="flex items-center text-slate-200 hover:text-cyanAccent transition-colors group break-all">
                    <Mail className="mr-4 shrink-0 group-hover:scale-110 transition-transform" /> {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={t('contact.copyEmail')}
                    title={t('contact.copy')}
                    className={`p-1.5 rounded border transition-colors ${copied ? 'border-greenAccent text-greenAccent' : 'border-slate-600 text-slate-300 hover:text-cyanAccent hover:border-cyanAccent/50'}`}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
                <a href="tel:+224624284874" className="flex items-center text-slate-200 hover:text-cyanAccent transition-colors group">
                  <Smartphone className="mr-4 shrink-0 group-hover:scale-110 transition-transform" /> {profile.phone}
                </a>
                <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" aria-label={t('whatsapp.label')} className="flex items-center font-semibold text-greenAccent hover:text-[#25c05f] transition-colors group">
                  <MessageCircle className="mr-4 shrink-0 group-hover:scale-110 transition-transform" /> WhatsApp · {profile.phone}
                </a>
                <a href={profile.socials.github} target="_blank" rel="noreferrer" className="flex items-center text-slate-200 hover:text-cyanAccent transition-colors group">
                  <Github className="mr-4 shrink-0 group-hover:scale-110 transition-transform" /> github.com/sorail742
                </a>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center text-slate-200 hover:text-cyanAccent transition-colors group">
                  <Linkedin className="mr-4 shrink-0 group-hover:scale-110 transition-transform" /> LinkedIn
                </a>
                <div className="flex items-center text-slate-200">
                  <MapPin className="mr-4 shrink-0" /> {tr(profile.location)}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="card-elevated bg-cardBg/60 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-slate-600/60 relative overflow-hidden">
              <div aria-hidden="true" className="absolute top-0 right-0 w-32 h-32 bg-cyanAccent/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <div className="relative z-10 space-y-5">
                {Object.keys(errors).length > 0 && (
                  <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/10 px-4 py-3 font-medium text-red-200">
                    {t('contact.errors.summary')}
                  </p>
                )}
                {status === 'success' && (
                  <p role="status" className="flex items-start gap-2.5 rounded-lg border border-greenAccent/50 bg-greenAccent/10 px-4 py-3 font-medium text-green-200">
                    <CheckCircle className="mt-0.5 shrink-0" size={20} /> {t('contact.successText')}
                  </p>
                )}
                {status === 'error' && (
                  <p role="alert" className="flex items-start gap-2.5 rounded-lg border border-red-400/50 bg-red-500/10 px-4 py-3 font-medium text-red-200">
                    <XCircle className="mt-0.5 shrink-0" size={20} /> {t('contact.errorText')}
                  </p>
                )}

                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block font-semibold text-slate-200">{t('contact.nameLabel')}</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('contact.name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={fieldClass('name')}
                  />
                  {fieldError('name')}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block font-semibold text-slate-200">{t('contact.emailLabel')}</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('contact.email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={fieldClass('email')}
                  />
                  {fieldError('email')}
                </div>

                <div>
                  <span id="contact-subject-label" className="mb-2 block font-semibold text-slate-200">{t('contact.subjectLabel')}</span>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="contact-subject-label">
                    {SUBJECTS.map((subject) => (
                      <button
                        key={subject}
                        type="button"
                        role="radio"
                        aria-checked={formData.subject === subject}
                        onClick={() => setFormData({ ...formData, subject })}
                        className={`px-4 py-2 rounded-full text-sm border transition-colors ${formData.subject === subject
                          ? 'bg-cyanAccent text-darkBg border-cyanAccent font-bold'
                          : 'border-slate-500 text-slate-200 hover:border-cyanAccent/60 hover:text-cyanAccent'}`}
                      >
                        {t(`contact.subjects.${subject}`)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block font-semibold text-slate-200">{t('contact.messageLabel')}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('contact.message')}
                    rows="4"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${fieldClass('message')} resize-none`}
                  ></textarea>
                  {fieldError('message')}
                </div>

                {/* Champ piège anti robot, invisible pour les humains */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <motion.button
                  whileHover={status !== 'loading' ? { scale: 1.02 } : {}}
                  whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                  type="submit"
                  disabled={status === 'loading'}
                  aria-busy={status === 'loading'}
                  className={`w-full px-8 py-4 text-lg font-bold rounded-lg transition-colors shadow-lg flex items-center justify-center ${
                    status === 'loading'
                      ? 'bg-slate-700 text-slate-300 cursor-not-allowed'
                      : 'bg-cyanAccent text-darkBg hover:bg-[#33ddff] shadow-[0_0_24px_rgba(0,212,255,0.35)] hover:shadow-[0_0_36px_rgba(0,212,255,0.55)]'
                  }`}
                >
                  {status === 'loading' ? (
                    <span className="flex items-center"><Loader2 className="mr-2.5 h-5 w-5 animate-spin" /> {t('contact.sending')}</span>
                  ) : (
                    <span className="flex items-center">{t('contact.send')} <Send className="ml-2.5 h-5 w-5" /></span>
                  )}
                </motion.button>

                {/* Replis toujours visibles : aucun message ne se perd */}
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-slate-300">
                  <span>{t('contact.fallback')}</span>
                  <a href={`mailto:${profile.email}`} className="font-semibold text-cyanAccent hover:underline">{profile.email}</a>
                  <span aria-hidden="true">·</span>
                  <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" className="font-semibold text-greenAccent hover:underline">WhatsApp</a>
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
