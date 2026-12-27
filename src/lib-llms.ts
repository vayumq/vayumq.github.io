// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Cubiconix Technologies Private Limited
// llms.txt (https://llmstxt.org): the docs as plain text for AI tools, built from the same pages.
import { getCollection } from 'astro:content';

const SITE = 'https://vayumq.github.io';
const order = ['introduction', 'quickstart', 'concepts', 'guides/', 'reference/', 'internals/', 'project/'];
const rank = (id: string) => { const i = order.findIndex((p) => id === p || id.startsWith(p)); return i < 0 ? 99 : i; };

export async function pages() {
  const all = await getCollection('docs', (e) => !e.data.draft && e.id !== 'index' && e.id !== '404');
  return all.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
}
export const url = (id: string) => `${SITE}/${id}/`;

// MDX to readable text: drop imports and component tags, keep prose, tables and code.
export function plain(body: string) {
  return body
    .replace(/^import .*$/gm, '')
    .replace(/<Figure[^>]*alt="([^"]*)"[^>]*\/>/g, '[Diagram: $1]')
    .replace(/<\/?[A-Z][A-Za-z]*[^>]*>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
