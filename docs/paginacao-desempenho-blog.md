# Paginação e tamanho da resposta do blog

Implementada listagem em dez páginas, com até doze artigos por página. Busca, categorias e seleção de calculadoras são processadas no servidor e preservadas nos links de navegação. Os filtros voltam à primeira página. A pesquisa exige envio pelo botão Buscar, em vez de filtrar a cada tecla.

Cada página normal possui canonical próprio. Variações filtradas recebem noindex. A página 1 explícita redireciona para a URL inicial; números inválidos e páginas além da coleção recebem 404 antes do streaming. Os artigos continuam no sitemap e as dez páginas são conectadas por links HTML. Não houve integração com IndexNow.

## Medição reproduzível

Comparação entre o HTML de produção anterior, salvo antes das alterações, e a primeira página da compilação local de produção. Mesma compressão gzip aplicada aos dois corpos:

| Medida | Antes | Depois |
| --- | ---: | ---: |
| HTML em bytes | 330639 | 151201 |
| HTML comprimido com gzip, bytes | 61494 | 31948 |
| Cartões da listagem inicial | 118 | 12 |

Redução de aproximadamente 54% no HTML e 48% no corpo comprimido. O componente da listagem deixou de exigir estado e filtragem no navegador. A lista inteira não é mais enviada como propriedade de um componente cliente.

Essas medidas representam tamanho de resposta e trabalho evitado. Não são medições de LCP, INP ou CLS em dispositivos reais, nem demonstram aumento de posicionamento. Recursos compartilhados, rede, cache, localização e aparelho continuam afetando o carregamento.

## Verificação

Teste de descoberta dos 118 artigos nas dez páginas, ausência de repetição, canonical por página, filtros com noindex, busca sem resultados e normalização da primeira página. Verificação de conteúdo, referências, dados estruturados, imagens sociais, sitemap, RSS e páginas inexistentes mantida no teste do blog.
