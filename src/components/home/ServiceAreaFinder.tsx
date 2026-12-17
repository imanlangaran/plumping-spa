import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { services } from '../../data/services';
import { areas } from '../../data/areas';

export function ServiceAreaFinder() {
  const [serviceSlug, setServiceSlug] = useState('');
  const [areaSlug, setAreaSlug] = useState('');
  const [validationMessage, setValidationMessage] = useState('');
  const serviceSelectRef = useRef<HTMLSelectElement | null>(null);
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!serviceSlug && !areaSlug) {
      setValidationMessage('لطفاً حداقل یک خدمت یا یک محله را انتخاب کنید.');
      serviceSelectRef.current?.focus();
      return;
    }

    setValidationMessage('');

    if (serviceSlug) {
      const query = areaSlug ? `?area=${encodeURIComponent(areaSlug)}` : '';
      navigate(`/services/${serviceSlug}${query}`);
      return;
    }

    navigate(`/areas/${areaSlug}`);
  };

  return (
    <div className="bg-surface-card text-on-surface rounded-xl p-5 shadow-finder">
      <h2 className="text-base font-bold text-primary mb-3">
        بررسی سریع خدمت و پوشش محله شما
      </h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-3 items-end"
      >
        <div className="flex flex-col gap-1.5 min-w-0">
          <label
            htmlFor="finder-service"
            className="text-xs font-semibold text-on-surface-muted"
          >
            نوع خدمت مورد نیاز
          </label>
          <select
            ref={serviceSelectRef}
            id="finder-service"
            name="service"
            value={serviceSlug}
            onChange={(e) => {
              setServiceSlug(e.target.value);
              if (validationMessage) setValidationMessage('');
            }}
            className="w-full min-h-[44px] px-3 py-2 rounded-md border border-border bg-surface text-on-surface text-sm"
          >
            <option value="">انتخاب خدمت...</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 min-w-0">
          <label
            htmlFor="finder-area"
            className="text-xs font-semibold text-on-surface-muted"
          >
            محله شما
          </label>
          <select
            id="finder-area"
            name="area"
            value={areaSlug}
            onChange={(e) => {
              setAreaSlug(e.target.value);
              if (validationMessage) setValidationMessage('');
            }}
            className="w-full min-h-[44px] px-3 py-2 rounded-md border border-border bg-surface text-on-surface text-sm"
          >
            <option value="">انتخاب محله...</option>
            {areas.map((area) => (
              <option key={area.slug} value={area.slug}>
                {area.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-on-primary text-sm font-bold whitespace-nowrap transition-colors"
        >
          بررسی پوشش و جزئیات
        </button>
      </form>

      <p
        role="status"
        aria-live="polite"
        className={
          validationMessage
            ? 'mt-3 text-xs font-medium text-on-error-surface bg-error-surface px-3 py-2 rounded-sm'
            : 'sr-only'
        }
      >
        {validationMessage}
      </p>
    </div>
  );
}
