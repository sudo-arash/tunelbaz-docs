import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'تونل‌باز',
  tagline: 'سرور ماینکرافتت رو بدون دردسر آنلاین کن',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://tunelbaz.ir',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'fa',
    locales: ['fa'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/sudo-arash/tunelbaz-docs/tree/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'تونل‌باز',
      logo: {
        alt: 'لوگوی تونل‌باز',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'مستندات',
        },
        {
          href: 'https://tunelbaz.ir',
          label: 'سایت اصلی',
          position: 'right',
        },
        {
          href: 'https://t.me/arash_amini1',
          label: 'تلگرام',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'مستندات',
          items: [
            { label: 'آموزش', to: '/docs/intro' },
          ],
        },
        {
          title: 'انجمن',
          items: [
            { label: 'Stack Overflow', href: 'https://stackoverflow.com/questions/tagged/docusaurus' },
            { label: 'Discord', href: 'https://discordapp.com/invite/docusaurus' },
            { label: 'X', href: 'https://x.com/docusaurus' },
          ],
        },
        {
          title: 'بیشتر',
          items: [
            { label: 'بلاگ', to: '/blog' },
            { label: 'GitHub', href: 'https://github.com/sudo-arash/tunelbaz-docs' },
          ],
        },
      ],
      copyright: `کپی رایت © ${new Date().getFullYear()} تونل‌باز. پروژه‌ای دیگر از <a href="https://tunelbaz.ir/">آرش امینی</a>`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
