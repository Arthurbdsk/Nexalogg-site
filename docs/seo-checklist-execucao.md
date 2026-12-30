# Execução do checklist de SEO e descoberta por IA

Referência: 30 de dezembro de 2026. A lista recebida orienta experimentos, não comprova fatores de ranqueamento. IndexNow permanece fora do escopo por decisão do Arthur.

## O que entrou nesta entrega

- Dois artigos: NEXACASH ou planilha e controle financeiro de transportadora pequena. Sem preços, depoimentos ou números de clientes inventados.
- Quatro artigos existentes receberam respostas diretas: custo de servir, indicadores, DRE versus caixa e frota própria versus terceirizada. URLs e datas de publicação preservadas; alteração real registrada em updatedAt.
- Seis links contextuais conectam os novos materiais e reforçam dois destinos confirmados no GSC.
- Os 120 artigos têm representação Markdown em /conteudo/[slug], canonical para HTML e noindex. O sitemap continua incluindo somente o destino HTML; llms.txt oferece descoberta das versões legíveis.
- Classificação de referrers conhecidos de IA nos eventos existentes, sem novos cookies, persistência ou envio de prompts. Configuração e chegada dos eventos no analytics ainda dependem de verificação na conta.
- Script de análise repetível dos CSVs do GSC, revisão de conteúdos curtos e triagem de títulos parecidos. Não remove páginas automaticamente.

## Cada recomendação e seu estado

| Item | Estado e evidência ou dependência |
| --- | --- |
| 1 | Executado: exportados Consultas e Páginas do GSC com seleção de 16 meses. O histórico disponível começa em agosto de 2026; dados privados ficam em tmp/ e output/, fora do deploy. |
| 2 | Executado sobre os CSVs completos: quatro consultas com oito ou mais palavras. A maioria é inadequada como pauta. |
| 3 | Aplicado: quatro respostas iniciais objetivas. Custo de servir e indicadores tiveram vínculo consulta-página confirmado no GSC. Não se promete que modelos copiarão os blocos. |
| 4 | Aplicado: triagem em inglês e português e reforço da comparação de frota existente; nova comparação NEXACASH/planilha. Não há evidência de demanda GSC para esta última. |
| 5 | Revisadas páginas existentes antes de ampliar o lote. Títulos relevantes foram preservados; não se muda um bom H1 apenas para registrar atividade. |
| 6 | Seis links contextuais implementados em duas rodadas. Rodada seguinte exige tabela origem, âncora, destino e posição verificada. As posições de consulta e de página não devem ser confundidas. |
| 7 | Pendente de autenticação no Bing Webmaster Tools. Acesso tentou a página oficial e encontrou Sign In. Não foram obtidas citações do Copilot. |
| 8 | Matriz com 30 perguntas preparada. Não foram executados 150 testes em cinco provedores. Resultado vazio deve ser registrado como não testado, nunca ausente. |
| 9 | Planilha de evidências preparada. URLs só entram como citações quando houver resposta e registro verificáveis. |
| 10 | llms.txt atualizado e Markdown implementado para artigos. Não é requisito nem garantia de visibilidade no Google. |
| 11 | Verificação de robots, HTML e respostas HTTP por user agent. Não exige liberar treinamento para participar da busca; GPTBot e OAI-SearchBot têm finalidades diferentes. WAF privado e IPs reais não foram auditados. |
| 12 | Conteúdo principal entregue pelo servidor, com navegação semântica. Não há preços ou depoimentos comprovados para inventar na página. |
| 13 | Texto-base institucional e de produto aplicado no README e preparado abaixo. Publicação em outros perfis externos depende dos perfis oficiais e acesso. |
| 14 | Descrição de produto objetiva já existe no site e foi usada nos novos artigos. A identidade visual e a chamada aprovada não foram trocadas indiscriminadamente. |
| 15 | Comparação abre com a pergunta e reconhece quando uma planilha atende melhor. Critérios e condições reais precisam orientar o piloto. |
| 16 | Caso de uso para transportadora pequena publicado. Exemplo é ilustrativo; não há alegação de cliente real. |
| 17 | Modelo de levantamento original preparado abaixo. Publicação depende de dados reais autorizados e método; ainda não há benchmark próprio publicado. |
| 18 | Triagem dos 120 artigos e lista dos dez mais curtos. Contagem ou semelhança de título não comprova baixa qualidade ou canibalização. Não houve exclusão automática. |
| 19 | Não criadas páginas programáticas adicionais nem variações artificiais de palavras-chave. |
| 20 | Roteiro de participação útil preparado. Nenhuma postagem em fóruns em nome da empresa foi feita. |
| 21 | Roteiro de vídeo preparado. Gravação real e publicação no canal dependem do cliente e autorização específica. |
| 22 | Textos-base prontos; perfis externos não foram criados. G2/Capterra só se o enquadramento e a titularidade do produto permitirem. |
| 23 | Sitemap atualizado no build. Inspeção e solicitações manuais de indexação devem registrar a confirmação do GSC; sitemap não equivale a pedido manual. |
| 24 | Implementado enriquecimento de eventos por referrer de IA. Depende de IDs/tags e configuração de dimensões na conta para relatórios; não há conversões comprovadas nesta entrega. |
| 25 | Não se aplica: repositório é o site institucional, não um pacote de software para agentes instalarem. |
| 26 | Rotina de revisão e changelog preparados. Sem publicação ou comunicação externa automática. |
| 27 | Entrega limitada a duas novas análises e quatro revisões. Não foi criado um lote automático de dezenas de artigos. |
| 28 | Minuta de abordagem preparada; destinatário e alegação precisam de validação antes do envio. Nenhum e-mail foi enviado. |
| 29 | Cinco perguntas de marca incluídas na matriz. Não foram inventados resultados de ChatGPT, Claude ou outros provedores. |
| 30 | Datas de atualização alteradas somente nos materiais efetivamente revistos. Revisão futura por mudança real ou janela de 30 a 90 dias, sem trocar datas artificialmente. |

## Descrições consistentes para perfis oficiais

NEXALLOG: A NEXALLOG atua com empresas e empresários de Transportes e Logística em diagnóstico financeiro e operacional, identificação de causas estruturais, plano de ação de 90 dias e suporte na execução.

NEXACASH: A NEXACASH reúne fluxo de caixa, projeções e resultado em tempo real para apoiar decisões mais rápidas e uma gestão financeira estratégica em empresas de Transporte e Logística.

Não apresentar a consultoria como fabricante de todos os componentes da plataforma parceira. Manter papéis, titularidade e recursos alinhados ao contrato comercial real. Preços e limites não foram informados oficialmente.

## Uma rodada semanal

1. Exportar GSC, comparar janelas equivalentes e observar impressões, cliques e posição. Números pequenos não permitem declarar causalidade.
2. Rodar `node scripts/review-seo-gsc.mjs CAMINHO_DOS_CSVS output/seo`.
3. Selecionar uma página e mostrar o diagnóstico e a tabela de links antes da edição.
4. Executar as mesmas perguntas nos provedores disponíveis, registrando data, modelo, resposta, URL citada e condição de pesquisa. Se não houver acesso, registrar não testado.
5. Validar fontes e recursos reais, editar, testar, publicar e verificar. Comparar depois de tempo suficiente de coleta, sem prometer aumento imediato.

## Dados próprios que valem uma publicação

Levantar tempo mensal de conciliação, número de contas, volume de lançamentos, pendências e tempo de fechamento em uma amostra definida. Registrar período, participantes, instrumento de medição e critérios de exclusão. Comparações antes/depois precisam manter condições comparáveis e esclarecer outras mudanças. Agregar e anonimizar resultados; obter autorização antes de expor cliente ou dado identificável. Sem essa base, não publicar percentuais de economia ou resultado como fato.

## Vídeo de comparação a gravar

Demonstrar a mesma rotina em planilha e NEXACASH: registrar movimentos, reconciliar saldo, tratar divergência e projetar vencimentos. Mostrar limitações dos dois caminhos, usar ambiente demonstrativo, ocultar dados pessoais e confirmar recursos disponíveis no plano real. Encerrar indicando para quem cada alternativa serve. Roteiro não é um vídeo publicado.

## Participação em fóruns e abordagem editorial

Em comunidades, responder ao problema com método e exemplo numérico ilustrativo, declarar o vínculo quando pertinente e respeitar regras locais. Não inserir links repetidos nem fabricar clientes satisfeitos. Não enviar mensagens em massa.

Minuta para revisão: Olá, [nome]. Vi a análise de [tema] em [URL verificada]. Temos uma comparação entre planilha e NEXACASH que explica inclusive quando a planilha atende melhor. Caso seja útil à atualização, posso encaminhar os critérios e uma demonstração real dos recursos. [Acrescentar prova própria apenas depois de validada.] Obrigado, Arthur.

## Fontes para interpretar as sugestões

- [Google: otimização para recursos de IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). SEO e conteúdo útil continuam centrais; não se exige arquivo de IA, Markdown ou schema especial para aparecer.
- [OpenAI: crawlers](https://developers.openai.com/api/docs/bots). Controles de busca e treinamento são independentes.
- [Google-Extended](https://developers.google.com/crawling/docs/google-extended). Não confundir preferências de treinamento com acesso do Googlebot à Pesquisa.

## Changelog

30/12/2026: exportação e análise GSC, baseline do relatório de IA generativa, duas novas análises, quatro respostas diretas, seis links contextuais, representações Markdown, classificador de referrers e testes. Build e publicação devem ser confirmados no relatório final da execução, sem presumir sucesso a partir desta lista.

Rodada adicional de links: gestão financeira e margem por cliente apontam para custo de servir (consulta confirmada em posição 8,5); DRE aponta para indicadores de transportadora (12,6). Tabela apresentada antes da edição. Total: seis links contextuais adicionados nesta entrega. Revisão semanal agendada para segunda-feira às 9h, America/Sao_Paulo, neste dispositivo, para diagnóstico e propostas, sem publicação automática.
