---
layout: project
lang: pt
permalink: /pt/projects/federated-learning-edge-orchestration/
title: "Aprendizado federado para a orquestração de serviços de borda"
card_description: "À medida que o aprendizado federado (FL) se espalha por infraestruturas heterogêneas, a convergência lenta provoca um consumo excessivo de energia na nuvem e em dispositivos de borda alimentados por bateria. Criamos métodos de FL que atribuem orçamentos aos clientes conforme sua disponibilidade e sua pegada de carbono e que orientam a orquestração entre nuvem e borda rumo a implantações resilientes em condições reais."
description: "O DENOS Lab cria métodos de aprendizado federado que atribuem orçamentos aos clientes conforme sua disponibilidade e sua pegada de carbono e que orientam a orquestração de serviços entre nuvem e borda rumo a implantações resilientes em condições reais."
lead: "Métodos de aprendizado federado que atribuem orçamentos aos clientes conforme sua disponibilidade e sua pegada de carbono e que orientam a orquestração entre nuvem e borda rumo a implantações resilientes em condições reais."
---

À medida que o aprendizado federado (FL) se espalha por infraestruturas heterogêneas, a convergência lenta provoca um consumo excessivo de energia na nuvem e em dispositivos de borda alimentados por bateria. O laboratório cria métodos de FL que atribuem orçamentos aos clientes conforme sua disponibilidade e sua pegada de carbono e que orientam a orquestração entre nuvem e borda rumo a implantações resilientes em condições reais.

Três frentes atravessam esse trabalho. A **seleção de clientes** decide quem treina e quando, com a extensão da vida útil de redes IoT alimentadas por bateria no FedLE, orçamentos de disponibilidade que abandonam a suposição de que todo cliente está acessível em todas as rodadas e a amostragem de Owen, que torna a estimativa de contribuições rápida o bastante para ser usada com o treinamento ainda em andamento. A **adaptação de modelos** muda o que cada cliente recebe, ajustando o tamanho do modelo ao perfil de carbono e à localização do cliente no FedGreen e alocando o tamanho de forma dinâmica em favor da eficiência energética. A **orquestração** leva esses resultados até a camada de plataforma, onde a predição federada da energia consumida pelas cargas de trabalho permite que escalonadores de contêineres como o Kubernetes levem o carbono em conta sem centralizar os dados operacionais de nenhuma empresa.

Por trás das três está a questão de como a rede molda o treinamento federado, examinada para a computação de borda em uma revisão publicada na ACM Computing Surveys e levada ao limite em redes aéreas e espaciais, onde a conectividade é intermitente e os clientes diferem entre si muito mais do que em um data center.
