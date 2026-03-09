export const locales = ['es'];

export function getStaticPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}
