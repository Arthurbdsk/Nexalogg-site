export const BLOG_PAGE_SIZE = 12;
export const blogCategories = ['Todos', 'Gestão financeira', 'Custos e margem', 'Operação e execução', 'Entrevistas'];
export function blogListUrl(page: number, query = '', category = 'Todos', toolsOnly = false) {
 const params=new URLSearchParams();
 if(query)params.set('q',query);
 if(category!=='Todos')params.set('categoria',category);
 if(toolsOnly)params.set('calculadoras','1');
 if(page>1)params.set('pagina',String(page));
 return '/blog'+(params.size?'?'+params.toString():'');
}
