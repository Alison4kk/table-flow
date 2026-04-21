export default {
  title: 'TableFlow',
  description: 'A lightweight JavaScript library for dynamic HTML tables',
  base: '/table-flow/',
  themeConfig: {
    logo: '/logo-placeholder.svg',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/guide/getting-started' },
      { text: 'API', link: '/guide/api' },
      { text: 'Examples', link: '/examples/simple-basics' }
    ],
    sidebar: [
      {
        text: 'Start Here',
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Getting Started', link: '/guide/getting-started' }
        ]
      },
      {
        text: 'API Reference',
        items: [
          { text: 'API', link: '/guide/api' }
        ]
      },
      {
        text: 'Examples',
        items: [
          { text: 'Simple Basics', link: '/examples/simple-basics' },
          { text: 'Complex: Directory', link: '/examples/complex-directory' },
          { text: 'Complex: Analytics', link: '/examples/complex-analytics' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/alison4kk/table-flow' }
    ]
  }
};
