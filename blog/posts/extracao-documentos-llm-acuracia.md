---
title: "Extração de documentos com LLM: a acurácia média esconde o erro caro"
slug: "extracao-documentos-llm-acuracia"
pillar: "ai"
date: "2026-12-02"
readMinutes: 7
excerpt: "Extrair dado de PDF com LLM virou função SQL no warehouse. O que decide o projeto é onde caem os erros por campo e quem revisa a exceção."
tldr: "Extração de documentos com LLM é o uso de modelos de linguagem para transformar PDFs, digitalizações e imagens em campos estruturados, hoje disponível como função SQL dentro de Snowflake e Databricks. A acurácia média de 90% a 95% divulgada pelos fornecedores não basta para decidir: com 20 campos por documento, a maioria dos documentos ainda sai com pelo menos um erro. O projeto se decide medindo o erro por campo crítico, validando com regras determinísticas e mandando para revisão humana só o que fica abaixo do limiar."
keywords: ["extração de documentos com LLM", "processamento inteligente de documentos", "AI_EXTRACT", "ai_extract Databricks", "OCR com IA", "fila de exceção"]
---

**Extração de documentos com LLM** deixou de ser projeto de integração e virou uma linha de SQL. No Snowflake, a função `AI_EXTRACT` está em disponibilidade geral desde outubro de 2025 e recebeu em [2 de novembro de 2026 uma atualização](https://docs.snowflake.com/release-notes/2026/other/2026-11-02-ai-extract) que, segundo o próprio fornecedor, melhora a acurácia média em 12,8% relativos e sobe o limite de 125 para 1.000 páginas por documento. No Databricks, o `ai_extract` ganhou em agosto um [modo de precisão](https://databricks.com/blog/databricks-document-intelligence-pushing-frontier-complex-document-extraction) que chega a 94,7% de acurácia média em cerca de 9.000 documentos de teste, sete pontos acima da melhor alternativa comparada.

São números bons. E é justamente por isso que eles enganam. A pergunta deixou de ser "dá para extrair dado desse contrato?" e passou a ser "quantos erros eu aceito, em quais campos e quem pega cada um antes que ele chegue ao ERP?". Quem decide o projeto pela acurácia média do benchmark descobre a resposta em produção, no fechamento do mês.

## Por que a acurácia média engana na extração de documentos

Acurácia média é a fração de campos extraídos corretamente, somada sobre todos os campos e todos os documentos do teste. É uma métrica útil para comparar modelos. É uma métrica ruim para prever o que acontece na operação, por três motivos.

**O erro se acumula por documento.** Um documento típico de operação, como contrato, apólice ou laudo, tem 15 a 30 campos de interesse. Com 94,7% de acerto por campo e 20 campos, a chance de um documento sair inteiro correto fica perto de 34%, numa conta simples que supõe erros independentes. Na prática os erros se concentram em alguns documentos, o que ajuda um pouco, mas a ordem de grandeza não muda: a maioria dos documentos ainda tem algo para alguém olhar.

**O erro não cai em campo aleatório.** Ele se concentra no que é difícil: tabela densa, campo manuscrito, digitalização torta, documento de 80 páginas com a informação no anexo. Quase sempre são os campos que importam, como o valor total, a data de vigência, a cláusula de multa. O nome da empresa no cabeçalho raramente erra e raramente custa alguma coisa.

**O erro vem com cara de acerto.** Um OCR tradicional falha deixando o campo vazio ou com lixo visível. Um modelo de linguagem falha preenchendo um valor plausível: uma data no formato certo, um CNPJ com 14 dígitos, um total que parece razoável. Sem validação, ninguém nota até o dado causar dano em outro sistema.

> Em extração com LLM, o erro perigoso não é o campo vazio. É o valor plausível que ninguém confere.

## O que mudou de verdade, e o que continua igual

A mudança é real e grande. Os sistemas de captura antigos exigiam treinar um modelo por layout: cada fornecedor novo, cada versão de formulário, um retrabalho. Agora o esquema é descrito em linguagem natural ("valor total da nota, data de vencimento, lista de itens com quantidade e preço") e o mesmo pedido funciona em documentos que o modelo nunca viu. Isso derruba o custo de entrada de meses para dias.

O segundo ganho é que a extração roda **dentro do warehouse**, ao lado do dado que vai recebê-la. O PDF não precisa sair para uma API de terceiro, e o resultado já nasce numa tabela governada, com controle de acesso e linhagem. Para quem trata dado pessoal sob LGPD, ter um caminho a menos por onde o documento trafega é uma vantagem concreta.

O que não mudou é a disciplina de produção. Continua sendo preciso ter um conjunto de documentos com resposta conhecida para medir. Continua sendo preciso validar o resultado antes de gravar no sistema de destino. E continua valendo uma regra que muita empresa brasileira esquece: **se o dado já existe estruturado, não use LLM para lê-lo de uma imagem**. A NF-e tem XML. O boleto tem linha digitável. O extrato bancário tem arquivo de retorno. Usar modelo de linguagem para ler o PDF de algo que tem versão estruturada é pagar inferência para introduzir erro.

## Quando a extração de documentos com LLM compensa

A tecnologia vale mais onde a alternativa é digitação humana de documento que não tem versão estruturada. Os sinais de que o caso é bom:

1. **Layout variado e fora do seu controle.** Contratos de clientes, apólices de seguradoras diferentes, laudos de laboratórios, comprovantes enviados por terceiros. Onde há dezenas de formatos, o LLM substitui o treino por template.
2. **Volume que justifica a fila.** Centenas a milhares de documentos por mês. Abaixo disso, a revisão manual direta costuma sair mais barata que montar golden set e validação.
3. **Campos críticos verificáveis.** Valores que podem ser conferidos contra outra fonte (cadastro de cliente, pedido de compra, soma dos itens). Quanto mais verificável, mais automação segura.
4. **Custo de erro absorvível com revisão.** Onde um erro pego na fila custa minutos de um analista, e não uma multa regulatória sem chance de correção.

E os sinais de que não é o caso: documento com versão estruturada disponível, volume de dezenas por mês, campo crítico sem nenhuma forma de conferência, ou exigência de 100% de acerto sem revisão humana. Nesses cenários, nenhum modo de precisão resolve.

## Como colocar extração de documentos em produção sem surpresa

A sequência que aplicamos nos projetos é curta e quase sempre a mesma:

1. **Classifique os campos pelo custo do erro.** Separe crítico (valor, data, identificador fiscal), importante (endereço, contato) e cosmético. A meta de acurácia é por classe, não uma só para o documento.
2. **Monte um golden set com documentos reais.** De 200 a 300 documentos com resposta conferida por humano, cobrindo os layouts e a qualidade de digitalização que de fato chegam. É estimativa nossa de tamanho mínimo útil, não regra de fornecedor. Benchmark público não substitui: o seu documento ruim é diferente do documento ruim do teste.
3. **Meça por campo e por tipo de documento.** Uma acurácia geral de 95% pode esconder 70% num campo crítico de um fornecedor específico. Se usar outro modelo para comparar respostas em texto livre, lembre que [consistência do avaliador não garante validade](/blog/llm-como-juiz-validar-o-avaliador.html): calibre o juiz contra a resposta humana antes de confiar na nota.
4. **Valide com regras determinísticas.** Dígito verificador de CNPJ e CPF, soma dos itens igual ao total, data de vencimento posterior à emissão, valor dentro da faixa histórica do fornecedor, cruzamento com o cadastro. Regra barata pega boa parte do erro plausível que o modelo produz.
5. **Use limiar de confiança e fila de exceção.** O `AI_EXTRACT` do Snowflake pode devolver uma pontuação de confiança por campo; onde a plataforma não oferece, as regras do passo anterior fazem esse papel. Documento que passa nas regras e fica acima do limiar segue direto; o resto vai para revisão. O desenho dessa fila segue a mesma lógica do [humano no loop que revisa exceção, e não tudo](/blog/humano-no-loop-agentes-ia-aprovacao.html): se o revisor aprova 98% do que vê, o limiar está errado.
6. **Trate a versão do modelo como dependência.** A atualização do Snowflake de novembro entra automaticamente, sem mudança de SQL, para quem tem inferência entre regiões ligada. Melhorou a média, mas pode ter mudado o comportamento num campo seu. Reexecute o golden set a cada troca, como em qualquer [aposentadoria ou troca de modelo de LLM em produção](/blog/aposentadoria-modelo-llm-migracao-producao.html).
7. **Calcule o custo por documento aceito.** Some inferência, armazenamento e minutos de revisão humana, e divida pelos documentos que chegaram corretos ao destino. É esse número, e não o preço por página, que se compara com a digitação manual.

## A métrica que importa é a taxa de toque humano

O indicador que resume o projeto é a **taxa de processamento direto**: a fração de documentos que chega ao sistema de destino sem nenhuma intervenção humana e sem erro detectado depois. Ela junta acurácia, qualidade da validação e calibragem do limiar num número que o diretor financeiro entende.

Uma referência prática, estimativa nossa e não benchmark: em documentos de layout variado com boa validação determinística, projetos maduros costumam operar com 60% a 80% de processamento direto, e o restante em revisão que leva uma fração do tempo da digitação. É um ganho grande. Mas é muito diferente do "95% automatizado" que a acurácia média sugere, e o orçamento do projeto precisa refletir essa diferença desde o primeiro dia.

> O objetivo não é eliminar a revisão humana. É fazer cada revisão valer a pena.

## Perguntas que sempre voltam

Dúvidas comuns de quem está avaliando usar IA para extrair dados de documentos.

## Dá para usar LLM para extrair dados de PDF com segurança?

Dá, desde que o resultado passe por validação antes de gravar no sistema de destino. Na prática isso significa medir a acurácia por campo num conjunto de documentos reais, conferir campos críticos com regras determinísticas e mandar para revisão humana tudo o que fica abaixo de um limiar de confiança. Rodar a extração dentro do warehouse, como no Snowflake e no Databricks, também evita que o documento trafegue para APIs externas.

## Qual a acurácia da extração de documentos com IA?

Os fornecedores divulgam acurácia média entre 90% e 95% em benchmarks de documentos complexos, como os 94,7% do modo de precisão do Databricks. Essa média é por campo: em documentos com 20 campos, a maioria ainda sai com pelo menos um erro, concentrado em tabelas, manuscritos e digitalizações ruins. A acurácia que vale é a medida no seu próprio conjunto de documentos, por campo crítico.

## Vale usar LLM para ler nota fiscal?

Para nota fiscal eletrônica brasileira, não: a NF-e já existe em XML estruturado, e ler o PDF com um modelo de linguagem só adiciona custo e risco de erro. A extração com LLM compensa em documentos sem versão estruturada e com layout variado, como contratos, apólices, laudos e comprovantes enviados por terceiros.
