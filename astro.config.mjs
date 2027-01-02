// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 The VayuMQ Authors
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.vayumq.com',
  integrations: [
    starlight({
      title: 'VayuMQ',
      description: 'VayuMQ is an Apache Kafka®-compatible data streaming platform in one open-source binary: real-time data pipelines, event-driven services and change data capture, with your Kafka clients unchanged.',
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
          items: [
            'guides/kafka-compatibility',
            'guides/cluster',
            'guides/operations',
            'guides/tiered-storage',
            'guides/s3-topics',
            'guides/security',
            'guides/terraform',
            'guides/transactions',
            'guides/kafka-streams',
            'guides/share-groups',
            'guides/scheduled-topics',
            'guides/schema-registry',
            'guides/http-proxy',
            'guides/compaction-connect',
            'guides/connect',
            'guides/mcp',
            'guides/console',
          ],
        },
        {
          label: 'Enterprise',
          items: ['enterprise/overview', 'enterprise/install', 'enterprise/broker', 'enterprise/console'],
        },
        { label: 'Reference', items: ['reference/configuration', 'reference/cli'] },
        { label: 'Internals', items: ['internals/architecture', 'internals/testing', 'internals/benchmarks'] },
        { label: 'Project', items: ['project/roadmap', 'project/license'] },
      ],
    }),
  ],
});
