---
title: "Agentes de código na empresa: mais código não virou mais entrega"
slug: "agentes-de-codigo-gargalo-revisao"
pillar: "ai"
date: "2026-12-15"
readMinutes: 8
excerpt: "Agentes de código elevam em 30% o volume de código, mas a entrega não acompanha. O gargalo passou para a revisão, e é lá que o ganho se mede."
tldr: "Agentes de código são assistentes de IA que escrevem, testam e alteram software a partir de uma tarefa descrita em linguagem natural, e em 2026 aumentam o volume de código sem aumentar, na mesma proporção, o software entregue. Um estudo de Harvard com 718 empresas mediu 30% mais linhas de código e 23% mais pull requests, sem mudança significativa em tarefas concluídas, porque o tempo até o merge subiu 49%. O ganho real depende de medir entrega e estabilidade em vez de volume e de redesenhar a revisão de código, que virou o recurso escasso."
keywords: ["agentes de código", "produtividade de desenvolvimento com IA", "revisão de código", "métricas DORA", "AI coding agents", "Agentforce Vibes"]
---

**Agentes de código** viraram a ferramenta de IA mais adotada dentro das áreas de tecnologia, e a mais difícil de justificar no orçamento. O desenvolvedor descreve a tarefa, o agente lê o repositório, escreve a mudança, roda os testes e abre o pull request. A sensação de quem usa é de velocidade. O número que chega à diretoria, porém, costuma ser o errado: linhas de código, quantidade de pull requests, percentual de código "escrito pela IA".

Os dados que saíram ao longo de 2026 mostram por que esse número engana. O código aumenta. A entrega, nem sempre. Entre os dois existe uma etapa que quase nenhum plano de adoção considera: alguém precisa ler, entender e aprovar tudo o que o agente produz.

## O que os dados de 2026 mostram sobre agentes de código

O estudo mais amplo até agora é o working paper ["Artificial Intelligence in the Firm: Bottlenecks in Software Production"](https://fion.ac/jellyfish.pdf), de Fiona Chen e James Stratton, de Harvard, em versão de agosto de 2026. Os autores cruzaram cerca de 300 milhões de eventos de trabalho de 718 empresas, a partir da telemetria de engenharia da Jellyfish, e compararam o antes e o depois da adoção de agentes de código. Depois da adoção, as linhas de código subiram 30%, os commits 20% e os pull requests 23%. As tarefas e épicos concluídos no Jira, que o estudo usa como medida de software entregue, não tiveram mudança estatisticamente significativa.

O mesmo estudo mostra para onde foi a diferença. O tempo entre abrir um pull request e fazer o merge subiu 49% em média. A fração de pull requests que recebe pedido de alteração quase dobrou, e os comentários por pull request subiram 35%. É um estudo observacional, não um teste controlado de uma ferramenta específica, mas o padrão é claro: o código chegou mais rápido a uma fila que não cresceu junto.

A Okta publicou na *Communications of the ACM*, em outubro de 2026, [um retrato interno](https://www.okta.com/blog/industry-insights/ai-engineering-productivity-okta-study/) que ajuda a ler esses números. Com o GitHub Copilot, em 2024, pull requests, linhas de código e tempo de ciclo por engenheiro não mudaram de forma significativa. Com o Claude Code, numa análise preliminar de 2026 com 295 contribuidores do maior repositório da empresa, os pull requests mensais subiram 37%, o tempo de ciclo caiu 16% e as linhas de código subiram 90%, puxadas por código de teste (+115%). A própria Okta lembra que mais da metade do tempo dos engenheiros vai para comunicação, espera por decisões e dependências, processo e infraestrutura, e que nenhum agente acelera essa parte.

O [relatório DORA 2025 do Google](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), com quase 5.000 respondentes, chegou a uma conclusão compatível por outro caminho: a IA já melhora a vazão de entrega, mas continua associada a mais instabilidade, com mais mudanças que falham em produção e mais retrabalho.

## Por que mais código não vira mais entrega

Desenvolvimento de software é uma linha de produção com várias etapas: entender o problema, escrever a mudança, revisar, testar, integrar, colocar em produção, observar. Agentes de código aceleram muito uma etapa, a escrita. Quando só uma etapa acelera, o trabalho se acumula na seguinte. Na maioria das empresas, a seguinte é a revisão.

E a revisão ficou mais difícil, não só mais volumosa. O revisor agora lê código que ninguém do time escreveu linha a linha, em mudanças maiores, muitas vezes com testes gerados pelo mesmo agente que escreveu a lógica. Revisar exige entender a intenção, conferir o efeito colateral e decidir se aquilo deveria existir. É trabalho de julgamento, e é feito pelos mesmos engenheiros seniores que já eram o recurso escasso. Como discutimos ao tratar de como [o valor do trabalho migra da execução para o julgamento](/blog/ia-valor-trabalho-execucao-julgamento.html), a IA barateia produzir e encarece avaliar.

> Agente de código não elimina o gargalo do desenvolvimento. Ele o muda de lugar, da escrita para a revisão.

Há ainda um efeito de segunda ordem. Quando a fila de revisão cresce, a pressão para aprovar rápido cresce junto. O revisor passa a olhar o diff por cima, confiar nos testes verdes e aprovar. É a mesma fadiga que aparece em agentes de negócio quando [o humano no loop aprova tudo e, na prática, não aprova nada](/blog/humano-no-loop-agentes-ia-aprovacao.html). O resultado aparece meses depois, como a instabilidade que o DORA mede: mais incidentes, mais retrabalho, mais código que ninguém sabe explicar.

## O que medir no lugar de linhas de código

Se o objetivo é saber se os agentes de código estão pagando a conta, as métricas de volume precisam sair do painel principal. Elas medem atividade, e a atividade é justamente o que o agente infla. As métricas que respondem à pergunta do negócio são estas:

1. **Itens de valor entregues por período.** Funcionalidades, correções e histórias que chegaram a produção, contadas no sistema de gestão de trabalho, não no repositório. É a métrica que o estudo de Harvard mostrou parada.
2. **Lead time de ponta a ponta.** Do pedido aceito até a mudança em produção. Se o agente acelera a escrita e a fila de revisão absorve o ganho, o lead time denuncia.
3. **Tempo de espera em revisão.** Quanto tempo o pull request fica parado esperando alguém. É o indicador antecedente do gargalo e o primeiro a piorar.
4. **Taxa de falha de mudança.** Fração dos deploys que geram incidente, rollback ou correção urgente. Mede se a velocidade está sendo paga com estabilidade.
5. **Retrabalho em código recente.** Quanto do código alterado nas últimas semanas volta a ser alterado para corrigir. Código gerado e aprovado sem entendimento tende a voltar.
6. **Custo por item entregue.** Licenças, consumo de inferência e horas de engenharia, divididos pelos itens que chegaram a produção. É o número que se compara com o período anterior à adoção.

As quatro métricas DORA (frequência de deploy, lead time, taxa de falha e tempo de recuperação) cobrem boa parte dessa lista e já existem em muitas empresas. O que costuma faltar é a linha de base: medir antes de ligar os agentes, para que a comparação depois não dependa da percepção do time.

## Como adotar agentes de código sem entupir a revisão

A sequência que recomendamos parte do princípio de que a capacidade de revisão é o limite do sistema, e trata a adoção como mudança de processo, não como compra de licença.

1. **Meça a linha de base antes.** Três meses de lead time, tempo em revisão, taxa de falha e itens entregues. Sem isso, qualquer conclusão vira opinião.
2. **Limite o tamanho da mudança.** Pull request gerado por agente segue a mesma regra de tamanho que o humano, ou menor. Mudança grande demais para revisar em uma sessão volta para ser quebrada.
3. **Exija a intenção junto do código.** O pull request explica o que muda, por que e como foi testado, em texto que o autor humano assina. O desenvolvedor que acionou o agente responde pela mudança como se a tivesse escrito.
4. **Separe quem gera o teste de quem gera a lógica.** Teste escrito pelo mesmo agente na mesma tarefa tende a confirmar o que o código faz, não o que deveria fazer. Critérios de aceite vêm da especificação, não do diff.
5. **Automatize o que não exige julgamento.** Lint, análise estática, varredura de segredos e de dependências, cobertura mínima: tudo que uma máquina confere sozinha sai da carga do revisor humano antes de chegar a ele.
6. **Planeje a capacidade de revisão como recurso.** Se o volume de pull requests sobe 20% a 40%, a revisão precisa de tempo alocado, rodízio e regras de prioridade. Sem isso, o ganho da escrita vira fila.

Esses passos não reduzem o uso dos agentes. Reduzem a quantidade de código que chega à revisão sem condição de ser revisado.

## No Salesforce, o gargalo é a org, não o editor

O mesmo padrão vale para quem desenvolve em Salesforce, com uma agravante. A Salesforce lançou em outubro de 2025 o Agentforce Vibes, ambiente de desenvolvimento com agente que gera Apex, Lightning Web Components, testes e consultas SOQL a partir de linguagem natural. Gerar uma classe Apex ficou trivial. Entender como ela convive com os flows, triggers e regras de validação que já existem na org continua não sendo.

Numa org madura, o risco de uma mudança raramente está no código novo. Está na interação dele com automações que já se sobrepõem, o mesmo problema que tratamos ao mostrar que [a dívida técnica no Salesforce está na automação sobreposta](/blog/divida-tecnica-salesforce-automacao.html). Um agente que escreve Apex rápido numa org com três camadas de automação no mesmo objeto produz mais dessa dívida, mais rápido, se ninguém revisar com o mapa da org na cabeça.

Por isso, em projetos Salesforce, a revisão precisa olhar além do diff: ordem de execução, limites de governança da plataforma, cobertura de teste real e impacto em integrações. Agente de código ajuda muito a escrever. Quem conhece a org ainda é quem decide se aquilo entra.

A pergunta certa para a diretoria, portanto, não é quanto código a IA escreveu no trimestre. É quanto software chegou a produção, com que estabilidade e a que custo, comparado com antes. Empresas que medem isso descobrem onde o ganho ficou preso e conseguem soltá-lo. As que medem linhas de código descobrem só que estão produzindo mais coisa para revisar.

## Perguntas que sempre voltam

Dúvidas comuns de quem está avaliando ou já usa agentes de código na equipe de desenvolvimento.

## Agentes de código aumentam a produtividade dos desenvolvedores?

Aumentam a produção de código, mas não necessariamente a entrega de software. O estudo de Harvard com 718 empresas mediu 30% mais linhas de código e 23% mais pull requests após a adoção, sem mudança significativa em tarefas concluídas, porque o tempo até o merge subiu 49%. O ganho aparece na entrega quando a empresa redesenha a revisão de código e mede itens entregues, lead time e estabilidade.

## Como medir o retorno de ferramentas de IA para programação?

Medindo entrega e estabilidade contra uma linha de base anterior à adoção, e não volume de código. As métricas mais úteis são itens de valor entregues por período, lead time de ponta a ponta, tempo de espera em revisão, taxa de falha de mudança, retrabalho em código recente e custo por item entregue. Linhas de código e quantidade de pull requests medem atividade, que é justamente o que o agente infla.

## Por que a revisão de código virou o gargalo com agentes de IA?

Porque o agente acelera a escrita, mas a revisão continua dependendo de engenheiros experientes com tempo limitado. Os pull requests ficam mais numerosos e maiores, o revisor lê código que ninguém do time escreveu linha a linha, e a pressão da fila leva a aprovar sem entender. Sem planejar capacidade de revisão e automatizar as checagens mecânicas, o ganho da escrita vira fila e, depois, instabilidade em produção.
