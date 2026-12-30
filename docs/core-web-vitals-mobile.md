# Desempenho móvel e SEO técnico

## Medição anterior

PageSpeed Insights da home, celular, 30/12/2026, 04:00 BRT. Relatório: https://pagespeed.web.dev/analysis/https-www-nexallog-com-br/dg5q95f76bldzfdpoz9o4o?form_factor=mobile

- Desempenho: 99; acessibilidade: 96; práticas recomendadas: 100; SEO: 100.
- LCP: 1,3 s; FCP: 1,1 s; TBT: 0 ms; CLS: 0; Speed Index: 3,2 s.
- Lighthouse 13.9, Moto G Power emulado, rede lenta 4G.
- A seção de experiência real mostrou nenhum dado. Portanto, não existe nesta análise uma aprovação comprovada de LCP, INP e CLS de usuários reais. TBT não é INP.
- A API pública retornou limite de cota HTTP429. A medição acima foi obtida pela interface pública do PageSpeed, não pela API.

## Correções

Três agentes revisaram carregamento, interatividade e SEO técnico. O título inicial da home e os títulos das páginas internas deixam de depender de animação de opacidade/hidratação para aparecer. A animação de três segundos do X continua.

Logos recebem sizes coerentes com a apresentação e não geram preloads duplicados. Capturas abaixo da abertura da NEXACASH usam carregamento sob demanda. A fonte local já tinha preload, swap e fallback ajustado; foi preservada.

O indicador de leitura atualiza transform via referência, sem estado React por frame de rolagem. A altura fica em cache e é atualizada por ResizeObserver. A rolagem nativa de toque permanece. O WhatsApp usa opacity/transform em vez de filtro animado; redução de movimento é respeitada.

Corrigidos contrastes de textos pequenos em problemas, metodologia, podcast e CTA. A opacidade de textos da metodologia não fica reduzida antes da passagem do usuário. Isso responde aos elementos apontados pelo relatório de acessibilidade.

Filtros com página inexistente agora retornam HTTP404 real. O schema CollectionPage identifica a URL paginada correta. Um índice gerado substitui o conteúdo integral dos artigos no middleware e na listagem. A compilação do middleware caiu de aproximadamente170kB para48,1kB. Isso é tamanho de bundle, não ganho medido de INP.

## Validação

## Medição após publicação

Home: https://pagespeed.web.dev/analysis/https-www-nexallog-com-br/3g2bnthcf6vvasyjkh6xc2?form_factor=mobile

Blog: https://pagespeed.web.dev/analysis/https-www-nexallog-com-br-blog/6ytg8wz1uqdffa1j7drh9v?form_factor=mobile

Em30/12/2026,04:09BRT, ambos marcaram100 em desempenho móvel, LCP1,1s, TBT0ms e CLS0. Home: acessibilidade100, SEO100, Speed Index2,2s. Blog: acessibilidade97, SEO100, Speed Index2,0s. O blog apontou contraste da trilha de navegação (text-content/45); corrigido para75% após esse relatório. Os números são de duas execuções de laboratório, sem garantia de causalidade ou de valores iguais em visitas futuras. CrUX continua sem dados no relatório.

Build, tipos, traduções e verificações de conteúdo, canonical, paginação, schema, 404, sitemap, RSS e imagens sociais. Os testes de navegação abrangem140 páginas e912 destinos internos. Conferência em viewport390x844: home e segunda página do blog sem transbordamento horizontal; título e navegação presentes.

Uma medição isolada de laboratório varia com rede, servidor e execução. O impacto em usuários reais precisa ser acompanhado quando houver amostra. Nenhum resultado de SEO ou conversão foi atribuído automaticamente a essas alterações. IndexNow não foi adicionado.
