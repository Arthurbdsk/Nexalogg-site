export const BLOG_PAGE_SIZE = 12;
export const blogCategories = ['Todos', 'Gestão financeira', 'Custos e margem', 'Operação e execução', 'Entrevistas'];
type SearchValues = Record<string, string | string[] | undefined>;
type SearchablePost = {title: string; description: string; category: string; toolLabel?: string};

/** Shared by middleware and rendering so invalid filtered pages return HTTP 404. */
export function selectBlogPage<T extends SearchablePost>(posts: T[], raw: SearchValues) {
 const value=(key:string)=>typeof raw[key]==='string'?raw[key] as string:'';
 const query=value('q').trim().slice(0,160);
 const category=blogCategories.includes(value('categoria'))?value('categoria'):'Todos';
 const toolsOnly=value('calculadoras')==='1';
 const pageText=value('pagina');
 const page=pageText?Number(pageText):1;
 const normalize=(text:string)=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 const matches=posts.toReversed().filter(post=>(category==='Todos'||post.category===category)&&(!toolsOnly||Boolean(post.toolLabel))&&terms.every(term=>normalize(post.title+' '+post.description).includes(term)));
 const totalPages=Math.max(1,Math.ceil(matches.length/BLOG_PAGE_SIZE));
 const valid=(!Array.isArray(raw.pagina))&&(!pageText||/^[1-9]\d{0,4}$/.test(pageText))&&page<=totalPages;
 return {valid,page,query,category,toolsOnly,total:matches.length,totalPages,posts:valid?matches.slice((page-1)*BLOG_PAGE_SIZE,page*BLOG_PAGE_SIZE):[]};
}
export function blogListUrl(page: number, query = '', category = 'Todos', toolsOnly = false) {
 const params=new URLSearchParams();
 if(query)params.set('q',query);
 if(category!=='Todos')params.set('categoria',category);
 if(toolsOnly)params.set('calculadoras','1');
 if(page>1)params.set('pagina',String(page));
 return '/blog'+(params.size?'?'+params.toString():'');
}
