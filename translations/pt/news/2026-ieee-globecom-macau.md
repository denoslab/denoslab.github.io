---
layout: event
lang: pt
title: DENOS Lab apresenta o FL-MAESTRO no IEEE GLOBECOM 2026 em Macau
seo_title: FL-MAESTRO no IEEE GLOBECOM 2026 em Macau | DENOS Lab
permalink: /pt/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 10 de dez. de 2026
description: O Dr. Steve Drew apresentou o FL-MAESTRO, um orquestrador multiagente baseado em LLM para aprendizado federado com recursos limitados, liderado pelo Dr. Jiajun Wu, no IEEE GLOBECOM 2026, em Macau.
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "O Dr. Steve Drew tirando uma selfie na estação 14 da sessão interativa do IEEE GLOBECOM 2026, com o pôster do FL-MAESTRO em uma tela grande atrás dele e o artigo aberto em um notebook"
hero_caption: "O Dr. Steve Drew na estação do FL-MAESTRO, na sessão interativa do IEEE GLOBECOM 2026, em Macau."
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">Leia o artigo do FL-MAESTRO no arXiv</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">Obtenha o código no GitHub</a>
</p>

MACAU. O diretor do laboratório, o [Dr. Steve Drew](/pt/team/steve-drew/), apresentou o artigo do DENOS Lab [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518) no IEEE GLOBECOM 2026, a IEEE Global Communications Conference, realizada em Macau de 7 a 11 de dezembro. Ele o apresentou em uma sessão interativa na quinta-feira, 10 de dezembro, com o pôster em uma tela grande na estação 14 e o artigo aberto em um notebook para os visitantes que queriam conhecer os detalhes.

O artigo é liderado pelo [Dr. Jiajun “Gerry” Wu](/pt/team/jiajun-wu/), que [defendeu sua tese de doutorado](/pt/news/2026-jiajun-wu-phd-defense/) no laboratório em novembro. Seus coautores são o estudante de mestrado [Zirui Wang](/pt/team/zirui-wang/), o Dr. Qiang Ye e Drew, todos do Departamento de Engenharia Elétrica e de Software da Universidade de Calgary, e o Dr. Jiayu Zhou, da Escola de Informação da Universidade de Michigan.

O aprendizado federado (FL) treina um modelo compartilhado em celulares, veículos, drones e sensores sem mover seus dados. Em uma rede de borda real, esses dispositivos e seus enlaces entram e saem, de modo que a cada rodada o servidor precisa resolver três questões de uma só vez. Ele deve escolher a topologia de comunicação, decidir quanto trabalho cada cliente faz e definir a regra que combina as atualizações dos clientes. Os métodos clássicos fixam duas das três e adaptam apenas uma. O custo aparece como energia de rodada desperdiçada, quando um cliente com a bateria quase vazia é admitido em uma rodada, se esgota no treinamento e no envio, e sai antes que sua atualização chegue a ser usada. Nos experimentos do artigo, as linhas de base padrão perdem assim mais de 30% da energia de suas rodadas.

O FL-MAESTRO toma as três decisões em conjunto. Três agentes especialistas baseados em grandes modelos de linguagem (LLM) analisam cada um uma delas, um coordenador combina suas análises em uma única decisão, e uma verificação de viabilidade que não envolve nenhum LLM confirma a decisão antes de a rodada ser executada. Como o orquestrador lê a lista de falhas previstas pelo servidor, ele retém os clientes cujas atualizações nunca seriam agregadas. Ele também lê o estado de cada cliente como um perfil em texto simples, de modo que o mesmo orquestrador se estende a novos tipos de dispositivos sem um modelo de energia separado para cada um.

Em um benchmark CIFAR-10 não IID, o FL-MAESTRO iguala a acurácia da linha de base mais forte entre as que consideram energia e reduz a energia de rodada desperdiçada de mais de um terço para quase zero. Os resultados se mantêm quando o modelo em nuvem GPT-4.1-mini é trocado pelo Qwen3.5-35b, um modelo de pesos abertos que roda localmente em um NVIDIA DGX Spark. O orquestrador, portanto, não depende de um serviço em nuvem, o que importa onde quer que os dados precisem permanecer no local. Os autores relatam que a vantagem em acurácia observada em três sementes aleatórias é consistente na direção, sem ser estatisticamente significativa, e deixam implantações maiores para trabalhos futuros. O código está [aberto no GitHub](https://github.com/denoslab/FL-MAESTRO).

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="A porta aberta de um salão de eventos ao lado de uma placa da IEEE Global Communications Conference 2026 que anuncia a reunião do conselho editorial do IEEE Internet of Things Journal na quinta-feira, 10 de dezembro" caption="A sala da reunião do conselho editorial do IEEE Internet of Things Journal no IEEE GLOBECOM 2026." %}

A viagem também incluiu serviço editorial. Drew é editor associado do IEEE Internet of Things Journal e participou da reunião do conselho editorial da revista, realizada na conferência na mesma tarde.

O FL-MAESTRO une duas frentes da pesquisa do laboratório em aprendizado distribuído, simulação agêntica e raciocínio. Ele aplica agentes LLM à orquestração do próprio aprendizado federado, para que o treinamento em dispositivos de borda alimentados por bateria gaste sua energia nas atualizações que contam. Parabéns a Gerry e a todos os coautores!
