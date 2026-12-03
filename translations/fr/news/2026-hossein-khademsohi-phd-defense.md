---
layout: event
lang: fr
title: Hossein KhademSohi soutient avec succès sa thèse de doctorat
permalink: /fr/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 26 nov. 2026
description: 'Hossein KhademSohi, candidat au doctorat au DENOS Lab, a soutenu avec succès sa thèse intitulée Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems à l’Université de Calgary le 26 novembre 2026.'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi souriant devant un appel Zoom projeté avec les examinateurs à distance, aux côtés du Dr Steve Drew et de membres du laboratoire
hero_caption: Hossein KhademSohi, au centre, après sa soutenance de doctorat avec le Dr Steve Drew, deuxième à partir de la droite, des membres du laboratoire et le jury d’examen sur Zoom.
---
CALGARY. [Hossein KhademSohi](/fr/team/hossein-khademsohi/), candidat au doctorat au DENOS Lab, a soutenu avec succès sa thèse de doctorat le jeudi 26 novembre au Département de génie électrique et logiciel de l’École d’ingénierie Schulich de l’Université de Calgary. Codirigé par le Dr Steve Drew et le Dr Hadi Hemmati, il devient le deuxième diplômé au doctorat du DENOS Lab.

Sa thèse, *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems*, part du constat que les appareils diffèrent par leur mémoire, leur puissance de calcul et leurs données. Un réseau complet peut se révéler trop coûteux pour un petit appareil, et en apprentissage fédéré (FL), les clients qui s’entraînent ensemble envoient des mises à jour qui n’aident pas le modèle partagé de façon égale. Mesurer cette contribution est lent et difficile à faire correctement, et la thèse cherche à la mesurer efficacement, puis à s’en servir pour décider qui s’entraîne, sur quel modèle, et quel poids accorder à chaque mise à jour.

La première étude porte sur un seul appareil. SelfXit apprend des sorties anticipées à partir des sorties d’un modèle préentraîné figé sur des entrées non étiquetées, la recherche d’architecture neuronale (NAS) choisissant la conception des sorties, de sorte qu’une entrée quitte le réseau dès que la prédiction est fiable. Sur ResNet-50 avec CIFAR-100, la méthode requiert 58 % moins d’opérations pour une baisse de précision inférieure à deux points, sans aucune donnée étiquetée après le déploiement. La deuxième étude, FedOwen, s’intéresse à de nombreux clients qui entraînent un même modèle. Évaluer chaque combinaison de mises à jour des clients au moyen des valeurs de Shapley croît de façon exponentielle avec le nombre de clients. FedOwen échantillonne donc les combinaisons par échantillonnage d’Owen, réutilise les notes déjà calculées et transmet le résultat à un bandit manchot à plusieurs bras qui équilibre l’historique des contributions et l’exploration des clients rarement sélectionnés. La méthode a atteint la meilleure précision finale dans 28 des 30 configurations de jeux de données et de partitions.

La troisième étude, SNOWFL, traite le cas de clients qui ne peuvent pas tous entraîner le même modèle. Elle attribue une contribution à chaque palier de taille de modèle et à chaque client qui en fait partie, puis s’en sert pour choisir les participants et réattribuer la taille de leurs modèles, obtenant une précision moyenne supérieure aux sept méthodes de référence dans les huit configurations testées. La quatrième étude applique l’idée à une tâche logicielle réelle, où des entreprises affinent conjointement des adaptateurs LoRA pour la réparation automatique de programmes tout en gardant leur code privé. En pondérant chaque adaptateur selon sa contribution mesurée, Gemma-3-27B a résolu 25 problèmes sur SWE-bench-Live, contre 20 pour la méthode de référence, soit un gain relatif de 25 %.

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi et le Dr Steve Drew debout parmi les bureaux du DENOS Lab" caption="Hossein KhademSohi avec son directeur de thèse, le Dr Steve Drew." class="event-figure--portrait" %}

Les autres travaux de Hossein comprennent SelfXit, paru dans Transactions on Machine Learning Research (TMLR), et FedVSR, une méthode de super-résolution vidéo fédérée indépendante du modèle, présentée à ACM MMSys. Tout le laboratoire est fier de ce qu’il a accompli au cours de son doctorat. Félicitations, Dr KhademSohi !
