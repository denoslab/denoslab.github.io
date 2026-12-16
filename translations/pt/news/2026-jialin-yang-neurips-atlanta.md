---
layout: event
lang: pt
title: Jialin Yang apresenta o D-RPC no NeurIPS 2026 em Atlanta
seo_title: Jialin Yang apresenta Structural Rationale Distillation no NeurIPS 2026 em Atlanta
permalink: /pt/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 9 de dez. de 2026
description: Jialin Yang, doutorando do DENOS Lab, apresentou Structural Rationale Distillation via Reasoning Space Compression no NeurIPS 2026, em Atlanta, ao lado de Jiankun Wang, da Universidade de Michigan, com quem divide a primeira autoria.
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang com seu crachá do NeurIPS, em pé ao lado do pôster do D-RPC, com o diagrama do pipeline e as tabelas de resultados ao fundo"
hero_caption: "Jialin Yang ao lado do pôster do D-RPC."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">Leia o preprint do D-RPC no arXiv</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">Veja o artigo na programação do NeurIPS 2026</a>
</p>

ATLANTA. [Jialin Yang](/pt/team/jialin-yang/), doutorando do DENOS Lab, apresentou neste mês o artigo do laboratório, [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139), no NeurIPS 2026, em Atlanta. O NeurIPS, a Conference on Neural Information Processing Systems, é um dos eventos mais concorridos da pesquisa em inteligência artificial. Yang ficou junto ao pôster com Jiankun Wang, da Universidade de Michigan, que divide com ele a primeira autoria, e os dois explicaram aos visitantes como um pequeno modelo de linguagem aprende a raciocinar melhor quando seu professor explica problemas semelhantes sempre da mesma maneira.

O artigo, [aceito na conferência principal em setembro](/pt/news/2026-neurips-d-rpc/), trata de como os grandes modelos de linguagem (LLMs) são destilados em modelos compactos. Um modelo aluno pequeno costuma ser treinado com milhares de soluções comentadas escritas por um professor grande, e o professor raramente resolve dois problemas semelhantes da mesma maneira. O método da equipe, a Distillation through Reasoning Path Compression, ou D-RPC, comprime as estruturas de raciocínio do professor em um banco compacto de caminhos de raciocínio reutilizáveis antes de o aluno ser treinado. Para cada nova questão, o professor recupera um caminho adequado e o segue, de modo que problemas semelhantes recebem explicações semelhantes e o aluno aprende estratégias que pode reutilizar.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang e Jiankun Wang em pé, um de cada lado de seu pôster de pesquisa, Structural Rationale Distillation via Reasoning Space Compression, no painel A410 do salão de pôsteres do NeurIPS" caption="O doutorando Jialin Yang, à esquerda, e Jiankun Wang, da Universidade de Michigan, com quem divide a primeira autoria, com o pôster no NeurIPS 2026 em Atlanta." %}

O pôster trazia os principais resultados. Com o Llama 3.1 8B Instruct, da Meta, como aluno, o D-RPC teve média de 73,75% em cinco benchmarks de matemática e de raciocínio de senso comum, contra 70,16% da destilação padrão por cadeia de pensamento. Com o Qwen 3 1.7B, muito menor, ele elevou a acurácia no MATH, um benchmark de nível de competição, de 49,21% para 59,72%. Um banco de tamanho intermediário funcionou melhor, como prevê a análise PAC-Bayes do artigo.

Yang é orientado pelo diretor do laboratório, o [Dr. Steve Drew](/pt/team/steve-drew/), e coorientado pelo Dr. Henry Leung, ambos coautores do artigo. Os outros autores são o Dr. Jiayu Zhou, da Universidade de Michigan, e o [Dr. Jiajun “Gerry” Wu](/pt/team/jiajun-wu/), que [defendeu sua tese de doutorado](/pt/news/2026-jiajun-wu-phd-defense/) no laboratório em novembro. Em uma mensagem publicada depois da conferência, Yang agradeceu aos dois orientadores pelo “apoio, incentivo e mentoria constantes”, a Zhou pela “orientação valiosa ao longo desta pesquisa” e a Wang e Wu pelas contribuições e pela colaboração.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang sorrindo e fazendo sinal de positivo diante do pôster do D-RPC no painel A410" caption="Jiankun Wang, da Universidade de Michigan, que divide a primeira autoria, diante do pôster." %}

“Foi uma experiência gratificante me conectar com pesquisadores do mundo todo, trocar ideias e conhecer os avanços mais recentes em IA”, escreveu Yang. Ele também agradeceu a todos que passaram pelo pôster e compartilharam comentários, e disse que espera dar continuidade a esta pesquisa e explorar novas oportunidades de colaboração.

O D-RPC é o passo mais recente do programa de Yang sobre a compressão do raciocínio de modelos grandes em modelos menores, parte da pesquisa mais ampla do laboratório em aprendizado distribuído, simulação agêntica e raciocínio. Modelos menores que raciocinam bem podem rodar em hardware modesto, mais perto de onde os dados estão, o que importa para contextos sensíveis à privacidade, como a saúde, onde se concentra boa parte do trabalho do laboratório. Parabéns a Jialin e a todos os coautores!
