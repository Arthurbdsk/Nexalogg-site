import Link from 'next/link';
import topics from '@/data/blog-topics.json';

export function TopicLinks() {
  return <nav aria-label="Guias do blog por assunto" className="shell py-12">
    <h2 className="text-display-md">Encontre o caminho para a sua análise</h2>
    <div className="mt-8 grid border-l border-t border-line/20 md:grid-cols-2">{topics.map(topic => <Link key={topic.slug} href={'/blog/temas/'+topic.slug} className="border-b border-r border-line/20 p-7 hover:bg-content/[0.04]"><h3 className="text-xl font-semibold">{topic.title}</h3><p className="mt-3 leading-relaxed text-content/70">{topic.description}</p><span className="mt-5 inline-block font-semibold underline underline-offset-4">Explorar o assunto</span></Link>)}</div>
  </nav>;
}
