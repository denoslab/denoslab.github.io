---
layout: project
lang: pt
permalink: /pt/projects/starfish/
title: "Compartilhamento de dados de saúde seguro, transacionável e agêntico"
card_description: "O STARFISH é um framework seguro e interoperável para o compartilhamento global de dados de saúde que permite às pessoas controlar seus dados e, ao mesmo tempo, viabiliza pesquisas em conformidade com as normas."
description: "O STARFISH é um framework do DENOS Lab para o compartilhamento de dados de saúde seguro, interoperável e controlado por cada pessoa. Seu componente de aprendizado federado, o Starfish-FL, é de código aberto e foi publicado na ACM Transactions on Computing for Healthcare."
lead: "Um framework seguro e interoperável para o compartilhamento global de dados de saúde que permite às pessoas controlar seus dados e, ao mesmo tempo, viabiliza pesquisas em conformidade com as normas."
links:
  - label: "Starfish-FL no GitHub"
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: "Ler o artigo"
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: "Referência da API"
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte, Tolulope Sajobi e Bijoy Menon, Departamento de Neurociências Clínicas e Departamento de Ciências da Saúde Comunitária, Universidade de Calgary."
  - "Jiayu Zhou, Escola de Informação, Universidade de Michigan."
---

Os dados de saúde são mais valiosos justamente onde é mais difícil movê-los. O STARFISH trata isso como um problema de projeto, e não jurídico, construindo um framework no qual hospitais e instituições de pesquisa podem realizar análises em conjunto enquanto cada registro permanece onde foi coletado e a pessoa a quem ele se refere mantém o controle sobre seu uso.

O Starfish-FL é o componente de aprendizado e análise federados, de código aberto sob a licença Apache 2.0 e publicado na ACM Transactions on Computing for Healthcare. O aprendizado federado (FL) já permite que instituições treinem modelos sem reunir os registros dos pacientes, mas orquestrar, monitorar e interpretar uma análise federada continuava fora do alcance dos bioestatísticos e clínicos que mais precisam dela. O Starfish-FL preenche essa lacuna com uma infraestrutura de agentes em vários níveis construída em torno de um único invariante de segurança. O grande modelo de linguagem tem papel consultivo e não pode disparar sozinho nenhuma ação de consequência. Um agente de experimentação autônomo conduz experimentos de ponta a ponta por meio de ferramentas de linha de comando, um agente roteador embutido cuida da agregação adaptativa, da parada antecipada e da triagem de falhas, e ganchos do agente controlador produzem resumos por local, sinalizações de valores atípicos e sinais de convergência para as pessoas que operam cada local.

Três políticas de segurança híbridas, chamadas SafeStop, SafeAggregate e SafeTriage, condicionam cada exclusão de local, cada parada antecipada e cada ação de recuperação a pré-condições determinísticas, de modo que um erro do modelo de linguagem não consegue levar o sistema a um estado inseguro. Todo recurso agêntico é opcional e recai no aprendizado federado padrão quando desativado. A plataforma traz 21 implementações de tarefas em Python e em R, da regressão logística e do modelo de riscos proporcionais de Cox às curvas de Kaplan-Meier, aos modelos de Poisson e binomial negativo, à regressão censurada e à imputação múltipla, cada uma com diagnósticos estatísticos integrados para que os pesquisadores possam continuar na linguagem que já utilizam.

A mesma abordagem foi aplicada a dados reais de ensaios clínicos, reproduzindo por análise federada os resultados de não inferioridade do ensaio multicêntrico AcT sobre AVC sem reunir os registros dos pacientes.
