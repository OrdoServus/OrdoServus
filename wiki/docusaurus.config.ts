import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'OrdoServus Wiki',
  tagline: 'Liturgie und Gemeindeverwaltung leicht gemacht',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://ordoservus.vercel.app',
  // Das Wiki wird als Teil der Webseite unter /wiki ausgeliefert.
  baseUrl: '/wiki/',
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
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/OrdoServus/OrdoServus/edit/dev/wiki/',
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
        {
          href: 'https://ordoservus.vercel.app',
          label: 'OrdoServus',
          position: 'right',
        },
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
            {
              label: 'Einführung',
              to: '/docs/intro',
            },
            {
              label: 'OrdoServus auf Github',
              href: 'https://github.com/ordoservus/',
            },
          ],
        },
        {
          title: 'Funktionen',
          items: [
            {
              label: 'Startleitfaden',
              to: '/docs/Start/startleitfaden',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Mitwirken',
              to: '/docs/Support/mitwirken',
            },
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
