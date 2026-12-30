import { absoluteUrl } from '@/lib/site';
import { blogPosts, getPost, postPath } from '@/lib/blog';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

const label = (value: string) => value.replace(/([\\\[\]])/g, '\\$1');
const cell = (value: string) => value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const link = (text: string, href: string) => `[${label(text)}](${href.startsWith('/') ? absoluteUrl(href) : href})`;

/** Readable representation of the same editorial source, not a second article. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response('Conteúdo não encontrado.\n', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex, follow' },
  });

  const canonical = absoluteUrl(postPath(post));
  const lines = [
    `# ${post.title}`, '',
    `Fonte: ${link('Versão original em HTML', canonical)}`, '',
    `Autoria: NEXALLOG | Assunto: ${post.category}`, '',
    `Publicado em: ${post.publishedAt} | Atualizado em: ${post.updatedAt}`, '',
    post.intro, '', post.takeaway, '',
  ];
  if (post.videoId) lines.push('## Entrevista', '', link(post.videoTitle ?? post.title, `https://www.youtube.com/watch?v=${encodeURIComponent(post.videoId)}`), '');
  if (post.calculator) lines.push('## Ferramenta interativa', '', link('Usar o simulador e consultar sua memória de cálculo na página original', canonical + '#ferramenta'), '');
  for (const section of post.sections) {
    lines.push(`## ${section.title}`, '', ...(section.paragraphs ?? []).flatMap(text => [text, '']));
    if (section.formula) lines.push(section.formula, '');
    if (section.bullets) lines.push(...section.bullets.map(text => '- ' + text), '');
    if (section.table) lines.push(
      '| ' + section.table.headers.map(cell).join(' | ') + ' |',
      '| ' + section.table.headers.map(() => '---').join(' | ') + ' |',
      ...section.table.rows.map(row => '| ' + row.map(cell).join(' | ') + ' |'), '',
    );
    for (const item of section.links ?? []) lines.push(`${item.context} ${link(item.label, item.href)}.`, '');
    for (const id of section.sourceIds ?? []) {
      const source = post.sources.find(source => source.id === id);
      if (source) lines.push('Referência: ' + link(source.name, source.url), '');
    }
  }
  lines.push('## Referências e critérios editoriais', '', ...post.sources.map(source => '- ' + link(source.name, source.url)), '',
    'Conteúdo editorial da NEXALLOG. Os exemplos numéricos são ilustrativos e não representam resultados de clientes. As fontes citadas não implicam parceria, certificação ou endosso.', '',
    '## Continue a análise', '',
    ...post.related.flatMap(slug => { const related = getPost(slug); return related ? ['- ' + link(related.title, postPath(related))] : []; }), '',
    `## ${post.cta.title}`, '', post.cta.text, '', link(post.cta.label, post.cta.href), '',
  );
  return new Response(lines.join('\n'), { headers: {
    'Content-Type': 'text/markdown; charset=utf-8',
    'X-Robots-Tag': 'noindex, follow',
    'Link': `<${canonical}>; rel="canonical"`,
    'X-Content-Type-Options': 'nosniff',
  } });
}
