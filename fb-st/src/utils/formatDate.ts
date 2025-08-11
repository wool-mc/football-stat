export function formatDate(dateString: string, locale = 'ru-RU', options?: Intl.DateTimeFormatOptions): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString(locale, options);
}
