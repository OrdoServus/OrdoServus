import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'OrdoServus',
  tagline: 'Der digitale Begleiter für Liturgie und Pastoral',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
    faster: false,
  },

  url: 'https://ordo-servus.vercel.app',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'ordoservus',
  projectName: 'OrdoServus',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'de',
    locales: ['de'],
  },

  presets: [
    [
      'classic',
      {
        blog: false,
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/OrdoServus/OrdoServus/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/logo.svg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'OrdoServus',
      logo: {
        alt: 'OrdoServus Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '📖 Dokumentation',
        },
        {to: '/downloads', label: 'Downloads', position: 'left'},
        {to: '/kontakt', label: 'Kontakt', position: 'left'},
        {
          href: 'https://github.com/OrdoServus/OrdoServus',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Dokumentation',
          items: [
            {label: 'Einführung', to: '/docs/intro'},
            {label: 'Startleitfaden', to: '/docs/Start/startleitfaden'},
            {label: 'Mitwirken', to: '/docs/Support/mitwirken'},
          ],
        },
        {
          title: 'Projekt',
          items: [
            {label: 'Was ist neu?', href: 'https://github.com/OrdoServus/OrdoServus/releases'},
            {label: 'GitHub', href: 'https://github.com/OrdoServus/OrdoServus'},
          ],
        },
        {
          title: 'Rechtliches',
          items: [
            {label: 'Impressum', to: '/impressum'},
            {label: 'Datenschutz', to: '/datenschutz'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} OrdoServus. Erstellt mit Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
