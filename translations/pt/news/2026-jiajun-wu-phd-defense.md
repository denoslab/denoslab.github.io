---
layout: event
lang: pt
title: Jiajun Wu defende com sucesso sua tese de doutorado
permalink: /pt/news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: 23 de nov. de 2026
description: 'Jiajun Wu, candidato a doutorado do DENOS Lab, defendeu com sucesso sua tese, Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment, na Universidade de Calgary em 23 de novembro de 2026.'
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: Jiajun Wu fazendo sinal de positivo ao lado do Dr. Steve Drew e de membros da banca examinadora, com os examinadores remotos em uma chamada de Zoom projetada atrás deles
hero_caption: Jiajun Wu, o segundo a partir da direita, após sua defesa de doutorado com o Dr. Steve Drew, ao centro, e a banca examinadora presencialmente e pelo Zoom.
---
CALGARY. [Jiajun Wu](/pt/team/jiajun-wu/), candidato a doutorado do DENOS Lab, defendeu com sucesso sua tese de doutorado na segunda-feira, 23 de novembro, no Departamento de Engenharia Elétrica e de Software da Escola de Engenharia Schulich da Universidade de Calgary. Ele se torna o primeiro doutor formado pelo DENOS Lab.

Sua tese, *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment*, parte de um problema prático. O aprendizado federado (FL) permite que dispositivos da Internet das Coisas (IoT) treinem um modelo compartilhado enquanto seus dados permanecem no dispositivo, mas muitos deles funcionam a bateria e só podem gastar no treinamento uma pequena parcela de sua bateria, de seu processador e de seu enlace sem fio. A tese trata esse orçamento como uma restrição de primeira ordem e acompanha o modelo por toda a sua vida, das rodadas de treinamento ao dispositivo que por fim o coloca em serviço.

A primeira parte pergunta como fazer o treinamento durar sob limites de energia sem abrir mão da acurácia. O FedLE agrupa os dispositivos uma única vez por similaridade de modelo e favorece, em cada grupo, os que têm mais bateria restante, o que mantém a rede viva por mais rodadas, e sua extensão para periódico, o FedBCS, traça o perfil de cada dispositivo a partir da última camada de seu modelo e acrescenta um parâmetro que troca acurácia por vida útil. A segunda parte enfrenta o que acontece quando dispositivos de baixo orçamento saem de vez e o modelo global deriva em direção aos de alto orçamento que permanecem. O Slack decide quem o servidor escolhe para que cada grupo de dados mantenha uma parcela de cada rodada, e o FedSlack corrige a deriva por cluster para que os dispositivos que saíram continuem representados, obtendo a melhor acurácia média em todas as configurações de FedAvg testadas e preservando a taxa de convergência do FedAvg.

A terceira parte acompanha o modelo depois do treinamento. O FL-MAESTRO usa um agente baseado em um grande modelo de linguagem para planejar, em tempo de execução, a topologia, os recursos dos clientes e a agregação de cada rodada, reduzindo a energia desperdiçada por rodada a uma fração da registrada pelas linhas de base, com a mesma acurácia. O Quantize with Care audita um modelo novamente depois que ele é comprimido para a implantação, e o benchmark LegitOnEdge pontua um agente de modelo de linguagem em conjunto com a placa que o executa, mostrando que o mesmo modelo pode ter sucesso em uma estação de trabalho e desabar em um dispositivo embarcado.

O trabalho aparece em artigos de primeira autoria na ACM Computing Surveys, no IEEE ICC, no IEEE GLOBECOM, no IEEE AIoT e no workshop SLM-Agents do NeurIPS, com outros artigos de periódico em revisão.

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Jiajun Wu e o Dr. Steve Drew em pé, lado a lado, diante de uma estante de livros na sala do Dr. Drew" caption="Jiajun Wu com seu orientador, o Dr. Steve Drew." class="event-figure--portrait" %}

A pesquisa de Jiajun vai além da tese e alcança o apoio à decisão clínica, área em que ele lidera os trabalhos do laboratório em sumarização de prontuários de pacientes e em benchmarking de pequenos modelos de linguagem para prontos-socorros. Todo o laboratório se orgulha do que ele construiu ao longo do doutorado. Parabéns, Dr. Wu!
