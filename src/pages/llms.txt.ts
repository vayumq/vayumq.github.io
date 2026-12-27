// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Cubiconix Technologies Private Limited
import { pages, url } from '../lib-llms';

export async function GET() {
  const list = (await pages()).map((p) => `- [${p.data.title}](${url(p.id)}): ${p.data.description ?? ''}`).join('\n');
  const text = `# VayuMQ documentation

> VayuMQ is an open-source (AGPL-3.0) Apache Kafka®-compatible data streaming platform in one Rust binary. Kafka clients, Kafka Streams and Kafka Connect work unchanged. Every acknowledged write is fsynced before the ack.

Every page as plain text in one file: ${'https://vayumq.github.io'}/llms-full.txt. Product site: https://vayumq.com (also has https://vayumq.com/llms.txt). Source: https://github.com/vayumq/vayumq

## Pages

${list}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
