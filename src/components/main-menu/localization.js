import {configureLocalization} from '@lit/localize';
import {sourceLocale, targetLocales} from './locale-codes.js';

export const {getLocale, setLocale} = configureLocalization({
  sourceLocale,
  targetLocales,
  loadLocale: (locale) => import(`../../i18n/${locale}.js`),
});

/** Dirección para empezar de nuevo sin perder el idioma. Es relativa al `<base>` de la página. */
export const newProjectUrl = () => `?locale=${getLocale()}`;

export const setLocaleFromUrl = async () => {
  const url = new URL(window.location.href);
  const locale = url.searchParams.get('locale') || sourceLocale;
  await setLocale(locale);
};