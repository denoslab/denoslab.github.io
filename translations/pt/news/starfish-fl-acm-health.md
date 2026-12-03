---
layout: event
lang: pt
title: Artigo do Starfish-FL sobre análise federada agêntica é publicado na ACM Transactions on Computing for Healthcare
seo_title: Starfish-FL é publicado na ACM Transactions on Computing for Healthcare
permalink: /pt/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: 25 de ago. de 2026
description: O artigo do DENOS Lab Starfish-FL, Harnessing Agentic Federated Analytics, foi publicado na ACM Transactions on Computing for Healthcare, e o framework de código aberto está disponível no GitHub.
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: O logotipo do Starfish-FL, aprendizado federado agêntico em Python e R
hero_link: none
---
O artigo do DENOS Lab [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) foi publicado na ACM Transactions on Computing for Healthcare. Os autores são [Yunkai Bao](/pt/team/yunkai-bao/), [Zainab Saad](/pt/team/zainab-saad/), [Farhan Abbas](/pt/team/farhan-abbas/), Kaue Duarte, Tolulope Sajobi, Bijoy Menon, Jiayu Zhou e o [Dr. Steve Drew](/pt/team/steve-drew/), reunindo o Departamento de Engenharia Elétrica e de Software, o Departamento de Neurociências Clínicas e o Departamento de Ciências da Saúde Comunitária da Universidade de Calgary e a Escola de Informação da Universidade de Michigan. O framework é de código aberto, sob a licença Apache 2.0, em [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl), e constitui o componente de aprendizado e análise federados do projeto STARFISH do laboratório, voltado ao compartilhamento seguro e transacionável de dados de saúde.

O aprendizado federado (FL) permite que hospitais e instituições de pesquisa construam modelos em conjunto sem reunir os prontuários dos pacientes, mas orquestrar, monitorar e interpretar uma análise federada continuava fora do alcance dos bioestatísticos e clínicos que mais precisam dela. O Starfish-FL fecha essa lacuna com um harness de agentes em vários níveis para a análise de dados de saúde entre instituições, construído em torno de um único invariante de segurança. O grande modelo de linguagem tem papel consultivo e não pode disparar por conta própria ações com consequências. Os agentes operam em três níveis. Um Autonomous Experiment Agent orquestra experimentos de ponta a ponta por meio de ferramentas de linha de comando, um Embedded Router Agent cuida da agregação adaptativa, da parada antecipada e da triagem de falhas, e os Controller Agent Hooks produzem resumos por instituição, alertas de valores atípicos e sinais de convergência para as pessoas que operam cada instituição.

Três políticas híbridas de segurança, SafeStop, SafeAggregate e SafeTriage, condicionam cada exclusão de instituição, parada antecipada e ação de recuperação a precondições determinísticas, de modo que um erro do modelo de linguagem não pode causar uma transição de estado insegura enquanto as próprias guardas estiverem corretas. Todos os recursos de agentes são opcionais e, quando desligados, o sistema recua sem sobressaltos para o aprendizado federado padrão. Por baixo, a plataforma traz 21 implementações de tarefas em Python e em R, da regressão logística e dos riscos proporcionais de Cox às curvas de Kaplan-Meier, aos modelos de Poisson e binomial negativo, à regressão censurada e à imputação múltipla, cada uma com diagnósticos estatísticos integrados, para que os pesquisadores possam trabalhar na linguagem que já usam.

A avaliação foi feita com quatro provedores de LLM, com intervalos de confiança obtidos por execuções repetidas. A seleção de tarefas alcançou cerca de 97% de acurácia com modelos hospedados, a política online SafeStop economizou de 50% a 70% das rodadas de treinamento sem perda de acurácia, e a validação das políticas de segurança mostrou uma taxa de 100% de ações seguras sob falhas injetadas, confirmando que são as guardas determinísticas, e não o modelo de linguagem, que preservam a segurança.

O código, a documentação e um ambiente de testes baseado em Docker para experimentar o sistema inteiro localmente estão no [GitHub](https://github.com/denoslab/starfish-fl), com a referência completa da API em [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/). Parabéns a Yunkai, Zainab, Farhan e aos nossos colaboradores.
