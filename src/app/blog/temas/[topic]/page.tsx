import Link from 'next/link';
import {notFound} from 'next/navigation';
import topics from '@/data/blog-topics.json';
import {blogPosts,getPost,postPath} from '@/lib/blog';
import {buildMetadata} from '@/lib/seo';
import {absoluteUrl} from '@/lib/site';
import {JsonLd} from '@/components/ui/JsonLd';
import {graph,breadcrumbSchema,webPageSchema} from '@/lib/jsonld';
import {Breadcrumbs} from '@/components/ui/Breadcrumbs';
import {TopicLinks} from '@/components/blog/TopicLinks';
type Props={params:Promise<{topic:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return topics.map(t=>({topic:t.slug}));}
export async function generateMetadata({params}:Props){const slug=(await params).topic;const t=topics.find(t=>t.slug===slug);if(!t)notFound();return buildMetadata({title:t.title,description:t.description,path:'/blog/temas/'+t.slug});}
export default async function TopicPage({params}:Props){
 const slug=(await params).topic;const topic=topics.find(t=>t.slug===slug);if(!topic)notFound();
 const path='/blog/temas/'+slug;
 const guides=topic.guides.map(getPost).filter(p=>p!==undefined);
 const rest=blogPosts.filter(p=>p.category===topic.category&&!topic.guides.includes(p.slug));
 const crumbs=[{name:'Início',path:'/'},{name:'Blog',path:'/blog'},{name:topic.title,path}];
 return <><JsonLd data={graph([{...webPageSchema({path,name:topic.title,description:topic.description}),'@type':'CollectionPage'},breadcrumbSchema(crumbs),{'@type':'ItemList',itemListElement:guides.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:absoluteUrl(postPath(p))}))}])}/>
 <main id="conteudo" tabIndex={-1} lang="pt-BR" className="tone-light bg-surface text-content"><header className="shell pt-[calc(var(--header-height)+2.5rem)] pb-12"><Breadcrumbs items={crumbs}/><h1 className="mt-9 text-display-md">{topic.title}</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed">{topic.description}</p><p className="mt-5 max-w-3xl leading-relaxed text-content/75">{topic.lead}</p><ol className="mt-8 grid gap-4 md:grid-cols-3">{topic.steps.map((step,i)=><li key={step} className="border-t border-line/20 pt-4"><span className="mr-3 font-semibold">{i+1}.</span>{step}</li>)}</ol></header>
 <section className="shell pb-12" aria-labelledby="guias"><h2 id="guias" className="text-2xl font-semibold">Comece por estes guias</h2><div className="mt-6 grid gap-0 border-l border-t border-line/20 md:grid-cols-2">{guides.map(p=><article key={p.slug} className="border-r border-b border-line/20 p-7"><h3 className="text-xl font-semibold"><Link href={postPath(p)} className="underline underline-offset-4">{p.title}</Link></h3><p className="mt-4 leading-relaxed">{p.description}</p>{p.calculator?<Link href={postPath(p)+'#ferramenta'} className="mt-5 inline-block font-semibold underline">Usar a calculadora deste guia</Link>:null}</article>)}</div></section>
 <section className="shell pb-12" aria-labelledby="aprofundar"><h2 id="aprofundar" className="text-2xl font-semibold">Aprofunde a análise</h2><ul className="mt-6 grid gap-x-8 md:grid-cols-2">{rest.map(p=><li key={p.slug} className="border-b border-line/15 py-4"><Link href={postPath(p)} className="underline underline-offset-4">{p.title}</Link></li>)}</ul></section>
 <section className="shell pb-12"><h2 className="text-2xl font-semibold">Da análise para a execução</h2><p className="mt-4 max-w-3xl leading-relaxed">Use os guias para organizar as perguntas e avaliar o momento da empresa. Conheça a atuação da NEXALLOG relacionada a este assunto.</p><Link href={topic.service} className="mt-5 inline-block border border-line/30 px-5 py-3 font-semibold">{topic.serviceLabel}</Link></section><TopicLinks/></main></>;
}
