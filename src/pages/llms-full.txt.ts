// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Cubiconix Technologies Private Limited
import { pages, plain, url } from '../lib-llms';

export async function GET() {
  const body = (await pages())
    .map((p) => `# ${p.data.title}\n\nSource: ${url(p.id)}\n\n${p.data.description ?? ''}\n\n${plain(p.body ?? '')}`)
    .join('\n\n---\n\n');
  return new Response(`# VayuMQ documentation (all pages)\n\n${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
