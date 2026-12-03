export const config = {
  matcher: ['/blog-post', '/blog-post.html']
};

/**
 * Redirect legacy /blog-post?id=blog-:slug URLs with a clean HTTP 308 and no ?id= query string.
 */
export default function middleware(request) {
  const url = new URL(request.url);
  const rawId = (url.searchParams.get('id') || '').trim();
  let targetPath = '/blog';

  if (rawId) {
    const slug = rawId.replace(/^blog-/, '').replace(/[^a-zA-Z0-9_-]/g, '');
    if (slug) {
      targetPath = `/blog/${slug}`;
    }
  }

  return new Response(null, {
    status: 308,
    headers: {
      Location: targetPath,
      'Cache-Control': 'public, max-age=86400'
    }
  });
}
