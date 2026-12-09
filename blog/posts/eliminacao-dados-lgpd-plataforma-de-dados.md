---
title: "Eliminação de dados na LGPD: o DELETE não tira o dado da plataforma"
slug: "eliminacao-dados-lgpd-plataforma-de-dados"
pillar: "data"
date: "2026-12-09"
readMinutes: 7
excerpt: "O DELETE marca a linha, mas o dado segue em snapshots, time travel e cópias. Como atender pedido de eliminação da LGPD na plataforma de dados."
tldr: "Eliminar dado pessoal numa plataforma de dados moderna exige três etapas: apagar a linha, expurgar as versões antigas que o table format e o warehouse guardam, e alcançar as cópias fora da tabela principal. Delta Lake, Apache Iceberg, Snowflake e BigQuery mantêm o dado apagado por dias, em time travel, snapshots e fail-safe, e o DELETE sozinho não resolve. Com direitos dos titulares em primeiro lugar no mapa de fiscalização da ANPD para 2026–2027, a eliminação precisa virar rotina de pipeline com prazo medido, não ticket manual."
keywords: ["eliminação de dados LGPD", "direito de eliminação", "dados pessoais no data lake", "time travel", "Delta Lake VACUUM", "crypto-shredding"]
---

**Eliminação de dados pessoais** é o direito da LGPD que parece o mais simples de atender e é o mais difícil de provar. O titular pede, o jurídico encaminha, alguém roda um `DELETE` no CRM e no warehouse, e o ticket é fechado. Só que a plataforma de dados moderna foi desenhada justamente para não perder nada: guarda versões, permite voltar no tempo, replica para recuperação de desastre. O dado apagado continua lá, por dias ou semanas, em lugares que o `DELETE` não alcança.

Isso deixou de ser detalhe técnico. A ANPD aprovou em dezembro de 2025 o Mapa de Temas Prioritários de fiscalização para 2026–2027, e **direitos dos titulares** aparecem em primeiro lugar, com 40 ações previstas. Como já mostramos ao tratar de [como a ANPD fiscaliza mesmo sem lei nova](/blog/anpd-fiscalizacao-ia-brasil.html), a agência não precisa de regulamento novo para cobrar o que a LGPD já diz.

## O que a LGPD pede, e o que ela não diz

O artigo 18 da LGPD dá ao titular o direito de pedir a eliminação dos dados tratados com base no consentimento. O artigo 16 diz que, terminado o tratamento, os dados devem ser eliminados, com exceções: cumprimento de obrigação legal ou regulatória, estudo por órgão de pesquisa, transferência a terceiro nos termos da lei e uso exclusivo do controlador com o dado anonimizado.

Duas consequências práticas saem daí. A primeira é que nem todo pedido vira exclusão. Nota fiscal, contrato e registro exigido por regulador ficam, e o que se faz é bloquear o uso para outras finalidades. A segunda é que a lei não fixa prazo para a eliminação. O artigo 19 dá 15 dias para a resposta completa a pedidos de acesso, e o regulamento específico de direitos dos titulares segue na agenda regulatória da ANPD. Enquanto ele não sai, prazo razoável e capacidade de comprovar são o que conta numa fiscalização.

É aqui que o problema muda de dono. O DPO decide **o que** eliminar. Quem responde **como** e **até quando** é o time de dados, e a maioria dos times nunca mediu quanto tempo o dado apagado sobrevive na própria plataforma.

## Por que o DELETE não apaga o dado

**Eliminação lógica** é marcar o registro como removido; **eliminação física** é remover os bytes do armazenamento. Plataformas de dados modernas fazem a primeira na hora e adiam a segunda de propósito, porque versões antigas servem para auditoria, recuperação e consultas reprodutíveis.

O comportamento padrão das principais plataformas:

1. **Delta Lake (Databricks).** Com *deletion vectors* ativos, o `DELETE` só marca as linhas como removidas; os arquivos originais continuam no storage. A documentação da Databricks orienta rodar `REORG TABLE ... APPLY (PURGE)` e depois `VACUUM`. Por padrão, arquivos removidos ficam disponíveis para time travel por 7 dias, e o histórico da tabela é mantido por 30 dias.
2. **Apache Iceberg.** Em tabelas *merge-on-read*, o delete grava arquivos de exclusão ao lado dos dados. O dado só sai quando os arquivos são reescritos (compactação) e os snapshots antigos expiram. O padrão de expiração é de 5 dias, e arquivos órfãos pedem limpeza à parte. Como escrevemos sobre [o Iceberg ter vencido a disputa de table format](/blog/apache-iceberg-table-format-lakehouse.html), a operação do formato é responsabilidade de quem roda o lakehouse.
3. **Snowflake.** Tabelas permanentes têm Time Travel de 1 dia por padrão (até 90 dias na edição Enterprise) e, depois dele, 7 dias de *Fail-safe*, período em que só a própria Snowflake recupera o dado. O cliente não consegue encurtar o Fail-safe de uma tabela permanente.
4. **BigQuery.** A janela de time travel é configurável entre 2 e 7 dias (7 por padrão), seguida de 7 dias de fail-safe.

> Na plataforma de dados moderna, apagar é instantâneo. Esquecer só acontece quando alguém configura o expurgo.

Somando as janelas, um registro apagado numa tabela Snowflake com 90 dias de Time Travel pode sobreviver por 97 dias. Numa tabela Delta sem `VACUUM` agendado, não há prazo nenhum: ele fica até alguém lembrar de limpar.

## As cópias que ninguém inventariou

A tabela principal é a parte fácil. O dado pessoal que entra na plataforma se espalha por camadas que raramente aparecem no mapeamento de dados do DPO:

- **Camada bruta.** Arquivos JSON ou CSV que a ingestão deposita no storage antes da primeira transformação, muitas vezes guardados "para reprocessar".
- **Filas e logs de eventos.** Tópicos de Kafka retêm mensagens por 7 dias no padrão, e há times que configuram retenção infinita.
- **Extratos de BI.** Extratos do Tableau e datasets importados do Power BI são cópias que só mudam no próximo refresh, e às vezes nunca.
- **Ambientes de desenvolvimento.** Cópias de produção usadas para teste, com o mesmo dado pessoal e menos controle.
- **Embeddings e bases vetoriais.** Trechos de atendimento vetorizados para RAG carregam nome, CPF e contexto do cliente.
- **Exportações avulsas.** A planilha que alguém baixou para uma análise de churn e salvou no drive do time.

Databricks diz isso na própria documentação: apagar um registro do Delta Lake não o remove de fontes externas como filas, arquivos e bancos. A eliminação precisa seguir a linhagem do dado, não o nome da tabela.

## Como transformar eliminação em rotina de pipeline

O padrão que funciona trata o pedido do titular como um evento de dados, com o mesmo rigor de qualquer outra carga. Defendemos a lógica geral ao falar de [governança de dados como código](/blog/governanca-dados-como-codigo.html); aplicada à eliminação, ela vira sete passos:

1. **Registrar o pedido numa tabela de controle.** Identificador do titular, data do pedido, base legal avaliada pelo DPO, decisão (eliminar, bloquear ou anonimizar) e prazo-alvo.
2. **Resolver a identidade em todas as chaves.** O mesmo cliente aparece com CPF no ERP, e-mail no CRM e ID de dispositivo no analytics. Sem uma tabela de identidade, o pedido apaga um terço do titular.
3. **Propagar pela linhagem.** O catálogo ou o grafo de dependências do dbt diz quais tabelas, extratos e índices derivam da origem. Cada destino recebe a exclusão.
4. **Expurgar versões no mesmo job.** `REORG` e `VACUUM` no Delta, compactação e expiração de snapshots no Iceberg. As janelas de time travel das tabelas com dado pessoal devem ser as menores que a operação tolera.
5. **Separar o dado pessoal desde o desenho.** Tabelas com dado pessoal identificável ficam isoladas, com retenção curta; o restante usa chave pseudônima. Isso reduz o raio de cada eliminação.
6. **Usar crypto-shredding onde apagar é impossível.** Em backups imutáveis e logs que não podem ser reescritos, cifrar o dado pessoal com uma chave por titular e destruir a chave no pedido. Se isso equivale a eliminação no seu caso, é decisão do DPO; tecnicamente, é o padrão que escala.
7. **Medir e guardar a evidência.** O job grava o que apagou, onde e quando. O indicador é o tempo entre o pedido e o fim da última janela de retenção, por titular.

> Se a eliminação depende de alguém lembrar de rodar um script, ela não existe. Existe uma intenção de eliminar.

## O prazo que o time de dados consegue prometer

A pergunta que o jurídico deveria fazer ao time de dados é direta: quantos dias, no pior caso, entre o pedido e o último byte apagado? Em plataformas que nunca passaram por esse exercício, a resposta honesta costuma ser "não sabemos". Nossa estimativa, a partir dos ambientes que avaliamos: quando alguém mede pela primeira vez, a soma de time travel, fail-safe, camada bruta e cópias fora do inventário passa com folga de 30 dias.

Com a rotina acima, o prazo passa a ser uma configuração. Dá para prometer, por exemplo, 15 dias corridos com evidência, e defender esse número numa fiscalização. O custo é engenharia de uma vez e disciplina de desenho daqui para frente, bem menor que reconstruir o inventário de cópias às pressas depois de uma notificação da ANPD.

## Perguntas que sempre voltam

Três dúvidas aparecem sempre que o assunto é eliminação de dados na plataforma.

## Qual o prazo da LGPD para eliminar dados pessoais?

A LGPD não fixa prazo específico para a eliminação. O artigo 19 dá 15 dias para respostas completas a pedidos de acesso, e o regulamento de direitos dos titulares ainda está na agenda regulatória da ANPD. Na prática, o que se defende numa fiscalização é um prazo razoável, definido em política, cumprido e comprovado com registro.

## O DELETE no data lake atende ao direito de eliminação?

Sozinho, não. Delta Lake, Apache Iceberg, Snowflake e BigQuery mantêm o dado apagado acessível por dias em time travel, snapshots ou fail-safe. Para eliminação física, o job precisa expurgar versões antigas, com `REORG` e `VACUUM` no Delta ou expiração de snapshots no Iceberg, e alcançar as cópias fora da tabela principal.

## Quando posso manter um dado mesmo após o pedido de eliminação?

Quando há base para conservação prevista no artigo 16 da LGPD, como cumprimento de obrigação legal ou regulatória. Nesse caso, o dado fica, mas bloqueado para outras finalidades, e a decisão é registrada pelo DPO. O pedido de eliminação também alcança, em regra, só os dados tratados com base no consentimento.
