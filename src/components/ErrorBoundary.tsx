import { Component, type ErrorInfo, type ReactNode } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const Fallback = () => {
  const { t } = useLanguage();
  return (
    <div role="alert" className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="font-display font-extrabold uppercase text-2xl">{t('Något gick fel', 'Something went wrong')}</p>
      <button type="button" onClick={() => window.location.reload()} className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold">
        {t('Ladda om', 'Reload')}
      </button>
    </div>
  );
};

/** Catches render errors in the routed content so one broken page can't blank the whole site.
 *  Pass `resetKey` (e.g. the pathname) to recover automatically when it changes. */
class ErrorBoundary extends Component<{ children: ReactNode; resetKey?: string }, { failed: boolean }> {
  state = { failed: false };
  componentDidUpdate(prev: { resetKey?: string }) {
    // Navigating to another route clears a previous crash.
    if (this.state.failed && prev.resetKey !== this.props.resetKey) this.setState({ failed: false });
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled render error', error, info.componentStack);
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

export default ErrorBoundary;
