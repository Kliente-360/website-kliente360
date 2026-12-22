---
title: "Reforma tributária no BI: a série de receita quebra em janeiro de 2027"
slug: "reforma-tributaria-serie-historica-receita"
pillar: "data"
date: "2026-12-22"
readMinutes: 7
excerpt: "PIS e Cofins saem de dentro do preço e a CBS entra por fora. Sem ajuste no modelo de dados, a receita de 2027 não se compara com a de 2026."
tldr: "A reforma tributária quebra a série histórica de receita porque, em 1º de janeiro de 2027, PIS e Cofins, embutidos no preço, dão lugar à CBS, cobrada por fora. A mesma venda pode aparecer no BI com queda de 9,25%, alta de 0,3% ou variação zero, conforme o campo que o relatório soma. A correção é eleger a receita líquida de tributos como métrica comparável, guardar cada tributo por item e com data de vigência, e publicar uma ponte entre os dois regimes. A estrutura precisa durar até 2033, porque as alíquotas mudam várias vezes no caminho."
keywords: ["reforma tributária BI", "CBS 2027", "receita líquida", "série histórica de receita", "PIS e Cofins", "modelagem de dados fiscais"]
---

**A reforma tributária** chega ao relatório de receita antes de chegar a qualquer outro painel da empresa. Em 1º de janeiro de 2027, o PIS e a Cofins deixam de existir e a CBS passa a ser cobrada. Os tributos antigos estavam embutidos no preço; o novo é somado por fora e aparece separado na nota. O faturamento que o BI soma todo mês muda de composição de um dia para o outro, mesmo que a operação venda exatamente o mesmo.

A conta é direta. Numa empresa que fatura R$ 10 milhões por mês com PIS e Cofins de 9,25% embutidos e mantém o valor líquido das vendas, o campo de valor sem tributo passa a mostrar R$ 9,075 milhões. São R$ 925 mil que somem do gráfico sem nenhum cliente perdido, e alguém vai ter de explicar isso na primeira reunião de resultado do ano.

## O que muda na receita em 1º de janeiro de 2027

A [cartilha da Receita Federal sobre a CBS](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/arquivo/cartilha-cbs-perguntas-e-respostas/), publicada neste mês, resume a virada. O PIS e a Cofins são extintos, e o IPI vai a zero para quase todos os produtos. A alíquota-padrão da CBS em 2027 é de 10,4%: o Senado fixou a referência em 10,5%, e a lei desconta 0,1 ponto para abrir espaço ao IBS, que começa em 0,1%. ICMS e ISS continuam como estão até 2028.

Para quem cuida de dados, a alíquota importa menos do que o lugar onde o tributo aparece. **Tributo por dentro** faz parte do próprio preço: em R$ 100 de venda, uma parcela já é imposto. **Tributo por fora** é somado ao preço: um serviço de R$ 100 gera uma nota de R$ 110,50 com CBS e IBS.

A contabilidade acompanha essa diferença. A [Orientação Técnica nº 1/2026 do Conselho Federal de Contabilidade](https://www.reformatributaria.com/wp-content/uploads/2026/07/CFC_Orientacao_Tecnica-1.pdf), que não é vinculante, diz que IBS e CBS não transitam pela conta de receita e vão direto para o passivo. O PIS e a Cofins faziam o caminho oposto: entravam na receita bruta e saíam como dedução. A linha "receita bruta" continua com o mesmo nome e passa a medir outra coisa.

## A mesma venda conta três histórias diferentes

Considere uma empresa no regime não cumulativo que vendia por R$ 100, com PIS e Cofins de 9,25% por dentro. Descontados os dois tributos, ficavam R$ 90,75. Em 2027 ela decide manter exatamente esse valor líquido. O exemplo deixa ICMS e ISS de fora para isolar o efeito.

1. **Relatório que soma o valor total da nota.** Passa de R$ 100 para R$ 100,28, porque R$ 90,75 mais 10,5% de CBS e IBS dão esse total. A receita parece crescer 0,3%.
2. **Relatório que soma o valor sem tributo por fora.** Passa de R$ 100 para R$ 90,75. A receita parece cair 9,25%.
3. **Relatório que soma a receita líquida de tributos.** Fica em R$ 90,75 nos dois anos. A variação é zero, e é a única das três que descreve o que aconteceu com o negócio.

> Quando o imposto muda de lugar, a receita muda de número sem que a empresa venda nada diferente.

A margem sofre a mesma distorção. Se o custo dessa venda é de R$ 60, o lucro bruto é de R$ 30,75 nos dois anos. Dividido pela receita bruta antiga, dá 30,8%. Dividido pelo valor sem tributo de 2027, dá 33,9%. Um painel que calcula margem sobre receita bruta vai mostrar três pontos de melhora que ninguém conquistou.

Há ainda o caso em que o preço muda de verdade. Se a empresa mantém a tabela de R$ 100 e soma CBS e IBS por cima, o cliente passa a pagar R$ 110,50 e a receita líquida sobe 10,2%. Isso é aumento de preço, e o relatório precisa conseguir separá-lo do efeito tributário. O percentual também varia com o regime: no cumulativo, com 3,65% embutidos, a queda aparente no segundo relatório é de 3,65%.

## Onde o número antigo está escondido na plataforma

O risco maior está em constantes que alguém escreveu anos atrás e ninguém documentou. Um `* 0.9075` numa transformação SQL, uma medida de Power BI que desconta 9,25%, um campo calculado no Tableau, uma planilha de comissão. Todos continuam rodando em janeiro sem erro nenhum, e todos passam a descontar um tributo extinto.

O segundo ponto é a origem do valor. O CRM costuma registrar a oportunidade pelo valor negociado, o ERP pelo valor da nota, e cada integração escolheu um dos dois. Enquanto o imposto ficava dentro do preço, a diferença era tolerável. Com a CBS por fora, [a integração entre Salesforce e ERP](/blog/integracao-salesforce-erp.html) precisa declarar se o valor trafega com ou sem tributo, senão o funil e o faturamento deixam de fechar.

O terceiro é tudo o que aprende com o histórico. Previsão de vendas, alerta de anomalia, segmentação por ticket médio e modelo de churn que usa queda de gasto tratam o degrau de janeiro como comportamento do cliente. O modelo não sabe que a lei mudou, a menos que o dado diga.

Por fim, 2026 pede cuidado próprio. As notas deste ano já trazem CBS de 0,9% e IBS de 0,1%, sem cobrança para quem cumpre as obrigações acessórias. São valores de teste. Descontá-los da receita de 2026 no BI, sem combinar com a contabilidade, cria uma segunda distorção no ano que serve de base de comparação.

## Seis passos para manter a série comparável

A ordem importa, porque os dois primeiros ficam mais difíceis depois que o ano vira.

1. **Congele 2026 com a definição antiga.** Guarde uma cópia do fechamento com as regras vigentes, para que o número já reportado possa ser reproduzido depois.
2. **Procure as constantes.** Busque 9,25, 3,65, 0,9075 e 0,9635 em SQL, dbt, medidas de BI e planilhas. Cada ocorrência vira um item com dono.
3. **Eleja a receita líquida de tributos como métrica comparável.** Ela atravessa a virada sem degrau artificial. Registre a fórmula na [camada semântica, com nome, dono e cálculo únicos](/blog/camada-semantica-agente-pergunta-certa.html), e renomeie as demais: "valor total da nota" e "receita bruta (regime até 2026)" evitam que alguém some as duas.
4. **Guarde cada tributo por item de nota.** PIS, Cofins, ICMS, ISS, IPI, CBS e IBS em registros próprios, com base, alíquota e valor lidos do documento fiscal. Recalcular pela alíquota-padrão falha, porque há itens com alíquota zero e outros com redução de 60%.
5. **Trate a regra tributária como dimensão com vigência.** Data de início, data de fim, regime e classificação. É o uso clássico de [histórico em modelagem dimensional](/blog/modelagem-dimensional-2026.html), e evita editar código a cada mudança de alíquota.
6. **Publique a ponte.** Durante 2027, todo comparativo anual deve abrir a variação em volume, preço, mix e efeito tributário. O quarto componente é o que impede a discussão errada na reunião.

Metas, comissões e contratos com gatilho de faturamento merecem a mesma revisão. Uma meta de crescimento de 10% sobre receita bruta, definida em 2026, pode ficar quase inalcançável ou se cumprir sozinha, dependendo do campo que o painel soma e da decisão de preço.

## Por que o ajuste precisa durar até 2033

Janeiro de 2027 é a primeira quebra de uma sequência. O Senado revê a alíquota de referência da CBS todo ano até 2033. De 2029 a 2032, ICMS e ISS caem para 90%, 80%, 70% e 60% das alíquotas atuais enquanto o IBS sobe, e em 2033 os dois deixam de existir. Cada passo desloca mais uma parcela do preço de dentro para fora.

Há também regra em disputa. O Espírito Santo concluiu, no [Parecer Normativo nº 770, de novembro de 2026](https://www.legisweb.com.br/legislacao/?id=504840), que CBS e IBS entram na base do ICMS a partir de 2027. São Paulo respondeu na mesma linha, e [parte dos tributaristas contesta](https://conjur.com.br/2026-set-09/inclusao-de-ibs-cbs-na-base-do-icms-e-limites-da-interpretacao-fiscal/) por falta de previsão em lei complementar. O time de dados não decide essa questão, mas precisa de um modelo que aceite as duas respostas sem reescrever o pipeline.

Quem corrigir só a constante vai repetir o trabalho em 2029 e em cada ano seguinte. Nossa estimativa, para uma empresa de médio porte com o modelo de vendas centralizado, é de três a seis semanas para fazer os seis passos uma vez. A política contábil e o enquadramento fiscal são definidos com o contador; cabe ao time de dados garantir que a definição escolhida seja a mesma em todos os relatórios.

## Perguntas que sempre voltam

Três dúvidas aparecem em quase toda conversa sobre reforma tributária e relatórios de receita.

## A receita da empresa cai em 2027 por causa da CBS?

A receita líquida não cai por causa da troca em si. O que pode cair é o número exibido em relatórios de receita bruta, porque o PIS e a Cofins deixam de estar embutidos no preço e a CBS não entra na receita. Se a empresa mantém o valor líquido da venda, a receita líquida de tributos fica igual.

O resultado real depende da decisão de preço, dos créditos aproveitados nas compras e do regime tributário. Esses três efeitos devem aparecer separados no comparativo.

## Qual métrica usar para comparar 2026 com 2027?

A receita líquida de tributos sobre a venda é a métrica mais segura para comparar os dois anos. Ela exclui PIS e Cofins em 2026 e exclui CBS e IBS em 2027, então mede o que ficou com a empresa nos dois regimes.

Receita bruta e valor total da nota continuam úteis para conciliação, desde que apareçam com nome próprio e sem comparação direta entre os anos.

## Preciso recalcular o histórico de receita pelas regras novas?

Não é necessário reescrever o histórico. O caminho recomendado é preservar os valores reportados até 2026, acrescentar a receita líquida como métrica paralela para os anos anteriores e publicar a ponte entre as duas. Reescrever o passado com a alíquota da CBS cria uma receita que nunca existiu e impede a conciliação com a contabilidade.
