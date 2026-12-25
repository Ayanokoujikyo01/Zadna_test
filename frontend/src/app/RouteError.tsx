import { useTranslation } from 'react-i18next';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

export function RouteError({ notFound = false }: { notFound?: boolean }) {
  const { t } = useTranslation();
  const error = useRouteError();
  const missing = notFound || (isRouteErrorResponse(error) && error.status === 404);

  return (
    <main id="main-content" className="min-h-screen bg-cream p-8 text-center">
      <h1 className="text-2xl font-bold">
        {t(missing ? 'routeError.notFoundTitle' : 'routeError.errorTitle')}
      </h1>
      <p className="mt-3">{t(missing ? 'routeError.notFoundBody' : 'routeError.errorBody')}</p>
      <div className="mt-6 flex justify-center gap-6">
        <a className="underline" href="/">
          {t('routeError.home')}
        </a>
        {!missing && (
          <button type="button" className="underline" onClick={() => window.location.reload()}>
            {t('routeError.reload')}
          </button>
        )}
      </div>
    </main>
  );
}
