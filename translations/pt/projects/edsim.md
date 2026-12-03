---
layout: project
lang: pt
permalink: /pt/projects/edsim/
title: "Simulação agêntica das operações de um pronto-socorro"
card_description: "O EDSim é uma simulação de um pronto-socorro baseada em grandes modelos de linguagem, com agentes autônomos que representam pacientes, profissionais de enfermagem e médicos."
description: "O EDSim é uma simulação de um pronto-socorro desenvolvida pelo DENOS Lab e baseada em grandes modelos de linguagem, com agentes autônomos que representam pacientes, profissionais de enfermagem e médicos, usada para identificar gargalos e testar mudanças operacionais sem interferir no atendimento real."
lead: "Uma simulação de um pronto-socorro baseada em grandes modelos de linguagem, com agentes autônomos que representam pacientes, profissionais de enfermagem e médicos."
links:
  - label: "EDSim no GitHub"
    url: https://github.com/denoslab/edsim
  - label: "Assistir à demonstração"
    url: "https://www.youtube.com/watch?v=FakLPb3d83s&t=3s"
---

O EDSim modela um pronto-socorro como uma população de agentes autônomos. Os pacientes chegam com suas queixas e seus históricos, a equipe de enfermagem faz a triagem e o monitoramento, e os médicos solicitam exames e decidem o encaminhamento, cada agente guiado por um grande modelo de linguagem que lê o estado do serviço e age de acordo com ele. A simulação abrange o setor inteiro, e não um único atendimento, de modo que as filas, as passagens de caso e as esperas que moldam um plantão real emergem do que os agentes fazem uns aos outros.

Simular o pronto-socorro permite experimentar uma mudança antes que ela chegue aos pacientes. A composição das equipes, as regras de triagem e a alocação de leitos podem variar de uma execução para outra para mostrar onde estão os gargalos e quais mudanças de fato alteram os indicadores, um trabalho difícil de fazer em um serviço em funcionamento sem interferir no atendimento.

O EDSim se soma aos demais trabalhos do laboratório sobre atendimento de emergência, entre eles uma avaliação comparativa de pequenos modelos de linguagem para apoio à decisão em prontos-socorros e um estudo sobre como a inteligência artificial agêntica atenta ao fator humano poderia transformar os fluxos de trabalho do atendimento de emergência. O simulador é de código aberto e vem acompanhado de um vídeo curto que percorre uma execução completa.
