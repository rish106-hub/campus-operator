const port = Number(process.env.PORT || 4177);
const root = new URL('.', import.meta.url);

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function contentType(pathname: string) {
  const ext = pathname.slice(pathname.lastIndexOf('.'));
  return types[ext] || 'application/octet-stream';
}

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = url.pathname === '/' ? '/index.html' : url.pathname;
    const file = Bun.file(new URL(`.${pathname}`, root));

    if (!(await file.exists())) {
      return new Response('Not found', { status: 404 });
    }

    return new Response(file, {
      headers: { 'content-type': contentType(pathname) },
    });
  },
});

console.log(`Campus Operator running at http://127.0.0.1:${port}`);

