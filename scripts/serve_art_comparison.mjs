import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { ComparisonUnavailable, createComparisonGenerator, createOpenAIComparison } from './comparison-generation.mjs';
import { previewComparison } from './comparison-preview-sample.mjs';

const { values } = parseArgs({ options: {
  port: { type: 'string', default: '8199' },
  directory: { type: 'string', default: resolve(dirname(fileURLToPath(import.meta.url)), '../_site') },
  preview: { type: 'boolean' }
} });
const port = Number(values.port);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid preview port');

const root = resolve(values.directory);
const page = await readFile(resolve(root, 'art-history-map.html'), 'utf8');
const works = JSON.parse(page.match(/<script id="artwork-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
const source = values.preview ? 'preview' : 'ai';
const compare = createComparisonGenerator(works, values.preview ? previewComparison : createOpenAIComparison({
  apiKey: process.env.OPENAI_API_KEY,
  model: process.env.OPENAI_MODEL || undefined
}));
const mimeTypes = {
  '.html': 'text/html; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png'
};
function reply(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(value));
}

const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
    if (pathname === '/api/art-comparison') {
      if (request.method !== 'POST') return reply(response, 405, { error: 'Method not allowed' });
      const origin = request.headers.origin;
      if (origin && ![`http://127.0.0.1:${port}`, `http://localhost:${port}`].includes(origin)) {
        return reply(response, 403, { error: 'Origin not allowed' });
      }
      const length = Number(request.headers['content-length']);
      if (request.headers['content-type'] !== 'application/json' || !(length > 0 && length <= 1024)) {
        return reply(response, 400, { error: 'Expected a comparison pair' });
      }
      let body = '';
      for await (const chunk of request) body += chunk;
      let input;
      try { input = JSON.parse(body); }
      catch { return reply(response, 400, { error: 'Invalid JSON' }); }
      const { sourceId, targetId } = input || {};
      const lesson = await compare(sourceId, targetId);
      return lesson ? reply(response, 200, { source, lesson }) : reply(response, 400, { error: 'Invalid comparison pair' });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return reply(response, 405, { error: 'Method not allowed' });
    }
    const name = pathname === '/' ? 'art-history-map.html' : decodeURIComponent(pathname.slice(1));
    const file = resolve(root, name);
    const type = mimeTypes[extname(file)];
    if (!file.startsWith(root + sep) || name.split('/').some(part => part.startsWith('.')) || !type) {
      return reply(response, 404, { error: 'File not found' });
    }
    const bytes = await readFile(file);
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : bytes);
  } catch (error) {
    if (error instanceof ComparisonUnavailable) return reply(response, 503, { error: 'Comparison generator unavailable' });
    if (error.code === 'ENOENT' || error.code === 'EISDIR') return reply(response, 404, { error: 'File not found' });
    return reply(response, 502, { error: 'The comparison request could not be completed' });
  }
});
server.listen(port, '127.0.0.1', () => {
  process.stdout.write(`Art comparison preview: http://127.0.0.1:${port}/art-history-map.html\n`);
});
