import {notFound,redirect} from 'next/navigation';
import {BLOG_PAGE_SIZE,blogCategories,blogListUrl} from '@/lib/blog-pagination';
import { PageHeader } from '@/components/layout/PageHeader';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/ui/JsonLd';
import { InterviewFeature } from '@/components/blog/InterviewFeature';
import { BlogList } from '@/components/blog/BlogList';
import { TopicLinks } from '@/components/blog/TopicLinks';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/jsonld';
import { buildMetadata } from '@/lib/seo';
import { blogPosts, postPath, readingMinutes } from '@/lib/blog';
import { absoluteUrl, siteConfig } from '@/lib/site';

const title = 'Blog de gestão financeira e operação para transportadoras';
const description = 'Análises sobre fluxo de caixa, custo por km, margem por cliente e indicadores. Referências internacionais aplicadas à realidade do transporte e da logística.';
const crumbs = [{ name: 'Início', path: '/' }, { name: 'Blog', path: '/blog' }];

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
async function listState(params:Props['searchParams']){
 const raw=await params;const value=(key:string)=>typeof raw[key]==='string'?raw[key] as string:'';
 const query=value('q').trim().slice(0,160);const category=blogCategories.includes(value('categoria'))?value('categoria'):'Todos';const toolsOnly=value('calculadoras')==='1';
 const pageText=value('pagina');if(pageText&&!/^[1-9]\d{0,4}$/.test(pageText))notFound();
 const page=pageText?Number(pageText):1;
 const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const terms=norm(query).split(/\s+/).filter(Boolean);
 const matches=blogPosts.toReversed().filter(p=>(category==='Todos'||p.category===category)&&(!toolsOnly||Boolean(p.calculator))&&terms.every(t=>norm(p.title+' '+p.description).includes(t)));
 const totalPages=Math.max(1,Math.ceil(matches.length/BLOG_PAGE_SIZE));if(page>totalPages)notFound();
 return {page,query,category,toolsOnly,total:matches.length,totalPages,posts:matches.slice((page-1)*BLOG_PAGE_SIZE,page*BLOG_PAGE_SIZE)};
}
export async function generateMetadata({searchParams}:Props){
 const state=await listState(searchParams);const path=blogListUrl(state.page);return {...buildMetadata({title:state.page>1?title+' | Página '+state.page:title,description,path,noIndex:Boolean(state.query||state.category!=='Todos'||state.toolsOnly)}),alternates:{canonical:absoluteUrl(path),types:{'application/rss+xml':absoluteUrl('/blog-feed.xml')}}};
}
export default async function BlogPage({searchParams}:Props) {
 const state=await listState(searchParams);
 if((await searchParams).pagina==='1')redirect(blogListUrl(1,state.query,state.category,state.toolsOnly));
  return (
    <>
      <JsonLd data={graph([
        { ...webPageSchema({ path: '/blog', name: title, description }), '@type': 'CollectionPage' },
        breadcrumbSchema(crumbs),
        {
          '@type': 'Blog',
          '@id': absoluteUrl('/blog') + '#blog',
          name: title,
          description,
          inLanguage: 'pt-BR',
          publisher: { '@id': siteConfig.url + '/#organization' },
          blogPost: state.posts.map((post) => ({ '@type': 'BlogPosting', headline: post.title, url: absoluteUrl(postPath(post)) })),
        },
      ])} />
      <main id="conteudo" tabIndex={-1} lang="pt-BR">
        <PageHeader title="Gestão financeira e operação para transportadoras." lead={<p>Caixa, margem e operação na mesma conversa. Análises práticas para quem precisa decidir e executar em Transporte e Logística.</p>} crumbs={crumbs} />
        {state.page===1&&!state.query&&state.category==='Todos'&&!state.toolsOnly?<><TopicLinks /><InterviewFeature /></>:null}
        <BlogList {...state} posts={state.posts.map(({ slug, title, description, category, publishedAt, ...post }) => ({
          slug, title, description, category, publishedAt,
          minutes: readingMinutes({ slug, title, description, category, publishedAt, ...post }),
          hasVideo: Boolean(post.videoId),
          toolLabel: post.calculator ? 'Simulador com memória de cálculo' : undefined,
        }))} />
        <FinalCta />
      </main>
    </>
  );
}
