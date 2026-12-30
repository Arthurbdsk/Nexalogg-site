import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const base=(process.argv[2]??'http://localhost:3196').replace(/\/$/,'');
const posts=JSON.parse(readFileSync('src/data/blog.json','utf8'));
const llms=await(await fetch(base+'/llms.txt')).text();
const sitemap=await(await fetch(base+'/sitemap.xml')).text();
for(const post of posts){
 const path='/conteudo/'+post.slug;
 const response=await fetch(base+path);
 assert.equal(response.status,200,path);
 assert.match(response.headers.get('content-type')??'',/^text\/markdown; charset=utf-8$/i);
 assert.match(response.headers.get('x-robots-tag')??'',/noindex/i);
 assert.equal(response.headers.get('link'),'<https://www.nexallog.com.br/blog/'+post.slug+'>; rel="canonical"');
 const text=await response.text();
 assert(text.startsWith('# '+post.title+'\n'));
 assert(text.includes(post.intro));
 for(const section of post.sections){
  assert(text.includes('## '+section.title));
  for(const paragraph of section.paragraphs??[])assert(text.includes(paragraph));
  if(section.formula)assert(text.includes(section.formula));
 }
 for(const source of post.sources)assert(text.includes(source.url));
 if(post.calculator)assert(text.includes('/blog/'+post.slug+'#ferramenta'));
 assert(llms.includes('https://www.nexallog.com.br'+path));
 assert(!sitemap.includes('/conteudo/'),'Markdown must not be indexed through sitemap');
}
const missing=await fetch(base+'/conteudo/artigo-inexistente');
assert.equal(missing.status,404);
assert.match(missing.headers.get('x-robots-tag')??'',/noindex/);
console.log(`OK ${posts.length} versões Markdown: conteúdo, referências, canonical, noindex, descoberta e 404.`);
