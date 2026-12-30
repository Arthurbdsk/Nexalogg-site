# Medição de encaminhamentos de assistentes de IA

Os eventos existentes de CTA, contato, vídeo, calculadora e navegação passam a receber `acquisition_channel: ai_referral` e `ai_source` quando o referrer identifica um assistente da lista permitida. Não foi criado outro evento automático nem outro fornecedor de medição.

## Origens reconhecidas

ChatGPT (`chatgpt.com`, `www.chatgpt.com`, `chat.openai.com`), Claude (`claude.ai`, `www.claude.ai`), Perplexity (`perplexity.ai`, `www.perplexity.ai`), Gemini (`gemini.google.com`) e Copilot (`copilot.microsoft.com`). A comparação é pelo hostname completo, sem correspondência parcial.

Google e Bing comuns não são classificados como IA. O referrer desses buscadores, sozinho, não demonstra que o usuário veio de uma resposta gerada por IA. A classificação também não demonstra que houve citação ou recomendação: identifica apenas um encaminhamento observável.

## Privacidade e persistência

A política atual informa medição de origem de acesso e interações, e prevê consentimento para cookies não essenciais. Não foi encontrada uma gestão de consentimento implementada no projeto. Por isso, esta alteração não adiciona cookies, sessionStorage, localStorage, identificadores ou persistência de atribuição.

O classificador lê `document.referrer` ao registrar um evento existente. Somente o nome fixo da origem e o canal são enviados. Caminho, query string, conversas e prompts não são incluídos nesse novo payload. Nenhum ID de analytics foi criado ou preenchido.

## Como analisar quando houver acesso às ferramentas

No GA4, registrar `acquisition_channel` e `ai_source` como dimensões personalizadas de escopo de evento para os relatórios futuros. No GTM, mapear os parâmetros do dataLayer para a tag existente, se essa for a configuração utilizada. Configuração de relatórios não é retroativa. A coleta depende dos IDs e tags existentes e das regras de consentimento aplicáveis.

Comparar os eventos de contato e CTA por origem de IA, separadamente do tráfego de pesquisa comum. Não enviar o conteúdo de uma pergunta comercial ou dados de contato como parâmetro de analytics.

## Limites

- Navegadores, aplicativos e políticas de privacidade podem omitir o referrer. Ausência não significa ausência de influência de IA.
- Navegação interna com recarregamento pode substituir o referrer original. Sem persistência, esta implementação não reconstrói uma sessão inteira nem atribuição entre dispositivos.
- Cliques nos componentes existentes são enriquecidos; não foi criado relatório de pageviews próprio, funil completo ou painel de atribuição.
- Não foi confirmado acesso ao GA4/GTM, configuração em produção, chegada de eventos ou conversões reais. A configuração atual de analytics e a implementação de consentimento ainda precisam ser verificadas pelo responsável antes de expandir a medição.

## Verificação

`node scripts/check-ai-referrals.mjs`: fontes conhecidas, variação de caixa, ausência de referrer, URLs inválidas, hosts semelhantes maliciosos, origem Google/Bing comum e garantia de que caminho/query não saem no payload.
