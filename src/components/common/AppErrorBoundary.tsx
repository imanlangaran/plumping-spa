import { Component, type ReactNode } from 'react';
import { PhoneCall, RotateCw } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { emitTelemetry } from '../../utils/telemetry';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    emitTelemetry({
      event: 'render_error_caught',
      component: 'AppErrorBoundary',
    });
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          lang="fa"
          className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-4"
        >
          <section
            role="alert"
            className="w-full max-w-lg rounded-xl border border-border bg-surface-card p-6 md:p-8 text-center shadow-menu"
          >
            <span className="inline-block rounded-full bg-error-surface text-on-error-surface px-4 py-1.5 text-xs font-bold mb-4">
              خطای غیرمنتظره در نمایش صفحه
            </span>
            <h1 className="text-xl md:text-2xl font-extrabold text-primary mb-3">
              متأسفانه مشکلی در بارگذاری این بخش پیش آمد
            </h1>
            <p className="text-sm text-on-surface-muted mb-6">
              می‌توانید صفحه را دوباره بارگذاری کنید یا برای راهنمایی فوری مستقیماً با ما تماس بگیرید.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-primary hover:bg-primary-hover text-on-primary px-5 py-2.5 text-sm font-bold transition-colors"
              >
                <RotateCw className="w-4 h-4" aria-hidden="true" />
                <span>بارگذاری مجدد صفحه</span>
              </button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-accent hover:bg-accent-hover text-on-accent px-5 py-2.5 text-sm font-bold transition-colors"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>تماس فوری</span>
                <span className="bidi-ltr" dir="ltr">
                  {siteConfig.phoneDisplay}
                </span>
              </a>
            </div>
          </section>
        </div>
      );
    }

    return this.props.children;
  }
}
