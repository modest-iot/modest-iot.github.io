const config = {
  title: 'Modest IoT',
  favicon: 'assets/images/modest-iot-umbrella-brand-mark.png',
  url: 'https://modest-iot.com',
  baseUrl: '/',
  organizationName: 'modest-iot',
  projectName: 'modest-iot.github.io',
  onBrokenLinks: 'throw',
  trailingSlash: false,
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    localeConfigs: {
      en: {label: 'English'},
      es: {label: 'Español'},
    },
  },
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'content',
          routeBasePath: 'docs',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/modest-iot/modest-iot.github.io/edit/main/',
        },
        blog: {
          showReadingTime: true,
          blogSidebarTitle: 'From the journal',
          blogSidebarCount: 5,
        },
        theme: {
          customCss: require.resolve('./src/assets/styles/custom.css'),
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      },
    ],
  ],
  plugins: [
    function localizedMetadataPlugin(context) {
      const descriptions = {
        en: 'Local-first building blocks for devices that stay yours. Explore Modest IoT: local-first tools and documentation for building thoughtful ESP32 devices.',
        es: 'Bloques local-first para dispositivos que siguen siendo tuyos. Explora Modest IoT: herramientas y documentación para crear dispositivos ESP32 bien pensados.',
      };
      const description =
        descriptions[context.i18n.currentLocale] ?? descriptions.en;

      return {
        name: 'localized-site-metadata',
        injectHtmlTags() {
          return {
            headTags: [
              {
                tagName: 'meta',
                attributes: {name: 'description', content: description},
              },
              {
                tagName: 'meta',
                attributes: {property: 'og:description', content: description},
              },
            ],
          };
        },
      };
    },
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'es'],
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/blog',
        indexPages: true,
      },
    ],
  ],
  themeConfig: {
    image: 'assets/images/og-image.svg',
    metadata: [
      { name: 'theme-color', content: '#101a1c' },
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Modest IoT',
      logo: {
        alt: 'Modest IoT umbrella brand mark',
        src: 'assets/images/modest-iot-umbrella-brand-mark.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/blog', label: 'Journal', position: 'left' },
        {
          href: 'https://github.com/modest-iot/modest-iot-nano-framework',
          label: 'GitHub',
          position: 'right',
          className: 'navbar-github-link',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Explore',
          items: [
            { label: 'Documentation', to: '/docs/intro' },
            { label: 'Ecosystem status', to: '/docs/ecosystem/compatibility' },
            { label: 'Journal', to: '/blog' },
          ],
        },
        {
          title: 'Nano Framework',
          items: [
            {
              label: 'GitHub repository',
              href: 'https://github.com/modest-iot/modest-iot-nano-framework',
            },
            {
              label: 'Arduino IDE install instructions',
              href: 'https://github.com/modest-iot/modest-iot-nano-framework',
            },
            {
              label: 'PlatformIO Registry',
              href: 'https://registry.platformio.org/libraries/modest-iot/Modest-IoT-Nano-Framework',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Modest IoT. Open source, built with care.`,
    },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
    },
  },
};

module.exports = config;