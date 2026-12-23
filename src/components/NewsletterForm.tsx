import { useState, type FormEvent } from 'react';
import { postJson } from '@/lib/postJson';
import { useLanguage } from '@/contexts/LanguageContext';

export const NEWSLETTER_WEBHOOK_URL = 'https://flavorboss.app.n8n.cloud/webhook/Nyhetsbrev';

interface NewsletterFormProps {
  source: string;
  formClassName?: string;
  inputClassName?: string;
  buttonClassName?: string;
  statusClassName?: string;
}

const NewsletterForm = ({
  source,
  formClassName = 'flex gap-2',
  inputClassName = '',
  buttonClassName = '',
  statusClassName = 'mt-2 text-xs md:text-sm opacity-85',
}: NewsletterFormProps) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status === 'sending') return;
    setStatus('sending');
    try {
      await postJson(NEWSLETTER_WEBHOOK_URL, { email: email.trim(), source, timestamp: new Date().toISOString() });
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className={formClassName}>
        <input
          type="email"
          maxLength={254}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('Din e-postadress', 'Your email address')}
          aria-label={t('E-postadress', 'Email address')}
          className={inputClassName}
        />
        <button type="submit" disabled={status === 'sending'} className={buttonClassName}>
          {status === 'sending' ? t('Skickar...', 'Sending...') : t('Prenumerera', 'Subscribe')}
        </button>
      </form>
      <div aria-live="polite" role="status">
        {status === 'success' && (
          <p className={statusClassName}>{t('Tack! Du är nu prenumerant.', 'Thanks! You are now subscribed.')}</p>
        )}
        {status === 'error' && (
          <p className={statusClassName}>{t('Något gick fel. Försök igen.', 'Something went wrong. Please try again.')}</p>
        )}
      </div>
    </>
  );
};

export default NewsletterForm;
