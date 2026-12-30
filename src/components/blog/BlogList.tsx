import Link from 'next/link';
import type { BlogPreview } from '@/lib/blog-preview';
import {blogCategories as categories,blogListUrl} from '@/lib/blog-pagination';

export function BlogList({posts, page, totalPages, total, query, category, toolsOnly}: {posts:BlogPreview[];page:number;totalPages:number;total:number;query:string;category:string;toolsOnly:boolean}) {
  const visible=posts;
  return (
    <section className="tone-light bg-surface pb-section text-content" aria-labelledby="artigos-titulo">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 border-b border-line/15 pb-6 md:flex-row md:items-end">
          <h2 id="artigos-titulo" className="text-display-md">Análises para a sua operação</h2>
          <form action="/blog#artigos-titulo" method="get" className="md:w-80">
            <label htmlFor="busca-blog" className="mb-2 block text-sm font-semibold">Buscar no blog</label>
            <input id="busca-blog" name="q" type="search" defaultValue={query} placeholder="Caixa, margem, indicadores..." className="min-h-12 w-full border border-line/30 bg-surface px-4 text-content" />
            {category !== 'Todos' ? <input type="hidden" name="categoria" value={category}/> : null}
            {toolsOnly ? <input type="hidden" name="calculadoras" value="1"/> : null}
            <button type="submit" className="mt-3 min-h-11 border border-line/30 px-5 font-semibold">Buscar</button>
          </form>
        </div>
        <div className="my-7 flex flex-wrap gap-2" role="group" aria-label="Filtrar artigos por assunto">
          {categories.map((item) => (
            <Link key={item} href={blogListUrl(1,query,item,toolsOnly)+"#artigos-titulo"} prefetch={false} aria-current={category === item ? "true" : undefined} className={'min-h-11 border px-4 py-2 text-sm font-semibold transition-colors ' + (category === item ? 'border-brand-500 bg-brand-500 text-ink' : 'border-line/20 hover:border-content')}>
              {item}
            </Link>
          ))}
          <Link href={blogListUrl(1,query,category,!toolsOnly)+"#artigos-titulo"} prefetch={false} aria-current={toolsOnly ? "true" : undefined} className={'min-h-11 border px-4 py-2 text-sm font-semibold transition-colors ' + (toolsOnly ? 'border-content bg-content text-surface' : 'border-line/20 hover:border-content')}>Com calculadora</Link>
        </div>
        <p className="mb-5 text-sm text-content/60" role="status" aria-live="polite">{total} {total === 1 ? 'conteúdo encontrado' : 'conteúdos encontrados'}</p>
        <div className="grid border-l border-t border-line/15 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <article key={post.slug} className="flex h-full flex-col border-b border-r border-line/15 p-7 md:p-8">
              <h3 className="text-2xl font-semibold leading-tight tracking-tight">
                <Link href={'/blog/' + post.slug} prefetch={false} className="transition-colors hover:text-accent">{post.title}</Link>
              </h3>
              <p className="mt-5 text-[0.9375rem] leading-[1.75] text-content/70">{post.description}</p>
              {post.toolLabel ? <p className="mt-4 border-l-2 border-brand-500 pl-3 text-sm font-semibold">{post.toolLabel}</p> : null}
              <p className="mt-5 text-sm text-content/60">{post.category} · {post.minutes} min de leitura</p>
              <time dateTime={post.publishedAt} className="mt-2 text-xs text-content/60">{new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(post.publishedAt + 'T12:00:00Z'))}</time>
              {post.toolLabel ? <Link href={'/blog/' + post.slug + '#ferramenta'} prefetch={false} className="mt-4 inline-flex min-h-11 items-center gap-3 text-sm font-semibold underline underline-offset-4">Usar calculadora <span aria-hidden="true">→</span></Link> : null}
              <Link href={'/blog/' + post.slug} prefetch={false} className="mt-auto flex min-h-12 items-center gap-4 pt-8 font-semibold" aria-label={'Ler: ' + post.title}>
                {post.hasVideo ? 'Ver entrevista' : 'Ler análise'} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        {totalPages > 1 ? <nav aria-label="Páginas do blog" className="mt-10 flex flex-wrap gap-2">
          {page>1?<Link prefetch={false} href={blogListUrl(page-1,query,category,toolsOnly)+'#artigos-titulo'} className="border border-line/30 px-4 py-3">Anterior</Link>:null}
          {Array.from({length:totalPages},(_,i)=>i+1).map(n=><Link key={n} prefetch={false} aria-label={'Página '+n} aria-current={n===page?'page':undefined} href={blogListUrl(n,query,category,toolsOnly)+'#artigos-titulo'} className={'border px-4 py-3 '+(n===page?'border-content bg-content text-surface':'border-line/30')}>{n}</Link>)}
          {page<totalPages?<Link prefetch={false} href={blogListUrl(page+1,query,category,toolsOnly)+'#artigos-titulo'} className="border border-line/30 px-4 py-3">Próxima</Link>:null}
        </nav>:null}
        {visible.length === 0 ? <div className="py-12"><p>Nenhum artigo encontrado com estes filtros.</p><Link href="/blog#artigos-titulo" className="mt-4 inline-block min-h-11 border border-line/30 px-5 py-2">Limpar busca e filtros</Link></div> : null}
      </div>
    </section>
  );
}
