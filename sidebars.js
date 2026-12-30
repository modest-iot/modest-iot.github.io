const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Nano Framework',
      key: 'nanoFramework',
      items: [
        'nano/overview',
        'nano/quick-start',
        'nano/components',
        'nano/benchmarks',
      ],
    },
    {
      type: 'category',
      label: 'Ecosystem',
      key: 'ecosystem',
      items: ['ecosystem/compatibility', 'ecosystem/roadmap'],
    },
  ],
};

module.exports = sidebars;