---
layout: event
lang: pt
title: Hossein KhademSohi defende com sucesso sua tese de doutorado
permalink: /pt/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 26 de nov. de 2026
description: 'Hossein KhademSohi, candidato a doutorado do DENOS Lab, defendeu com sucesso sua tese, Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems, na Universidade de Calgary em 26 de novembro de 2026.'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi sorrindo diante de uma chamada de Zoom projetada com os examinadores remotos, ao lado do Dr. Steve Drew e de integrantes do laboratório
hero_caption: Hossein KhademSohi, ao centro, após sua defesa de doutorado com o Dr. Steve Drew, o segundo a partir da direita, integrantes do laboratório e a banca examinadora pelo Zoom.
---
CALGARY. [Hossein KhademSohi](/pt/team/hossein-khademsohi/), candidato a doutorado do DENOS Lab, defendeu com sucesso sua tese de doutorado na quinta-feira, 26 de novembro, no Departamento de Engenharia Elétrica e de Software da Escola de Engenharia Schulich da Universidade de Calgary. Coorientado pelo Dr. Steve Drew e pelo Dr. Hadi Hemmati, ele se torna o segundo doutor formado pelo DENOS Lab.

Sua tese, *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems*, parte do fato de que os dispositivos diferem em memória, poder de computação e dados. Uma rede completa pode ser cara demais para um dispositivo pequeno, e no aprendizado federado (FL) os clientes que treinam juntos enviam atualizações que ajudam o modelo compartilhado de forma desigual. Medir essa ajuda é lento e difícil de fazer bem, e a tese pergunta como medi-la com eficiência e depois deixar que ela decida quem treina, em qual modelo e quanto pesa cada atualização.

O primeiro estudo trata de um único dispositivo. O SelfXit aprende saídas antecipadas a partir das saídas de um modelo pré-treinado fixo sobre entradas não rotuladas, com a busca de arquitetura neural (NAS) escolhendo o desenho das saídas, de modo que uma entrada deixa a rede assim que a predição é confiável. Na ResNet-50 com o CIFAR-100, ele precisa de 58% menos operações com uma queda de menos de dois pontos na acurácia, sem exigir dados rotulados após a implantação. O segundo estudo, FedOwen, volta-se para muitos clientes treinando um mesmo modelo. Pontuar todas as combinações de envios dos clientes com valores de Shapley cresce exponencialmente com o número de clientes, por isso o FedOwen amostra as combinações com a amostragem de Owen, reaproveita pontuações repetidas e alimenta com o resultado um bandido multibraço que equilibra o histórico de contribuições com a exploração de clientes raramente selecionados. Ele alcançou a maior acurácia final em 28 das 30 configurações de conjunto de dados e partição.

O terceiro estudo, SNOWFL, lida com clientes que não conseguem todos treinar o mesmo modelo. Ele atribui crédito a cada faixa de tamanho de modelo e a cada cliente dentro dela, e então usa esse crédito para escolher os participantes e redistribuir os tamanhos de seus modelos, obtendo acurácia média superior à das sete linhas de base nas oito configurações testadas. O quarto estudo leva a ideia a uma tarefa real de software, em que empresas fazem em conjunto o ajuste fino de adaptadores LoRA para o reparo automático de programas enquanto seu código permanece privado. Ponderar cada adaptador por sua contribuição medida permitiu ao Gemma-3-27B resolver 25 issues no SWE-bench-Live, contra 20 da linha de base, um ganho relativo de 25%.

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi e o Dr. Steve Drew em pé, lado a lado, entre as mesas do DENOS Lab" caption="Hossein KhademSohi com seu orientador, o Dr. Steve Drew." class="event-figure--portrait" %}

A produção mais ampla de Hossein inclui o SelfXit, na Transactions on Machine Learning Research (TMLR), e o FedVSR, um método de super-resolução de vídeo federada agnóstico ao modelo, na ACM MMSys. Todo o laboratório se orgulha do que ele construiu ao longo do doutorado. Parabéns, Dr. KhademSohi!
