export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

export type PageKey = 'home' | 'about' | 'now' | 'cv';

export const defaultLocale: Locale = 'en';

/** Route for each page in each locale. English is the default and has no prefix. */
export const routes: Record<Locale, Record<PageKey, string>> = {
  en: { home: '/', about: '/about', now: '/now', cv: '/cv' },
  es: { home: '/es/', about: '/es/sobre-mi', now: '/es/ahora', cv: '/es/cv' },
};

/** Second key of each `g <key>` navigation shortcut, per locale (mnemonic in each language). */
export const navKeys: Record<Locale, Record<PageKey, string>> = {
  en: { home: 'h', about: 'a', now: 'n', cv: 'c' },
  es: { home: 'h', about: 's', now: 'a', cv: 'c' },
};

/** Branch-style names shown in the navigation. */
export const navLabels: Record<Locale, Record<PageKey, string>> = {
  es: { home: 'main', about: 'sobre-mi', now: 'ahora', cv: 'cv' },
  en: { home: 'main', about: 'about', now: 'now', cv: 'cv' },
};

export const contact = {
  email: 'me@facundocapua.dev',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/facundocapua', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/facundocapua', icon: 'github' },
    { label: 'X', href: 'https://x.com/facundocapua', icon: 'x' },
  ],
} as const;

export const ui = {
  es: {
    role: 'Technology leader · martech, cloud & AI',
    skip: 'Saltar al contenido',
    navLabel: 'Secciones',
    langLabel: 'Idioma',
    langName: 'Español',
    themeLabel: 'Tema',
    theme: { auto: 'auto', light: 'claro', dark: 'oscuro' },
    copyEmail: 'Copiar email',
    copied: 'Email copiado:',
    copyFailed: 'No se pudo copiar; se abre tu cliente de correo',
    footerTitle: '¿Hablamos?',
    cvLink: 'CV completo, con descarga en PDF',
    footerText:
      'Siempre estoy abierto a conversar sobre equipos, proyectos o ideas. La forma más rápida de llegar a mí es por email.',
    shortcutsTitle: 'Atajos de teclado',
    shortcuts: [
      ['g h', 'Inicio'],
      ['g s', 'Sobre mí'],
      ['g a', 'Ahora'],
      ['g c', 'CV'],
      ['e', 'Copiar email'],
      ['t', 'Cambiar tema'],
      ['?', 'Mostrar u ocultar esta ayuda'],
    ],
    shortcutsHint: ['Pulsa', 'para ver los atajos de teclado'],
    close: 'Cerrar',
    sudo: 'facundo no está en el archivo sudoers. Este incidente será reportado.',
    updated: 'Actualizado',
  },
  en: {
    role: 'Technology leader · martech, cloud & AI',
    skip: 'Skip to content',
    navLabel: 'Sections',
    langLabel: 'Language',
    langName: 'English',
    themeLabel: 'Theme',
    theme: { auto: 'auto', light: 'light', dark: 'dark' },
    copyEmail: 'Copy email',
    copied: 'Email copied:',
    copyFailed: 'Could not copy; opening your mail client',
    footerTitle: 'Shall we talk?',
    cvLink: 'Full CV, with PDF download',
    footerText:
      'I am always open to conversations about teams, projects or ideas. Email is the fastest way to reach me.',
    shortcutsTitle: 'Keyboard shortcuts',
    shortcuts: [
      ['g h', 'Home'],
      ['g a', 'About'],
      ['g n', 'Now'],
      ['g c', 'CV'],
      ['e', 'Copy email'],
      ['t', 'Switch theme'],
      ['?', 'Show or hide this help'],
    ],
    shortcutsHint: ['Press', 'to see keyboard shortcuts'],
    close: 'Close',
    sudo: 'facundo is not in the sudoers file. This incident will be reported.',
    updated: 'Updated',
  },
} as const;

export function getLocale(url: URL): Locale {
  return url.pathname === '/es' || url.pathname.startsWith('/es/') ? 'es' : 'en';
}

export function formatMonth(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
