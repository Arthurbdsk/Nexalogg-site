import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const base=process.argv[2]??'http://localhost:3194';
const posts=JSON.parse(readFileSync('src/data/blog.json','utf8'));
const found=new Set();let first='';
for(let page=1;page<=Math.ceil(posts.length/12);page++){
 const path='/blog'+(page>1?'?pagina='+page:'');const response=await fetch(base+path);assert.equal(response.status,200);
 const html=await response.text();if(page===1)first=html;
 assert(html.includes('href="https://www.nexallog.com.br'+path+'"'),'canonical '+page);
 const graphs=[...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap(match=>JSON.parse(match[1])['@graph']??[]);
 const collection=graphs.find(node=>node['@type']==='CollectionPage');
 assert.equal(collection.url,'https://www.nexallog.com.br'+path,'CollectionPage URL '+page);
 assert.equal(collection['@id'],'https://www.nexallog.com.br'+path+'#webpage','CollectionPage identity '+page);
 const cards=[...html.matchAll(/<article\b[^>]*>(.*?)<\/article>/gs)].map(m=>m[1]).filter(x=>x.includes('aria-label="Ler:'));
 assert.equal(cards.length,Math.min(12,posts.length-(page-1)*12));
 for(const card of cards){const slug=card.match(/href="\/blog\/([a-z0-9-]+)"/)[1];assert(!found.has(slug),'Duplicate '+slug);found.add(slug);}
 if(page<Math.ceil(posts.length/12))assert(html.includes('pagina='+(page+1)));
}
assert.equal(found.size,posts.length);
for(const params of ['?q=caixa','?categoria=Gest%C3%A3o+financeira','?calculadoras=1']){
 const response=await fetch(base+'/blog'+params);const html=await response.text();assert.equal(response.status,200);assert(/name="robots" content="noindex/.test(html));
}
const empty=await(await fetch(base+'/blog?q=zzzzzzzzzzzzzz')).text();assert(empty.includes('Nenhum artigo encontrado'));
const one=await fetch(base+'/blog?pagina=1',{redirect:'manual'});assert([307,308].includes(one.status));
for(const params of ['?categoria=Entrevistas&pagina=2','?q=zzzzzzzzzzzzzz&pagina=2','?calculadoras=1&pagina=2','?pagina=99999','?pagina=0','?pagina=2&pagina=3']){
 const response=await fetch(base+'/blog'+params);
 assert.equal(response.status,404,'Real HTTP 404 for '+params);
 assert(/noindex/.test(response.headers.get('x-robots-tag')??''),'Noindex for '+params);
}
const index=JSON.parse(readFileSync('src/data/blog-index.json','utf8'));
assert.deepEqual(index.map(post=>post.slug),posts.map(post=>post.slug),'Index slugs');
for(const [i,entry]of index.entries()){
 assert.equal(entry.title,posts[i].title);
 assert.equal(entry.description,posts[i].description);
 assert.equal(Boolean(entry.toolLabel),Boolean(posts[i].calculator));
 assert(!('sections'in entry),'Middleware index must not carry full article content');
}
const report={articles:found.size,pages:Math.ceil(posts.length/12),htmlBytes:Buffer.byteLength(first),gzipBytes:gzipSync(first).length};
if(base.includes('localhost')){const before=readFileSync('tmp/blog-before-pagination.html','utf8');report.beforeHtmlBytes=Buffer.byteLength(before);report.beforeGzipBytes=gzipSync(before).length;writeFileSync('tmp/blog-pagination-performance.json',JSON.stringify(report,null,2));}
console.log('OK',report);
