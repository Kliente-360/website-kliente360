---
title: "Custo de ingestão de dados: a mesma tabela tem três preços diferentes"
slug: "custo-ingestao-de-dados-conectores"
pillar: "data"
date: "2026-12-30"
readMinutes: 7
excerpt: "O custo de ingestão de dados depende do que o conector mede: linha alterada, volume ou tempo de máquina. Veja a conta e como escolher por fonte."
tldr: "O custo de ingestão de dados depende da unidade que o conector cobra: linha distinta alterada no mês, volume movimentado ou tempo de computação. Uma tabela de 200 mil contatos pode custar cerca de US$ 10 ou US$ 401 por mês no mesmo fornecedor, conforme um job reescreva as linhas e o histórico esteja ligado. Desde 2026 a Fivetran cobra também exclusões, enquanto a Databricks oferece uma franquia diária gratuita em conectores gerenciados. A escolha deve ser feita por fonte, depois de medir quantas linhas mudam de verdade."
keywords: ["custo de ingestão de dados", "conectores de dados", "Fivetran MAR", "preço Airbyte", "Lakeflow Connect", "ELT gerenciado"]
---

O **custo de ingestão de dados** é o que a empresa paga para copiar CRM, ERP, mídia e bancos de aplicação para a plataforma de dados. Ele depende menos do tamanho da tabela do que da unidade que o conector mede. Há fornecedor que cobra por linha alterada, fornecedor que cobra por volume e fornecedor que cobra pelo tempo de máquina ligado.

A diferença aparece numa conta pequena. Uma tabela de 200 mil contatos, em que 10 mil mudam no mês, sai por cerca de US$ 10 num conector cobrado por linha. Se um job semanal reescreve um campo em todos os contatos e o histórico está ligado, a mesma tabela passa de US$ 400. Ninguém contratou nada novo entre uma fatura e outra.

## O que cada conector mede antes de cobrar

Três medidores dominam o mercado, e cada um premia um comportamento diferente. Conferimos as regras abaixo nas páginas oficiais dos fornecedores em 30 de dezembro de 2026.

1. **Linha ativa no mês.** A Fivetran cobra por MAR, sigla em inglês para linhas ativas mensais. [Cada linha distinta conta uma vez por mês](https://fivetran.com/docs/usage-based-pricing), mesmo que seja sincronizada trinta vezes. A carga inicial é gratuita, e linha relida sem alteração também.
2. **Volume movimentado.** A Airbyte, na versão em nuvem cobrada por volume, usa [6 créditos por milhão de linhas em APIs e 4 créditos por GB em bancos e arquivos](https://docs.airbyte.com/platform/cloud/managing-airbyte-cloud/manage-credits). Numa carga completa, toda linha lida é cobrada, tenha mudado ou não.
3. **Tempo de computação.** Databricks, Snowflake e Google cobram os conectores próprios pelo processamento. No BigQuery, os conectores pagos são medidos em slot-hora, com [teto estimado pelo Google de US$ 1,20 por hora de transferência](https://cloud.google.com/bigquery/pricing) na região de Iowa.

A frequência mostra bem o contraste. Passar uma tabela de sincronização diária para horária quase não altera a conta no primeiro medidor, porque a linha já foi contada. No terceiro, cada execução adicional ocupa máquina. A economia que funciona em um contrato pode não ter efeito nenhum no outro.

## A conta de uma tabela de 200 mil contatos

A Fivetran não publica uma tarifa única por milhão de linhas. Ela publica [quatro exemplos de preço mensal no plano Standard](https://www.fivetran.com/pricing), para empresas de até 200 funcionários. Os quatro se encaixam na mesma fórmula: US$ 5 fixos por conexão mais cerca de US$ 495 por milhão de linhas ativas, até o primeiro milhão. A fórmula é dedução nossa, e serve para estimar ordem de grandeza antes de pedir a proposta.

Aplicada a uma conexão que só carrega a tabela de contatos, ela dá três resultados:

1. **Só mudança real.** Dez mil contatos alterados no mês custam US$ 5 fixos mais US$ 4,95, ou US$ 9,95.
2. **Um job reescreve todos os contatos.** Uma rotina recalcula uma pontuação ou grava a data da última verificação em cada registro. São 200 mil linhas ativas, e a conta vai a US$ 104.
3. **O mesmo job, semanal, com histórico ligado.** No modo que guarda cada versão da linha, toda alteração conta. Quatro execuções geram 800 mil linhas ativas e US$ 401.

O segundo e o terceiro caso não trazem informação nova para a maioria dos relatórios. O conector registra corretamente que a linha mudou; ele não tem como saber que a mudança era irrelevante.

> A fatura de ingestão mede quanto a origem se mexe, e quase nunca quanto dado novo chegou.

O medidor de volume pune outro hábito. A mesma tabela, relida por inteiro todos os dias, soma 6 milhões de linhas no mês e consome 36 créditos na Airbyte. Lida de forma incremental, com 10 mil alterações, consome 0,06 crédito. O plano de entrada custa US$ 20 e inclui 5 créditos, então a carga completa sozinha já obriga a trocar de plano.

## O que mudou em 2026 e aparece na próxima renovação

A Fivetran alterou três regras, descritas na [página oficial de mudanças de preço](https://fivetran.com/docs/usage-based-pricing/pricing-updates/2026-pricing-updates). Exclusões passaram a contar como linha ativa paga, alterações repetidas no modo histórico também, e cada conexão padrão com até um milhão de linhas ativas pagas ganhou uma cobrança mínima, de US$ 5 no plano Standard.

Quem paga por mês sente isso desde 1º de janeiro de 2026. Nos contratos anuais assinados depois de 1º de março de 2025, a regra entra na renovação. Se o seu ainda não renovou, a fatura atual não serve de base para o próximo orçamento. Um expurgo de 500 mil registros antigos no CRM, por exemplo, custaria perto de US$ 253 naquele mês pela mesma fórmula.

No sentido contrário, as plataformas passaram a usar a ingestão como porta de entrada. Desde abril, a Databricks dá a cada workspace [100 DBUs gratuitos por dia para conectores gerenciados](https://databricks.com/blog/accelerate-business-insights-lakeflow-connect-now-free-tier) de aplicações e bancos. DBU é a unidade de processamento dela. A empresa estima que a franquia cobre até 100 milhões de registros diários, com variação conforme a carga.

É uma oferta boa para quem já opera ali, e pede a mesma leitura que fizemos sobre [o que o zero-ETL resolve e o que ele amarra](/blog/zero-etl-mito-ou-realidade.html): o conector gratuito grava só naquela plataforma. O preço de ingestão cai e o custo de sair dela sobe.

## Onde o preço por computação esconde o custo fixo

Cobrar por tempo de máquina parece mais simples, e costuma sair mais barato em tabela grande com muita alteração. O cuidado está no que fica ligado sem trabalhar.

No Openflow, da Snowflake, [o pool de gerenciamento continua rodando e cobrando](https://docs.snowflake.com/en/user-guide/data-integration/openflow/cost-spcs) mesmo sem nenhum conector ativo. Conectores de banco com captura de alterações ainda usam um warehouse, e o carregamento é cobrado à parte. Na Databricks, os conectores de banco dependem de um gateway em computação clássica, com cobrança própria. A página de preços não esclarece se a franquia diária cobre esse gateway, e vale perguntar por escrito.

Uma estrutura sempre ligada custa o mesmo para dez tabelas movimentadas ou para trezentas paradas. Com poucas fontes pequenas, o preço por linha tende a ganhar. Com um banco transacional que altera milhões de linhas por dia, a vantagem costuma se inverter.

Há ainda o conector feito em casa, que some da fatura e reaparece na agenda. Se cada um consome quatro horas por mês entre mudança de API, falha e reprocessamento, dez conectores ocupam 40 horas, um quarto de um engenheiro. As quatro horas são hipótese nossa; troque pelo número do seu time.

## Seis passos para reduzir o custo de ingestão

A ordem coloca a medição antes da negociação, porque o desconto sobre uma linha desnecessária continua sendo gasto.

1. **Liste as tabelas por consumo.** O painel de uso do fornecedor mostra linhas, volume ou tempo por conexão. Comece pelas dez maiores.
2. **Compare linhas ativas com linhas úteis.** Para cada uma das dez, conte quantos registros mudaram em campos que algum relatório usa. Uma distância grande aponta para job que reescreve tudo.
3. **Corrija na origem.** Faça a rotina gravar apenas quando o valor mudar. É um ajuste pequeno no CRM ou no ERP e reduz a conta em qualquer dos três medidores, desde que a carga seja incremental.
4. **Ligue o histórico só onde há pergunta sobre o passado.** Etapa de oportunidade e preço justificam. Data de última sincronização, não.
5. **Ajuste a frequência à decisão.** Onde o medidor é tempo de máquina, a cadência pesa na conta, e a [latência que a decisão exige](/blog/dado-em-tempo-real-streaming-ou-batch.html) é a régua para defini-la.
6. **Teste a alternativa numa fonte.** Rode os dois conectores em paralelo por um mês completo, compare custo e contagem de linhas, e só então decida sobre as demais.

O destino entra na mesma planilha. Cada linha que chega ainda precisa ser gravada, transformada e consultada, e essas etapas pertencem ao [FinOps do data warehouse](/blog/custo-data-warehouse-finops-de-dados.html). Uma carga completa diária paga duas vezes: no conector e no processamento que vem depois.

Usar dois medidores ao mesmo tempo é uma resposta legítima. Aplicações com pouca alteração ficam no preço por linha, o banco transacional vai para computação, e o time documenta o motivo de cada escolha. Quem conhece a taxa de alteração das suas dez maiores tabelas chega à renovação discutindo o próprio consumo, e o fornecedor passa a responder a esse número.

## Perguntas que sempre voltam

Três dúvidas aparecem quando a fatura de ingestão cresce sem que a empresa tenha conectado nada novo.

## Por que a conta da Fivetran subiu se o volume de dados é o mesmo?

A conta sobe porque a cobrança segue as linhas alteradas no mês, e não o tamanho das tabelas. Um job que reescreve um campo em todos os registros ativa a tabela inteira, mesmo sem dado novo.

Verifique também as regras de 2026: exclusões e alterações repetidas no modo histórico passaram a contar, e cada conexão padrão de até um milhão de linhas ativas pagas tem cobrança mínima. Em contrato anual assinado depois de 1º de março de 2025, elas chegam na renovação.

## Vale a pena trocar o conector pago pelo gratuito da plataforma de dados?

Vale quando a fonte está na lista de conectores gerenciados, a empresa já decidiu ficar naquela plataforma e o consumo cabe na franquia. Nessas condições, a economia é direta.

Antes de trocar, confirme o que fica fora da franquia, como gateway de banco e processamento no destino. Rode os dois em paralelo por um mês, em uma única fonte.

## É mais barato construir o próprio conector de dados?

Raramente para aplicações comuns, porque a manutenção continua depois da entrega. Com quatro horas mensais por conector, uma hipótese nossa, dez conectores consomem um quarto do tempo de um engenheiro.

O conector próprio faz sentido quando não existe opção pronta para o sistema, ou quando o volume é alto e a origem é estável. Nos dois casos, defina quem responde por ele antes de colocar em produção.
