---
layout: event
lang: fr
title: Jiajun Wu soutient avec succès sa thèse de doctorat
permalink: /fr/news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: 23 nov. 2026
description: 'Jiajun Wu, candidat au doctorat au DENOS Lab, a soutenu avec succès sa thèse intitulée Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment à l’Université de Calgary le 23 novembre 2026.'
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: Jiajun Wu lève le pouce à côté du Dr Steve Drew et de membres du jury d’examen, avec des examinateurs à distance sur un appel Zoom projeté derrière eux
hero_caption: Jiajun Wu, deuxième à partir de la droite, après sa soutenance de doctorat avec le Dr Steve Drew, au centre, et le jury d’examen sur place et sur Zoom.
---
CALGARY. [Jiajun Wu](/fr/team/jiajun-wu/), candidat au doctorat au DENOS Lab, a soutenu avec succès sa thèse de doctorat le lundi 23 novembre au Département de génie électrique et logiciel de l’École d’ingénierie Schulich de l’Université de Calgary. Il devient le premier diplômé au doctorat du DENOS Lab.

Sa thèse, *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment*, part d’un problème concret. L’apprentissage fédéré (FL) permet aux appareils de l’Internet des objets (IoT) d’entraîner un modèle partagé tandis que leurs données restent sur l’appareil, mais bon nombre de ces appareils fonctionnent sur batterie et ne peuvent consacrer à l’entraînement qu’une faible part de leur batterie, de leur processeur et de leur liaison sans fil. La thèse traite ce budget comme une contrainte de premier ordre et suit le modèle tout au long de son cycle de vie, des cycles d’entraînement jusqu’à l’appareil qui le sert en fin de compte.

La première partie cherche à faire durer l’entraînement malgré les limites énergétiques sans sacrifier la précision. FedLE regroupe les appareils une seule fois selon la similarité de leurs modèles et favorise, dans chaque groupe, ceux dont la batterie est la plus chargée, ce qui maintient le réseau en vie pendant plus de cycles, et son prolongement en revue, FedBCS, établit le profil de chaque appareil à partir de la dernière couche de son modèle et ajoute un réglage qui échange de la précision contre de la durée de vie. La deuxième partie s’attaque à ce qui se produit lorsque les appareils à faible budget décrochent pour de bon et que le modèle global dérive vers les appareils à budget élevé qui restent. Slack détermine les appareils que choisit le serveur afin que chaque groupe de données conserve sa part de chaque cycle, et FedSlack corrige la dérive par grappe afin que les appareils partis restent représentés, obtenant la meilleure précision moyenne dans toutes les configurations FedAvg testées tout en conservant le taux de convergence de FedAvg.

La troisième partie suit le modèle après l’entraînement. FL-MAESTRO utilise un agent fondé sur un grand modèle de langage pour planifier en cours d’exécution la topologie, les ressources des clients et l’agrégation de chaque cycle, ce qui réduit l’énergie gaspillée par cycle à une fraction de celle des méthodes de référence pour une précision égale. Quantize with Care vérifie de nouveau un modèle une fois compressé pour le déploiement, et le banc d’essai LegitOnEdge évalue un agent fondé sur un modèle de langage conjointement avec la carte qui l’exécute, montrant qu’un même modèle peut réussir sur un poste de travail et s’effondrer sur un appareil embarqué.

Ces travaux ont donné lieu à des articles en premier auteur dans ACM Computing Surveys, IEEE ICC, IEEE GLOBECOM, IEEE AIoT et l’atelier SLM-Agents de NeurIPS, et d’autres articles de revue sont en cours d’évaluation.

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Jiajun Wu et le Dr Steve Drew debout devant une bibliothèque dans le bureau du Dr Drew" caption="Jiajun Wu avec son directeur de thèse, le Dr Steve Drew." class="event-figure--portrait" %}

Les recherches de Jiajun vont au-delà de sa thèse jusqu’à l’aide à la décision clinique, où il dirige les travaux du laboratoire sur la synthèse des dossiers de patients et l’évaluation comparative des petits modèles de langage pour les services d’urgence. Tout le laboratoire est fier de ce qu’il a accompli au cours de son doctorat. Félicitations, Dr Wu !
