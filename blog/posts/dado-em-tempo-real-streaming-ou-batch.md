---
title: "Dado em tempo real: quando streaming compensa e quando o batch resolve"
slug: "dado-em-tempo-real-streaming-ou-batch"
pillar: "data"
date: "2026-12-01"
readMinutes: 7
excerpt: "Streaming custa mais e exige plantão. A régua é a latência da decisão: quatro degraus e cinco perguntas para escolher entre streaming e batch."
tldr: "Dado em tempo real só gera valor quando alguém, pessoa ou agente, age sobre ele mais rápido do que o próximo ciclo de batch entregaria. A escolha entre streaming e batch se decide pela latência da decisão, não pela latência que a plataforma consegue oferecer. Na maior parte dos casos de empresa de médio porte, micro-batch de 5 a 15 minutos resolve; streaming de verdade se paga em fraude, preço, estoque e ações automáticas de agentes."
keywords: ["dado em tempo real", "streaming vs batch", "micro-batch", "Apache Kafka", "latência de dados", "custo de streaming"]
---

**Dado em tempo real** virou requisito padrão em quase todo projeto que chega à mesa. O briefing pede "dashboard em tempo real", o fornecedor mostra latência de milissegundos e a conversa termina com um cluster de Kafka que ninguém sabe dizer quanto vai custar no terceiro ano. Em 2026, a pressão aumentou: a IBM fechou em março a compra da Confluent, empresa por trás do Kafka gerenciado, por cerca de US$ 11 bilhões, e vende a operação como "o motor de dados em tempo real da IA". No mesmo mês, a Databricks colocou em disponibilidade geral o modo de tempo real do Structured Streaming.

O movimento é real e tem motivo: agentes de IA consomem dado sem filtro humano e decidem agora. Mas a pergunta que o decisor precisa fazer não mudou. Não é "a plataforma consegue entregar em segundos?". É "alguém vai agir diferente se o dado chegar em segundos em vez de em quinze minutos?". Quando a resposta é não, streaming vira custo fixo sem retorno.

## Por que todo projeto pede tempo real

O pedido de tempo real quase nunca vem de uma decisão que precisa de segundos. Vem de três lugares mais comuns.

O primeiro é desconfiança. O dashboard já mostrou número errado, alguém descobriu que o dado era de ontem, e "tempo real" virou sinônimo de "dado em que eu confio". O problema ali é qualidade e transparência de atualização, não latência. Um carimbo visível de "atualizado às 9h40" resolve mais do que um pipeline de streaming.

O segundo é comparação com o produto de consumo. O gestor vê o app do banco atualizar o saldo na hora e espera o mesmo do relatório de vendas. Só que o saldo atualiza na hora porque uma transação errada custa caro em segundos. O relatório de vendas é lido duas vezes por dia.

O terceiro, e o mais legítimo em 2026, é o agente. Um agente que aprova desconto, reserva estoque ou bloqueia uma transação [precisa de dado próximo do tempo real](/blog/dado-pronto-para-ia-arquitetura-agente.html), porque decide sem um humano para perceber que o número está velho. Esse caso existe. Mas ele cobre uma fatia pequena dos dados da empresa, não o warehouse inteiro.

> Tempo real não é atributo do dado. É atributo da decisão que alguém toma sobre ele.

## A régua certa é a latência da decisão

**Latência da decisão** é o intervalo entre o fato acontecer e alguém (pessoa, regra ou agente) agir sobre ele. É essa latência que define a arquitetura, não a latência que a ferramenta promete.

Na prática, os casos se distribuem em quatro degraus:

1. **Batch diário ou de algumas horas.** Fechamento financeiro, relatório gerencial, análise de churn, planejamento. A decisão acontece em reunião ou em ciclo semanal. Atualizar mais rápido não muda nada.
2. **Micro-batch de 5 a 15 minutos.** Painel operacional de atendimento, fila de vendas, acompanhamento de campanha, a maior parte do consumo por agentes que respondem perguntas. Tabelas incrementais resolvem sem infraestrutura nova: as *dynamic tables* da Snowflake, por exemplo, são definidas em SQL com uma meta de atraso (*target lag*) de alguns minutos, e o próprio warehouse cuida da atualização incremental.
3. **Streaming de segundos.** Detecção de fraude, preço dinâmico, reserva de estoque, alerta de falha em equipamento, ação automática de agente sobre um evento. Aqui o valor perdido a cada minuto de atraso é mensurável.
4. **Sub-segundo.** Personalização na tela, lances em mídia programática, controle de máquina. Poucas empresas de médio porte têm esse caso fora do produto principal. A Databricks afirma, na documentação do modo de tempo real, latências de ponta a ponta a partir de 5 milissegundos; é número de fornecedor, e a própria documentação recomenda medir na sua carga antes de confiar.

Nossa estimativa, a partir dos projetos que acompanhamos: em empresa de médio porte, menos de um em cada cinco casos de uso que chegam como "tempo real" estão de fato nos degraus 3 ou 4. O resto cabe no degrau 2, e uma parte relevante cabe no degrau 1 com um carimbo de atualização bem visível.

## Quanto streaming custa de verdade

Streaming custa mais que batch, e a diferença não está só na fatura de computação. A própria FinOps Foundation, no grupo de trabalho sobre plataformas de dados em tempo real, parte da premissa de que streaming custa mais e de que esse gasto extra precisa comprar uma capacidade que o batch não entrega. A discussão útil é se essa capacidade vale o preço no seu caso.

Os custos aparecem em quatro lugares:

1. **Computação sempre ligada.** Um job de batch roda, termina e desliga. Um consumidor de streaming fica de pé 24 horas por dia, inclusive na madrugada de domingo em que não chega quase nenhum evento. Escala automática ajuda, mas não zera.
2. **Plantão.** Pipeline de batch que falha às 3h pode ser reprocessado às 8h. Pipeline de streaming que para às 3h acumula atraso, e o sistema que depende dele (o antifraude, o agente que reserva estoque) passa a decidir no escuro. Quem roda streaming em produção precisa de gente de sobreaviso.
3. **Correção é mais difícil.** Reprocessar um dia de batch é rodar o job de novo. Corrigir um erro em streaming envolve eventos fora de ordem, duplicidade, estado acumulado e reprocessamento a partir de um ponto do log. Tudo isso tem solução, mas pede engenharia que o time de BI normalmente não tem.
4. **Mudança de esquema.** Uma coluna nova no sistema de origem quebra o consumidor em minutos, não no dia seguinte. Sem contratos de dados entre quem produz e quem consome, streaming apenas acelera a chegada do erro.

O argumento contrário também existe e deve ser ouvido: o batch tem custos escondidos, como decisões tomadas sobre dado velho e janelas noturnas que estouram. A Confluent, por exemplo, publica estimativas de que Kafka autogerenciado custa de 3 a 5 vezes mais que o serviço gerenciado quando se conta equipe e disponibilidade. É estimativa de quem vende o serviço gerenciado. A conta só fecha quando você a faz com a sua carga, como defendemos ao tratar de [FinOps de dados começando pelo modelo, não pela fatura](/blog/custo-data-warehouse-finops-de-dados.html).

> Streaming não é um pipeline mais rápido. É um sistema de produção a mais, com plantão próprio.

## Cinco perguntas antes de aprovar um pipeline de streaming

Usamos estas perguntas para decidir caso a caso. Se três ou mais respostas apontam para batch ou micro-batch, o streaming fica para depois.

1. **Quem age sobre o dado, e em quanto tempo?** Se a resposta é "o gerente, na reunião de segunda", é batch. Se é "o motor antifraude, antes de aprovar a compra", é streaming. Se ninguém sabe dizer, o requisito ainda não existe.
2. **Quanto custa cada minuto de atraso?** Estime em reais: venda perdida, fraude aprovada, estoque vendido duas vezes. Se o número não aparece, o ganho também não vai aparecer.
3. **O dado de origem já é um evento?** Sistemas que publicam eventos (pagamento, clique, leitura de sensor) combinam com streaming. Sistemas que só atualizam registro num banco exigem captura de mudanças antes, e às vezes a [replicação nativa do zero-ETL](/blog/zero-etl-mito-ou-realidade.html) entrega o frescor necessário sem pipeline de streaming próprio.
4. **Quem atende o incidente fora do horário?** Se não há nome para essa resposta, o pipeline vai rodar sem dono. Defina o plantão antes do primeiro evento.
5. **O micro-batch já foi testado?** Antes de montar Kafka e Flink, rode o mesmo caso com atualização incremental a cada cinco minutos no warehouse que a empresa já opera. Em muitos projetos, a diferença percebida pelo usuário é nula e a diferença na conta é grande.

## Onde começar quando o caso é real

Quando as respostas apontam para streaming, o caminho de menor risco é estreito: um caso de uso, um fluxo de eventos, um consumidor com dono. Fraude e estoque são bons primeiros candidatos porque o valor de cada minuto é fácil de medir e o escopo de dados é pequeno.

O erro mais comum é o contrário: montar uma "plataforma de streaming" para a empresa inteira antes de existir o primeiro caso que se paga. A plataforma fica pronta, os times continuam consumindo do warehouse em lote, e o custo fixo segue correndo.

Para o resto dos dados, o caminho é melhorar o batch: atualizações incrementais, carimbo de atualização visível em todo painel e alertas quando a carga atrasa. Isso resolve a desconfiança, que costuma ser o pedido real escondido atrás de "tempo real".

A compra da Confluent pela IBM e a maturidade do streaming nas plataformas de dados tornam o tempo real mais acessível do que era há três anos. Isso não muda a pergunta de fundo. Muda só o preço de errar a resposta, que agora parece menor do que é.

## Perguntas que sempre voltam

Três dúvidas aparecem em quase toda conversa sobre dado em tempo real.

## Qual a diferença entre streaming e batch?

Batch processa dados em blocos, em horários definidos, como uma carga a cada hora ou a cada noite. Streaming processa cada evento assim que ele acontece, com latência de segundos ou menos, usando sistemas como Apache Kafka e Apache Flink. Entre os dois existe o micro-batch, que processa pequenos blocos a cada poucos minutos e atende a maior parte das necessidades operacionais.

## Quando vale a pena investir em dado em tempo real?

Vale quando alguém, pessoa ou agente, age sobre o dado mais rápido do que o próximo ciclo de batch entregaria, e cada minuto de atraso tem custo mensurável. Fraude, preço dinâmico, reserva de estoque e ações automáticas de agentes são os casos típicos. Relatórios gerenciais, fechamento financeiro e análises de tendência quase nunca justificam o custo.

## Micro-batch substitui streaming?

Substitui na maioria dos casos operacionais, em que uma atualização a cada 5 a 15 minutos é indistinguível de tempo real para quem usa o dado. Não substitui quando a decisão precisa acontecer em segundos, como bloquear uma transação suspeita antes de aprová-la. A recomendação prática é testar o micro-batch no warehouse atual antes de montar infraestrutura de streaming.
