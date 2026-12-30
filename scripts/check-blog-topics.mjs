import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const base=(process.argv[2]??'http://localhost:3193').replace(/\/$/,'');
const topics=JSON.parse(readFileSync('src/data/blog-topics.json','utf8'));
const posts=JSON.parse(readFileSync('src/data/blog.json','utf8'));
const known=new Set(posts.map(p=>'/blog/'+p.slug));
const hub=await(await fetch(base+'/blog')).text();
const sitemap=await(await fetch(base+'/sitemap.xml')).text();
for(const topic of topics){
 const path='/blog/temas/'+topic.slug;
 const response=await fetch(base+path);assert.equal(response.status,200,path);
 const html=await response.text();assert.equal((html.match(/<h1[\s>]/g)??[]).length,1);
 assert(html.includes(topic.title));assert(html.includes(topic.lead));assert(hub.includes('href="'+path+'"'));assert(sitemap.includes(path));
 assert(html.includes('href="https://www.nexallog.com.br'+path+'"'));
 assert(html.includes('"@type":"ItemList"'));
 for(const slug of topic.guides)assert(html.includes('href="/blog/'+slug+'"'));
 assert(html.includes('href="'+topic.service+'"'));
 console.log('OK '+path+': canonical, conteúdo, guias, serviço, schema e sitemap');
}
for(const post of posts)for(const section of post.sections)for(const link of section.links??[]){
 assert(known.has(link.href)||topics.some(t=>link.href==='/blog/temas/'+t.slug),link.href);
 assert(link.label&&link.context);
}
assert.equal((await fetch(base+'/blog/temas/assunto-inexistente')).status,404);
console.log('OK links editoriais e 404 de assunto inexistente');
