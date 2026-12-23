import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['cs', 'en', 'de', 'pl'],
  defaultLocale: 'cs',
  localePrefix: 'always',
  localeDetection: false,
  localeCookie: false,
  // utils/pageMetadata.js writes the language links instead
  alternateLinks: false,
  pathnames: {
    '/': '/',
    '/rates': {
      cs: '/cenik',
      en: '/rates',
      de: '/preise',
      pl: '/cennik'
    },
    '/accommodation': {
      cs: '/ubytovani',
      en: '/accommodation',
      de: '/unterkunft',
      pl: '/noclegi'
    },
    '/services': {
      cs: '/sluzby',
      en: '/services',
      de: '/leistungen',
      pl: '/uslugi'
    },
    '/surroundings': {
      cs: '/okoli',
      en: '/surroundings',
      de: '/umgebung',
      pl: '/okolica'
    },
    '/contact': {
      cs: '/kontakt',
      en: '/contact',
      de: '/kontakt',
      pl: '/kontakt'
    },
    '/gallery': {
      cs: '/galerie',
      en: '/gallery',
      de: '/galerie',
      pl: '/galeria'
    },
    '/success': {
      cs: '/uspech',
      en: '/success',
      de: '/erfolg',
      pl: '/sukces'
    }
  }
});