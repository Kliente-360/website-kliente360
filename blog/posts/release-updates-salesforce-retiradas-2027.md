---
title: "Release updates do Salesforce: o calendário de 2027 que quebra integração"
slug: "release-updates-salesforce-retiradas-2027"
pillar: "sf"
date: "2026-12-16"
readMinutes: 7
excerpt: "O Spring '27 aposenta o Salesforce to Salesforce e o login OAuth por senha. Como tratar release updates como rotina antes que a integração pare."
tldr: "Release updates do Salesforce são mudanças de comportamento da plataforma com data de aplicação obrigatória, publicadas três vezes por ano junto com as releases; retiradas de recurso são o caso extremo, em que a funcionalidade deixa de existir. O ciclo do Spring '27 concentra mudanças em autenticação e integração: o fluxo OAuth por usuário e senha deixa de funcionar em 20 de fevereiro de 2027, sem opção de reativar, e o Salesforce to Salesforce é aposentado. O risco não está na release em si, e sim nas integrações sem dono, que quebram fora do Salesforce e chegam como erro em outro sistema."
keywords: ["release updates Salesforce", "Spring '27", "retirada OAuth username-password", "Salesforce to Salesforce aposentado", "calendário de releases Salesforce", "integração Salesforce"]
---

**Release updates do Salesforce** costumam ser tratadas como leitura opcional: uma lista longa em Setup, com prazos que parecem distantes e nomes que parecem técnicos demais para chegar à diretoria. Funciona até o dia em que o ERP para de receber pedidos e o log mostra `invalid_grant`. Todo CRM em nuvem muda sob os pés de quem usa. A diferença do Salesforce é que ele avisa com meses de antecedência, em público, com data marcada.

O ciclo que começa com o Spring '27 é um bom teste dessa disciplina. As mudanças mais pesadas não estão na interface nem em automação. Estão em autenticação e integração, justamente a camada que o admin enxerga menos e que, quando quebra, quebra em outro sistema.

## O que muda entre dezembro de 2026 e fevereiro de 2027

Pelo calendário público da Salesforce, o sandbox preview do Spring '27 começa em 8 de janeiro de 2027, e a produção sobe em três fins de semana entre meados de janeiro e 20 de fevereiro, conforme a instância. Algumas mudanças nem esperam a release. Os itens que mais pesam para quem tem integração:

1. **Fluxo OAuth por usuário e senha (username-password).** Segundo o artigo oficial de ajuda da Salesforce, publicado em 14 de outubro de 2026, o fluxo deixa de funcionar para connected apps em 20 de fevereiro de 2027, em todas as edições, sem opt-out. A mudança foi anunciada no Spring '26 e adiada do Winter '27. Trackers de release indicam que os fluxos user-agent e hybrid user-agent saem na mesma data.
2. **Salesforce to Salesforce.** O recurso de compartilhamento de registros entre orgs já não podia ser habilitado em orgs novas e é aposentado no Spring '27.
3. **Autenticação legada do Salesforce Connect entre orgs.** As opções por senha e OAuth legado do adaptador cross-org saem; as conexões precisam migrar para named credentials.
4. **Salesforce for Outlook.** A retirada do plugin de desktop foi antecipada de dezembro de 2027 para 30 de janeiro de 2027. A sincronização de contatos, eventos e tarefas para; os destinos de migração indicados são o Outlook Integration e o Einstein Activity Capture.
5. **Mudanças já aplicadas.** O device flow ficou restrito a External Client Apps locais em 30 de novembro de 2026, e o `login()` da SOAP API passou a exigir a permissão *Use Any API Auth* em 1º de dezembro de 2026. Data loader antigo e script de carga são os primeiros a sentir.

Há ainda mudanças de comportamento no Spring '27, como o recálculo assíncrono de compartilhamento e o rollback completo em triggers de platform event. Não derrubam integração, mas mudam o resultado de automações testadas na versão anterior.

## Release update e retirada de recurso não são a mesma coisa

Uma **release update** é uma mudança de comportamento que a Salesforce publica com janela de teste: aparece em Setup > Release Updates, pode ser ativada antes do prazo e passa a valer para todos na data de enforcement. Uma **retirada de recurso** é o fim de uma funcionalidade, anunciada em artigo de ajuda e nas notas de release, com data de desligamento. A primeira muda como algo funciona. A segunda tira o algo.

A distinção importa porque as duas chegam por canais diferentes. A release update aparece na tela do admin, com prazo e botão de teste. A retirada mora num artigo de ajuda que ninguém assina e que, como no caso do Salesforce for Outlook, pode ter a data antecipada em quase um ano. Quem acompanha só a página de Release Updates enxerga metade do calendário.

A Salesforce também pode adiar, reduzir ou cancelar uma release update entre uma release e outra. O fluxo username-password é o exemplo: estava previsto para o Winter '27 e foi para fevereiro. Isso não é motivo para esperar. É motivo para ter alguém que confira o estado atual a cada ciclo, em vez de confiar na lista que alguém leu seis meses atrás.

## Por que a quebra acontece fora do Salesforce

A maioria das mudanças do Spring '27 atinge **quem se conecta** ao Salesforce, não quem trabalha dentro dele. Um usuário de vendas não percebe nada no dia 20 de fevereiro. O middleware que sincroniza pedidos com o ERP, o script de carga noturna e a ferramenta de BI que autentica com usuário e senha percebem. E o erro aparece no log deles, não no Salesforce.

Esse é o padrão que torna o ciclo perigoso. A integração foi montada por um fornecedor que já saiu, com um usuário de serviço sem dono. O admin recebe o aviso da release update, mas não sabe que aquela integração existe. O dono da integração sabe que ela existe, mas não lê release notes do Salesforce.

> Release update não avisa o dono da integração. Avisa o admin, que muitas vezes nem sabe que ela existe.

Na nossa experiência com empresas de médio porte, uma org de produção com cinco anos ou mais carrega algo entre 10 e 30 integrações ativas, e é comum que um terço delas não tenha dono identificável. A faixa é estimativa nossa, mas o inventário de [connected apps e tokens OAuth esquecidos](/blog/seguranca-connected-apps-salesforce.html) costuma confirmar o tamanho do problema. A auditoria de segurança e a preparação para a release usam a mesma lista: quem se conecta, com qual método, em nome de quem.

## Como achar o que vai quebrar antes da data

A boa notícia é que o fluxo username-password deixa rastro. O artigo oficial da Salesforce indica o caminho: em Setup > Login History, exibir a coluna *Login Subtype* e procurar entradas "OAuth Username-Password". A mesma resposta sai de uma consulta SOQL no objeto `LoginHistory`, filtrando `LoginSubType = 'OAuth Username-Password'` e listando o campo `Application`. Cada aplicação que aparecer ali é uma integração que para em 20 de fevereiro.

Os substitutos também estão definidos. Para login de usuário final, o fluxo web server com a extensão PKCE. Para integração entre servidores, o client credentials flow, com o JWT bearer como alternativa comum. A troca não é só de parâmetro: muda onde a credencial mora, quem a rotaciona e qual usuário de integração aparece na trilha de auditoria. Bem feita, a migração deixa a integração mais segura do que estava.

Para o Salesforce to Salesforce, o trabalho é de arquitetura. Quem usa o recurso para compartilhar registros entre orgs precisa decidir o que entra no lugar: o adaptador cross-org do Salesforce Connect com named credentials, integração por API e eventos, ou o compartilhamento de dados via Data 360. É a mesma discussão de [estratégia multi-org entre consolidar e governar a separação](/blog/multi-org-salesforce-consolidar-orgs.html), agora com prazo.

## Seis passos para tratar release updates como rotina

O Salesforce tem três releases por ano. Tratar cada uma como projeto avulso é caro; tratar como rotina é barato. A sequência que recomendamos:

1. **Nomeie um dono do calendário.** Uma pessoa responde por ler Release Updates, notas de release e artigos de retirada a cada ciclo. Não precisa fazer tudo, precisa garantir que cada item tenha destino.
2. **Classifique cada mudança por camada.** Autenticação e integração, comportamento de automação, permissão e segurança, interface. A camada define quem precisa ser avisado fora do time de Salesforce.
3. **Mantenha o inventário de integrações vivo.** Para cada integração: sistema, método de autenticação, usuário de integração, dono técnico e dono de negócio. Sem esse inventário, o passo 2 não tem para quem mandar o aviso.
4. **Teste no sandbox preview.** O preview do Spring '27 abre em 8 de janeiro. Ter pelo menos um sandbox numa instância de preview, com dados e integrações representativos, é o que transforma o aviso em teste. Uma [estratégia de sandbox com refresh disciplinado](/blog/sandbox-strategy.html) é pré-requisito, não luxo.
5. **Ative antes do enforcement, em janela controlada.** Release update que pode ser ativada antes deve ser ativada antes: o erro aparece numa terça-feira planejada, com o time a postos, e não num sábado de upgrade.
6. **Feche com evidência.** Registre o que foi testado, o que mudou e quem validou. No ciclo seguinte, esse registro é o ponto de partida, e na auditoria é a prova de que a mudança foi gerida.

> O calendário de retiradas do Salesforce é público. Ser pego de surpresa por ele é uma escolha operacional.

## O custo real é a integração sem dono

Nenhuma das mudanças do Spring '27 é arbitrária. Fluxos OAuth por senha expõem credencial, e o Salesforce to Salesforce e o plugin de Outlook já têm substitutos. A Salesforce está fechando portas que deveriam ter sido fechadas antes.

O que separa a empresa que atravessa fevereiro sem incidente da que abre chamado de emergência não é o tamanho do time de Salesforce. É ter, em algum lugar, a lista de quem se conecta à org e de quem responde por cada conexão. Com ela, release update vira tarefa de calendário. Sem ela, cada release é uma aposta.

## Perguntas que sempre voltam

As dúvidas que mais aparecem quando o calendário de release updates do Salesforce chega à mesa de quem responde pelas integrações.

## O que acontece com integrações que usam o fluxo username-password depois de 20 de fevereiro de 2027?

Elas deixam de autenticar. Segundo a Salesforce, as tentativas aparecem no Login History com o status "OAuth Username-Password Flow Disabled" e a requisição de token falha com erro `invalid_grant`, sem opção de reativar o fluxo.

A correção é migrar a integração para o fluxo web server com PKCE, quando há usuário final, ou para o client credentials flow, quando a conexão é entre servidores. Para achar as integrações afetadas, a consulta ao Login History filtrando o subtipo "OAuth Username-Password" lista as aplicações que ainda usam o fluxo.

## Qual a diferença entre release update e retirada de recurso no Salesforce?

Release update é uma mudança de comportamento com janela de teste e data de aplicação obrigatória, visível em Setup > Release Updates. Retirada de recurso é o fim de uma funcionalidade, anunciado em artigo de ajuda e nas notas de release, com data de desligamento. Acompanhar só a página de Release Updates deixa as retiradas de fora.

## O que substitui o Salesforce to Salesforce?

Não há substituto único. As opções mais comuns são o adaptador cross-org do Salesforce Connect com named credentials, integração entre orgs por API e eventos, ou o compartilhamento de dados via Data 360, quando a empresa já usa a plataforma de dados da Salesforce.

A escolha depende de por que as orgs trocavam registros. Se o motivo era visão única de cliente, a decisão é de estratégia multi-org; se era um fluxo operacional pontual, uma integração por API resolve com menos custo.
