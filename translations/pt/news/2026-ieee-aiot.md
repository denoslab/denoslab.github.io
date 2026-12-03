---
layout: event
lang: pt
title: Três artigos do DENOS Lab aceitos no IEEE AIoT 2026 em Kobe
seo_title: Três artigos do DENOS Lab no IEEE AIoT 2026 em Kobe, no Japão
permalink: /pt/news/2026-ieee-aiot/
date: 2026-10-16
display_date: 16 de out. de 2026
description: Três artigos do DENOS Lab foram aceitos no 2026 IEEE Annual Congress on Artificial Intelligence of Things, em Kobe, no Japão, liderados por Yunkai Bao, sobre a predição descentralizada de trajetórias com conectividade falha, por Jiajun Wu, sobre o limite seguro de quantização para o desaprendizado federado, e por Farhan Abbas, sobre o uso de LLMs para monitorar o esquecimento catastrófico no aprendizado federado contínuo na borda.
hero: /images/news/20261016-ieee-aiot/kobe-harbour.jpg
hero_alt: A orla do porto de Kobe à noite, com a roda-gigante iluminada, a Kobe Port Tower, o complexo comercial Mosaic e o horizonte da cidade refletidos na água
hero_caption: Kobe, no Japão, onde o IEEE AIoT 2026 se reúne no Kobe Portopia Hotel de 14 a 16 de dezembro. Imagem do site da conferência.
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.ieee-aiot.org/2026/" target="_blank" rel="noopener">Site do IEEE AIoT 2026</a>
</p>

CALGARY. Três artigos do DENOS Lab foram aceitos no 2026 IEEE Annual Congress on Artificial Intelligence of Things (IEEE AIoT), que se reúne em Kobe, no Japão, de 14 a 16 de dezembro. A conferência, que conta com o copatrocínio técnico do IEEE, reúne pesquisadores que trabalham no ponto em que o aprendizado de máquina encontra as redes de sensores, veículos e dispositivos de borda, e os três artigos do DENOS Lab fazem a mesma pergunta prática sob ângulos diferentes. Como um sistema de aprendizado continua funcionando quando os dispositivos em que ele roda são pequenos, se conectam de forma intermitente ou estão falhando em silêncio?

O primeiro artigo, *Decentralized Maneuver-Prototype Gossip for Trajectory Prediction under Intermittent Connectivity and Faulty Nodes*, é liderado pelo doutorando [Yunkai Bao](/pt/team/yunkai-bao/), com o Dr. Xin Wang e o diretor do laboratório, o [Dr. Steve Drew](/pt/team/steve-drew/), e foi aceito na trilha ECFIoT. Prever para onde veículos ou robôs próximos vão se mover em seguida é mais fácil quando os agentes podem aprender uns com os outros, mas a resposta habitual é um servidor central ao qual todos os nós se reportam. No trabalho de Bao, em vez disso, os nós trocam protótipos compactos de manobras de direção diretamente com seus vizinhos por meio de gossip, o protocolo ponto a ponto em que a informação se espalha um salto por vez, e o estudo avalia como essa troca resiste quando os enlaces caem e voltam e alguns nós enviam informações defeituosas. Ele dá continuidade à pesquisa de Bao sobre um aprendizado federado que respeita a frequência com que um dispositivo está de fato acessível.

{% include figure.html src="/images/news/20261016-ieee-aiot/ieee-iot-logos.png" alt="O logotipo do IEEE ao lado do logotipo do IEEE Internet of Things" caption="O IEEE AIoT 2026 conta com o copatrocínio técnico do IEEE e leva a marca IEEE Internet of Things." link="none" %}

O segundo, *Quantize with Care: Mapping the Safe-Deployment Boundary for Federated Unlearning on AIoT*, é liderado pelo candidato a doutorado [Jiajun “Gerry” Wu](/pt/team/jiajun-wu/), com Xiaoguang Niu, o Dr. Henry Leung e Drew, na trilha STPAioT. O desaprendizado federado permite que um modelo treinado em muitos dispositivos esqueça a contribuição de um participante, como as regras de privacidade exigem cada vez mais. A quantização encolhe um modelo para que ele caiba em um dispositivo pequeno. O artigo de Wu pergunta até que ponto um modelo pode ser quantizado antes que o desaprendizado deixe de ser confiável, e mapeia o limite dentro do qual as duas técnicas podem ser implantadas juntas com segurança.

O terceiro, *LLM Monitoring for Catastrophic Forgetting in Edge Federated Continual Learning*, é liderado por [Farhan Abbas](/pt/team/farhan-abbas/), que entrou no laboratório como estagiário de verão em 2026, com Wu e Drew, na trilha AAI. Um modelo que continua aprendendo com um fluxo de dados novos na borda tende a sobrescrever o que já sabia, uma falha chamada esquecimento catastrófico, e em um cenário federado essa perda é difícil de enxergar porque ninguém detém todos os dados. O artigo coloca um grande modelo de linguagem no papel de monitor, observando o processo de treinamento em busca dos sinais de que o esquecimento está em curso.

Juntos, os três artigos ampliam a [pesquisa do laboratório em aprendizado federado](/pt/projects/federated-learning-edge-orchestration/) e seu programa mais amplo em aprendizado distribuído, simulação agêntica e raciocínio. Cada um trata as restrições dos dispositivos reais, a conectividade irregular, a memória limitada e os dados em constante mudança como o problema a resolver, e não como um incômodo a ser descartado por hipótese. A equipe apresentará o trabalho em Kobe em dezembro.
