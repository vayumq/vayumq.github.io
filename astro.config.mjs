// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Cubiconix Technologies Private Limited
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://vayumq.github.io',
  integrations: [
    starlight({
      title: 'VayuMQ',
      description: 'Kafka-compatible streaming in one open binary. Simple. Fast. Proven.',
      logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/theme.css',
      ],
      expressiveCode: {
        themes: ['github-dark-default', 'github-light'],
        styleOverrides: {
          borderRadius: '10px',
          borderColor: 'var(--vy-border)',
          codeFontFamily: "'JetBrains Mono Variable', ui-monospace, monospace",
          codeFontSize: '0.85rem',
          uiFontFamily: "'Inter Variable', system-ui, sans-serif",
          frames: { shadowColor: 'transparent', editorTabBarBackground: 'var(--vy-surface-2)', terminalTitlebarBackground: 'var(--vy-surface-2)' },
        },
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        { label: 'Get started', items: ['introduction', 'quickstart', 'concepts'] },
        {
          label: 'Guides',
          items: ['guides/kafka-compatibility', 'guides/cluster', 'guides/security', 'guides/transactions', 'guides/share-groups', 'guides/scheduled-topics', 'guides/cdc', 'guides/schema-registry', 'guides/http-proxy', 'guides/compaction-connect', 'guides/mcp', 'guides/console'],
        },
        { label: 'Reference', items: ['reference/configuration', 'reference/cli'] },
        { label: 'Internals', items: ['internals/architecture', 'internals/testing', 'internals/benchmarks'] },
        { label: 'Project', items: ['project/roadmap', 'project/license'] },
      ],
    }),
  ],
});
