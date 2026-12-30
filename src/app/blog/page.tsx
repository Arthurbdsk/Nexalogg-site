import {notFound,redirect} from 'next/navigation';
import {selectBlogPage,blogListUrl} from '@/lib/blog-pagination';
import { PageHeader } from '@/components/layout/PageHeader';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/ui/JsonLd';
import { InterviewFeature } from '@/components/blog/InterviewFeature';
import { BlogList } from '@/components/blog/BlogList';
import { TopicLinks } from '@/components/blog/TopicLinks';
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/jsonld';
import { buildMetadata } from '@/lib/seo';
import blogIndex from '@/data/blog-index.json';
import { absoluteUrl, siteConfig } from '@/lib/site';

const title = 'Blog de gestão financeira e operação para transportadoras';
const description = 'Análises sobre fluxo de caixa, custo por km, margem por cliente e indicadores. Referências internacionais aplicadas à realidade do transporte e da logística.';
const crumbs = [{ name: 'Início', path: '/' }, { name: 'Blog', path: '/blog' }];

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
async function listState(params:Props['searchParams']){
 const state=selectBlogPage(blogIndex,await params);
 if(!state.valid)notFound();
 return state;
}
export async function generateMetadata({searchParams}:Props){
 const state=await listState(searchParams);const path=blogListUrl(state.page);return {...buildMetadata({title:state.page>1?title+' | Página '+state.page:title,description,path,noIndex:Boolean(state.query||state.category!=='Todos'||state.toolsOnly)}),alternates:{canonical:absoluteUrl(path),types:{'application/rss+xml':absoluteUrl('/blog-feed.xml')}}};
}
export default async function BlogPage({searchParams}:Props) {
 const state=await listState(searchParams);
 const listPath=blogListUrl(state.page,state.query,state.category,state.toolsOnly);
 const listTitle=state.page>1?title+' | Página '+state.page:title;
 if((await searchParams).pagina==='1')redirect(blogListUrl(1,state.query,state.category,state.toolsOnly));
  return (
    <>
      <JsonLd data={graph([
        { ...webPageSchema({ path: listPath, name: listTitle, description }), '@type': 'CollectionPage', isPartOf: { '@id': absoluteUrl('/blog') + '#blog' } },
        breadcrumbSchema(crumbs),
        {
          '@type': 'Blog',
          '@id': absoluteUrl('/blog') + '#blog',
          name: title,
          description,
          inLanguage: 'pt-BR',
          publisher: { '@id': siteConfig.url + '/#organization' },
          blogPost: state.posts.map((post) => ({ '@type': 'BlogPosting', headline: post.title, url: absoluteUrl('/blog/'+post.slug) })),
        },
      ])} />
      <main id="conteudo" tabIndex={-1} lang="pt-BR">
        <PageHeader title="Gestão financeira e operação para transportadoras." lead={<p>Caixa, margem e operação na mesma conversa. Análises práticas para quem precisa decidir e executar em Transporte e Logística.</p>} crumbs={crumbs} />
        {state.page===1&&!state.query&&state.category==='Todos'&&!state.toolsOnly?<><TopicLinks /><InterviewFeature /></>:null}
        <BlogList {...state} />
        <FinalCta />
      </main>
    </>
  );
}
