import { NextResponse, type NextRequest } from 'next/server';
import posts from '@/data/blog.json';
import topics from '@/data/blog-topics.json';

const slugs = new Set(posts.map((post) => post.slug));
const topicSlugs = new Set(topics.map(topic => topic.slug));

// Valida antes do streaming para não transformar URLs inválidas em soft 404.
export function middleware(request: NextRequest) {
  const parts = request.nextUrl.pathname.split('/').filter(Boolean);
  if (parts.length === 1) {
    const page=request.nextUrl.searchParams.get('pagina');
    if(page==='1') {const url=request.nextUrl.clone();url.searchParams.delete('pagina');return NextResponse.redirect(url,308);}
    if(!page||(/^[1-9]\d{0,4}$/.test(page)&&Number(page)<=Math.ceil(posts.length/12))) return NextResponse.next();
    const url=request.nextUrl.clone();url.pathname='/404';url.search='';return NextResponse.rewrite(url,{status:404,headers:{'X-Robots-Tag':'noindex, follow'}});
  }
  if (parts.length === 3 && parts[1] === 'temas' && topicSlugs.has(parts[2])) return NextResponse.next();
  const validPath = slugs.has(parts[1]) &&
    (parts.length === 2 || (parts.length === 3 && parts[2] === 'opengraph-image'));
  if (validPath) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = '/404';
  url.search = '';
  return NextResponse.rewrite(url, { status: 404, headers: { 'X-Robots-Tag': 'noindex, follow' } });
}

export const config = { matcher: ['/blog/:path*'] };
