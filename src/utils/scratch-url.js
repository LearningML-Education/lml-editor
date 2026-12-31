/**
 * Dirección con la que se abre Scratch desde el editor.
 *
 * @param {string} baseUrl dirección de Scratch, absoluta o relativa a la página
 * @param {string|null} locale idioma del editor; sin él, Scratch elige el suyo
 * @param {string} pageUrl dirección de la página actual
 * @returns {string}
 */
export const buildScratchUrl = (baseUrl, locale, pageUrl) => {
  const url = new URL(baseUrl, pageUrl);
  if (locale) {
    url.searchParams.set('locale', locale);
  }
  return url.toString();
};
