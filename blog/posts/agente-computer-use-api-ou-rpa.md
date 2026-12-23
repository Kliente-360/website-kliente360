---
title: "Computer use: o agente que opera a tela só vale onde não existe API"
slug: "agente-computer-use-api-ou-rpa"
pillar: "ai"
date: "2026-12-23"
readMinutes: 8
excerpt: "Agente que clica e digita resolve o sistema sem API, mas custa por passo e erra em silêncio. Veja quando usar API, RPA ou computer use."
tldr: "Computer use é a capacidade de um agente de IA operar um sistema pela tela, lendo a imagem e usando mouse e teclado como uma pessoa. Ele compensa em tarefas de baixo volume, com variação e resultado reversível, em sistemas que não oferecem API. Onde há API, ela é mais barata e confiável; onde a tela é estável e o volume é alto, o RPA ganha. A Microsoft cita cerca de 80% de sucesso em tarefas web e 35% em aplicações desktop, então a conferência do resultado precisa ficar fora do agente."
keywords: ["computer use", "agente que opera a tela", "RPA vs agente de IA", "automação sem API", "sistemas legados", "Copilot Studio"]
---

**Computer use** é o nome que o mercado deu ao agente de IA que trabalha pela tela: ele recebe uma captura da imagem, decide onde clicar, digita, confere o que mudou e repete. O atrativo está nos sistemas que ninguém consegue integrar, como o portal do fornecedor, o ERP antigo e o site do órgão público, porque o agente usa a mesma porta que o funcionário já usa.

Essa porta tem um custo próprio. Cada clique passa por um modelo, então a tarefa fica mais lenta, é cobrada por passo e pode dar resultados diferentes em duas execuções iguais. Com 98% de acerto em cada passo, uma tarefa de 25 passos termina certa em cerca de 60% das vezes, se nenhum erro for corrigido no caminho.

## O que mudou em 2026 para o agente que opera a tela

A tecnologia saiu do laboratório e entrou no contrato que muitas empresas já têm. A Microsoft levou o computer use do Copilot Studio à [disponibilidade geral em 13 de maio de 2026](https://techcommunity.microsoft.com/blog/copilot-studio-blog/computer-using-agents-in-microsoft-copilot-studio-are-now-generally-available/4519427), com o argumento de alcançar processos presos em portais e sistemas que nunca vão expor uma API. Anthropic e OpenAI oferecem a mesma capacidade a quem desenvolve o próprio agente.

Os modelos também melhoraram depressa. O OSWorld 2.0 reúne [108 tarefas longas, que levam a uma pessoa cerca de 1,6 hora na mediana](https://arxiv.org/abs/2606.29537). Quando saiu, em junho, o melhor agente concluía 20,6% delas por inteiro. No [ranking consultado em dezembro](https://snorkel.ai/leaderboard/os-world-2-0/), o melhor resultado é de 44,33%, já em uma versão corrigida do teste.

O número dobrou em seis meses e ainda deixa mais da metade das tarefas incompletas. O mesmo agente alcança 77,67% na pontuação parcial, que soma as etapas cumpridas. A distância entre os dois percentuais é o que interessa à operação: um cadastro feito em três quartos não é um cadastro, e alguém vai ter de descobrir qual quarto faltou.

## Por que o piloto funciona e a operação falha

Um agente que acertou a tarefa na demonstração provou que consegue fazê-la. Repetir é outra propriedade, e ela precisa de outro teste. Um [estudo de abril de 2026 sobre confiabilidade](https://arxiv.org/html/2604.17849v1) executou as mesmas tarefas dez vezes com um agente forte: ele acertou ao menos uma vez em cerca de 78% delas e acertou as dez vezes em apenas 36%.

A documentação dos fornecedores segue na mesma direção. O [material de treinamento da Microsoft](https://learn.microsoft.com/en-us/training/modules/automate-desktop-web-tasks-computer-use-copilot-studio/3-evaluate-computer-use-scenarios) informa sucesso de aproximadamente 80% em tarefas web e 35% em aplicações desktop. Seletores de data personalizados, listas dinâmicas e telas que carregam aos poucos são fontes comuns de falha. O sistema legado instalado no computador, que é o caso mais citado para justificar o computer use, é justamente onde ele acerta menos.

A forma do erro pesa tanto quanto a frequência. Um robô de RPA que não encontra o botão costuma parar e abrir uma exceção. O agente procura outro caminho, às vezes acha um campo parecido, preenche e informa que terminou.

> O robô que quebra avisa; o agente que se engana pode entregar o erro como tarefa concluída.

## RPA ou computer use: a conta que decide

RPA é a automação que repete cliques e teclas por um roteiro fixo, sem interpretar a tela. Um [experimento acadêmico publicado em 2025](https://arxiv.org/abs/2509.04198) comparou UiPath com o agente da Anthropic em três desafios. Na extração de documentos, o RPA levou 20 segundos e acertou dez em dez; o agente levou 203 segundos e acertou seis em dez. Para construir, a ordem se inverte: cerca de 240 minutos no RPA e 15 no agente. A amostra é pequena e os modelos evoluíram desde então, mas o formato da troca continua útil: o agente é barato de criar e caro de rodar.

No Copilot Studio, [cada passo consome 5 créditos no modelo padrão e 15 no premium](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use). Com o pacote de 25 mil créditos a US$ 200, isso dá US$ 0,04 ou US$ 0,12 por passo. Uma tarefa de 25 passos sai por US$ 1 no modelo padrão. Feita 40 vezes por dia, em 22 dias úteis, custa cerca de US$ 880 por mês, e US$ 2.640 no premium.

Um especialista em Power Platform estima em [US$ 230 por mês](https://forwardforever.com/computer-using-agents-not-yet-the-new-rpa/) a licença de um robô de RPA com máquina hospedada. Por essa referência, o empate fica perto de 230 execuções mensais da mesma tarefa. Abaixo disso, a licença do agente custa menos; acima, o RPA leva vantagem. A conta deixa de fora desenvolvimento, manutenção e conferência, que mudam o ponto de empate em cada empresa.

## A ordem de escolha que recomendamos

A tela é a interface feita para gente. Por isso ela entra no fim da lista, depois de esgotadas as que foram feitas para sistemas.

1. **API ou servidor MCP.** Se o sistema oferece, use. A resposta é estruturada, o erro tem código e a permissão é controlada. Vale perguntar de novo ao fornecedor, porque a resposta de três anos atrás pode ter mudado.
2. **Arquivo ou banco.** Uma exportação agendada ou uma visão de leitura no banco resolve boa parte das consultas sem abrir tela nenhuma.
3. **RPA.** Serve para tela estável, regra fixa e volume alto. O custo por execução cai com o uso, e a falha costuma aparecer.
4. **Computer use.** Serve para volume baixo, telas que variam e tarefas que pedem interpretação, desde que o resultado possa ser conferido e desfeito.
5. **Pessoa.** Pagamento, assinatura, aceite de termos e envio de obrigação legal continuam com alguém que responde por eles.

O item 1 costuma travar por motivo organizacional. Quando a API existe e ninguém decidiu quem é dono do dado, o agente na tela vira um desvio que esconde a pendência. É o mesmo ponto que faz [a integração entre Salesforce e ERP parar no acordo entre áreas](/blog/integracao-salesforce-erp.html), e automatizar o clique não resolve.

O próprio Salesforce ilustra a regra. No [SCUBA, teste da área de pesquisa da Salesforce com 300 tarefas de CRM](https://arxiv.org/abs/2509.26506), publicado em setembro de 2025, os melhores agentes de tela concluíram até 39% das tarefas sem demonstração prévia e 50% com ela. A plataforma tem API para quase tudo isso. Um agente que atualiza oportunidade clicando em botão paga mais para acertar menos.

## Seis controles antes de pôr o agente em produção

Quando a tarefa passa pelo filtro e o computer use é mesmo a melhor opção, o projeto passa a ser de controle. Estes são os seis itens que pedimos antes de liberar.

1. **Conferência fora do agente.** Outro mecanismo confirma o resultado: uma consulta, um relatório, o número do protocolo. A palavra do agente não conta como prova.
2. **Teste repetido.** Rode cada caso pelo menos dez vezes e registre quantas saíram certas em todas. Esse é o percentual que vale para a operação.
3. **Máquina isolada.** Ambiente dedicado, sem e-mail nem arquivos de ninguém, e acesso só aos sites da tarefa. A [documentação da Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) recomenda as duas medidas.
4. **Usuário próprio.** O agente entra com [identidade e permissão dele, nunca com o login emprestado de um funcionário](/blog/identidade-agente-ia-credencial-propria.html). Sem isso, o log do sistema legado atribui o erro à pessoa errada.
5. **Limite de passos e de custo.** Se a tarefa normal usa 25 passos, interrompa em 50 e mande para uma fila humana. O teto evita que uma tela inesperada consuma o orçamento.
6. **Parada antes do irreversível.** O agente preenche e uma pessoa envia. Depois de medir a taxa de acerto, dá para liberar os casos simples.

O isolamento tem um motivo adicional. O agente lê tudo o que aparece na tela, inclusive um texto plantado para enganá-lo, e pode tratá-lo como ordem. É a injeção de instruções, um dos [riscos de segurança que o piloto não testa](/blog/seguranca-de-agentes-piloto-nao-testa.html). As capturas de tela também registram dados pessoais, portanto precisam de prazo de retenção e controle de acesso.

O melhor uso que vemos para o computer use hoje é o de ponte. Ele cobre a tarefa que ninguém integrou, mostra quanto volume existe ali e gera o número que justifica pedir a API ou construir o RPA. Tratado como ponte, tem data de revisão; tratado como solução definitiva, vira mais um sistema legado, agora cobrado por clique.

## Perguntas que sempre voltam

Três dúvidas aparecem quando a empresa avalia pôr um agente para operar sistemas pela tela.

## Computer use substitui RPA?

Computer use não substitui o RPA em tarefas estáveis e de alto volume, em que o roteiro fixo é mais rápido, mais barato por execução e mais previsível. O agente ganha onde o RPA é caro de construir: baixo volume, telas que variam e passos que pedem interpretação.

Os dois podem conviver no mesmo processo. O RPA faz o caminho conhecido e o agente trata a exceção, com conferência no fim.

## Quanto custa um agente que opera a tela?

O custo depende do número de passos por tarefa. No Copilot Studio, um passo consome 5 créditos no modelo padrão, o que equivale a US$ 0,04 no pacote de 25 mil créditos por US$ 200. Uma tarefa de 25 passos fica em torno de US$ 1, e no modelo premium o valor triplica.

Some a esse valor a máquina, os testes repetidos e o tempo de quem confere o resultado.

## É seguro deixar um agente de IA usar o computador da empresa?

É aceitável em ambiente isolado, com usuário próprio, lista de sites permitidos e aprovação humana antes de ações irreversíveis. No computador de um funcionário, com as sessões dele abertas, o risco é alto, porque o agente pode seguir instruções escondidas em uma página e agir com as permissões daquela pessoa.

A Microsoft informa que a ferramenta do Copilot Studio não se destina a transações financeiras. É um bom ponto de partida para definir o que fica de fora.
