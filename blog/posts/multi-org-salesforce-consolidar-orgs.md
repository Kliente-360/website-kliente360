---
title: "Multi-org no Salesforce: consolidar as orgs ou governar a separação"
slug: "multi-org-salesforce-consolidar-orgs"
pillar: "sf"
date: "2026-12-08"
readMinutes: 7
excerpt: "Uma org Salesforce ou várias? Quando consolidar compensa, quando a separação é legítima e por que Data 360 e Agentforce mudaram a conta do multi-org."
tldr: "Multi-org no Salesforce é a operação de duas ou mais orgs de produção na mesma empresa, quase sempre herdada de aquisições, expansão internacional ou unidades de negócio autônomas. Consolidar só compensa quando as unidades vendem para o mesmo cliente ou dividem processo; separação regulatória, residência de dados ou independência real de negócio justificam manter orgs separadas, desde que governadas. Data 360 e Agentforce mudaram a conta: a org que hospeda o Data 360 vira o centro de dados e de créditos, e a decisão de org passou a ser decisão de arquitetura de IA."
keywords: ["multi-org Salesforce", "consolidação de orgs Salesforce", "estratégia de org Salesforce", "Data Cloud One", "Data 360 home org", "fusão de orgs Salesforce"]
---

**Multi-org no Salesforce** quase nunca é uma escolha. É o que sobra de uma aquisição que nunca foi integrada, de uma filial que comprou CRM por conta própria ou de uma unidade de negócio que preferiu não esperar a fila da matriz. Segundo o guia de decisão de provisionamento do Data 360 publicado pela Salesforce Architects, cerca de 19 mil clientes Salesforce já operavam mais de uma org em fevereiro de 2024. O número só cresceu com a onda de fusões que veio depois.

A pergunta que chega à diretoria costuma ser binária: consolidamos ou não? Ela está mal formulada. Consolidar todas as orgs é caro e, em vários casos, errado. Manter tudo separado sem governança é a forma mais lenta de perder a visão de cliente. A decisão real é outra: **quais orgs precisam conversar, sobre qual dado, e com que grau de padronização**.

## Por que o multi-org voltou para a pauta em 2026

Durante anos, ter várias orgs era um problema de relatório. O financeiro sofria para consolidar pipeline, alguém montava uma planilha mensal e a vida seguia. Dois movimentos de produto mudaram o peso dessa conta.

O primeiro é o **Data 360** (o antigo Data Cloud). Pela arquitetura Data Cloud One, uma org é a *home org*: hospeda a instância, faz ingestão, harmonização, resolução de identidade e governança. As demais se conectam como *companion orgs*. A documentação da Salesforce é explícita: companion orgs não ingerem nem unificam dado, não criam data streams nem configuram conectores. Elas consomem o que a home org compartilha, e todo o uso delas sai do saldo de créditos da home org.

O segundo é o **Agentforce**. Agente que responde cliente precisa do histórico inteiro do cliente. Se o pedido está numa org e o chamado está em outra, o agente decide com metade do contexto. O guia da Salesforce recomenda minimizar o número de orgs com Data 360 justamente porque IA corporativa depende de dado amplo e unificado.

> No multi-org, escolher a home org do Data 360 é escolher onde mora a verdade sobre o cliente.

Há também um efeito colateral de mercado. Ferramentas como o Multi-Org Agent da Sweep, lançado em fevereiro de 2026, prometem mapear dependências e automações entre orgs em dias. O diagnóstico ficou mais barato. A decisão continua sendo de negócio.

## Quando consolidar as orgs compensa

Consolidar orgs Salesforce é um projeto de redesenho de processo com migração de dado no meio, não uma cópia de metadado. Na nossa leitura, ele se paga quando pelo menos dois destes sinais aparecem juntos:

1. **As unidades vendem para o mesmo cliente.** Se a mesma conta aparece em três orgs com três donos, o problema não é técnico. É comercial, e piora a cada campanha que bate duas vezes na mesma pessoa.
2. **O processo é o mesmo com nomes diferentes.** Etapas de oportunidade, regras de desconto e SLA de atendimento divergem por costume, não por necessidade. Padronizar custa menos do que manter integração entre elas.
3. **A conta de administração dobrou.** Cada org tem [seu próprio ciclo de release](/blog/release-updates-salesforce-retiradas-2027.html), suas sandboxes, seus pacotes gerenciados e seu time. Duas orgs com regras parecidas significam duas filas de mudança e duas superfícies de ataque.
4. **A aquisição já é operação, não ativo financeiro.** Enquanto a empresa comprada opera de forma independente, mantê-la separada é razoável. Quando os times comerciais se fundem, a org precisa acompanhar.

O risco está na ordem. Fundir orgs sem reconciliar o modelo de dados primeiro transporta duplicidade, campos homônimos com significados diferentes e automações que disparam em cascata. É a mesma raiz da [dívida técnica de automação sobreposta no Salesforce](/blog/divida-tecnica-salesforce-automacao.html), só que multiplicada pelo número de orgs.

Pela nossa experiência com empresas de médio porte, uma consolidação de duas orgs com processo parecido leva de 4 a 9 meses. A faixa é estimativa nossa, e o que a estica quase sempre é a limpeza de dado e o acordo entre áreas, não a ferramenta de migração.

## Quando manter orgs separadas é a decisão certa

Separação legítima existe, e consolidar por estética de arquitetura é um erro tão caro quanto o oposto. Três situações justificam manter orgs distintas:

- **Exigência regulatória ou de residência de dados.** Operação financeira regulada, saúde ou dados que precisam ficar em uma região específica. Vale lembrar que, no Data Cloud One, a região da home org define onde a instância do Data 360 mora, e o dado das companion orgs que entra no Data 360 passa a residir nessa região.
- **Unidades de negócio realmente independentes.** Clientes diferentes, produtos diferentes, sem venda cruzada prevista. Forçar uma org única cria um modelo de compartilhamento complexo para proteger dados que ninguém queria cruzar.
- **Ritmo de aquisição acelerado.** Quem compra duas empresas por ano não consegue fundir org em série. Aqui o padrão mais sensato é integrar dado primeiro e decidir a fusão de processo depois.

O ponto é que separação não dispensa governança. Orgs separadas por desenho precisam de catálogo comum de produtos, uma definição única de cliente e padrões de segurança iguais. Sem isso, a separação vira deriva.

> Separar orgs é decisão de negócio. Deixar cada org evoluir sem regra comum é só falta de decisão.

## Seis passos para decidir a estratégia de org

A sequência que recomendamos para chegar a uma decisão defensável, consolidando ou não:

1. **Inventarie orgs, donos e custo.** Para cada org: unidade de negócio, número de usuários, edição, pacotes, integrações e custo anual de licença mais administração. Muita empresa descobre aqui uma org esquecida com dado de cliente e acesso aberto.
2. **Mapeie a sobreposição de clientes.** Cruze contas e contatos entre orgs. Se a sobreposição for de 5%, a urgência é baixa. Se for de 40%, a fragmentação já custa receita.
3. **Classifique cada org em três destinos.** Consolidar, conectar com governança ou manter isolada. A maioria das empresas termina com uma combinação, não com um único destino.
4. **Escolha a home org do Data 360 antes de qualquer fusão.** A recomendação da Salesforce é usar a org de produção onde a maior parte do negócio roda; org dedicada só quando governança ou compliance exigem. Converter uma home org em companion depois pode levar meses e envolve risco de perda de dado.
5. **Defina a identidade do cliente.** Decida qual regra resolve "este é o mesmo cliente" entre orgs. A diferença entre resolução de identidade e golden record, que explicamos no post sobre [MDM no Salesforce e a compra da Informatica](/blog/informatica-mdm-salesforce-data-cloud.html), pesa aqui.
6. **Orce créditos, não só licenças.** Como o uso das companion orgs consome créditos da home org, o orçamento de Data 360 precisa refletir a soma das orgs. O [novo modelo de créditos do Data Cloud em 2026](/blog/data-cloud-pricing-creditos-2026.html) ajuda a projetar essa conta.

## A org certa é a que a IA consegue enxergar

O critério de 2015 para decidir estratégia de org era custo de administração. O de 2026 inclui uma pergunta nova: o agente que vai atender este cliente enxerga tudo o que a empresa sabe sobre ele? Se a resposta depende de qual org recebeu o chamado, a arquitetura está decidindo pelo negócio.

Consolidar tudo não é a resposta padrão, e manter tudo como está também não. O caminho que funciona é tratar o multi-org como desenho intencional: poucas orgs, cada uma com motivo para existir, um centro de dados definido e regras comuns de cliente, catálogo e segurança.

## Perguntas que sempre voltam

As dúvidas que mais aparecem quando a diretoria coloca a estratégia de orgs Salesforce na mesa.

## Vale a pena consolidar várias orgs Salesforce em uma só?

Vale quando as unidades vendem para o mesmo cliente, compartilham processo ou já operam como um único time comercial. Quando há exigência regulatória, residência de dados ou negócios realmente independentes, manter orgs separadas e governadas costuma custar menos do que uma fusão forçada.

## O que é home org e companion org no Data 360?

A home org é a org Salesforce que hospeda a instância do Data 360 e concentra ingestão, harmonização, resolução de identidade e governança. Companion orgs se conectam a ela pela arquitetura Data Cloud One, usam os dados compartilhados em segmentos, flows e Agentforce, mas não ingerem nem unificam dado, e o uso delas consome créditos da home org.

## Quanto tempo leva uma fusão de orgs Salesforce?

Pela nossa experiência, a consolidação de duas orgs com processos parecidos leva de 4 a 9 meses, e projetos com processos divergentes ou muitas aquisições levam mais. O prazo é dominado pela reconciliação do modelo de dados, pela deduplicação de clientes e pelo acordo entre áreas, não pela migração técnica de metadado.
