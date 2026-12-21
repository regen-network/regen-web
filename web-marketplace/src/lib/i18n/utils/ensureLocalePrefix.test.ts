import { DEFAULT_LOCALE } from '../locales';
import { ensureLocalePrefix } from './ensureLocalePrefix';

describe('ensureLocalePrefix', () => {
  it.each([
    ['/project/C02-003', '/project/C02-003'],
    [`/${DEFAULT_LOCALE}/project/C02-003`, '/project/C02-003'],
    [`/${DEFAULT_LOCALE}`, '/'],
    ['https://example.org', 'https://example.org'],
  ])('returns %j as %j for the default locale', (href, expected) => {
    expect(ensureLocalePrefix(href, DEFAULT_LOCALE)).toBe(expected);
  });

  it.each([
    `/${DEFAULT_LOCALE}//evil.example`,
    `/${DEFAULT_LOCALE}/\\evil.example`,
    `/${DEFAULT_LOCALE}/\\/evil.example`,
    `/${DEFAULT_LOCALE}///evil.example`,
  ])('keeps %j on this site', href => {
    expect(ensureLocalePrefix(href, DEFAULT_LOCALE)).toBe('/evil.example');
  });
});
