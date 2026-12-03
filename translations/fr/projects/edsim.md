---
layout: project
lang: fr
permalink: /fr/projects/edsim/
title: "Simulation agentique des opérations d’un service d’urgence"
card_description: "EDSim est une simulation d’un service d’urgence fondée sur de grands modèles de langage, avec des agents autonomes représentant les patients, le personnel infirmier et les médecins."
description: "EDSim est une simulation d’un service d’urgence conçue par le DENOS Lab et fondée sur de grands modèles de langage, avec des agents autonomes représentant les patients, le personnel infirmier et les médecins, afin de repérer les goulots d’étranglement et de mettre à l’essai des changements opérationnels sans perturber les soins réels."
lead: "Une simulation d’un service d’urgence fondée sur de grands modèles de langage, avec des agents autonomes représentant les patients, le personnel infirmier et les médecins."
links:
  - label: "EDSim sur GitHub"
    url: https://github.com/denoslab/edsim
  - label: "Voir la démonstration"
    url: "https://www.youtube.com/watch?v=FakLPb3d83s&t=3s"
---

EDSim modélise un service d’urgence comme une population d’agents autonomes. Les patients arrivent avec leurs motifs de consultation et leurs antécédents, le personnel infirmier les trie et les surveille, et les médecins prescrivent des examens et décident de leur orientation, chaque agent étant piloté par un grand modèle de langage qui lit l’état du service et agit en conséquence. La simulation couvre l’ensemble du service plutôt qu’une seule rencontre clinique, si bien que les files d’attente, les transferts et les délais qui façonnent un vrai quart de travail émergent de ce que les agents font les uns aux autres.

Simuler le service permet de mettre un changement à l’essai avant qu’il n’atteigne les patients. La composition des équipes, les règles de triage et l’attribution des lits peuvent varier d’une exécution à l’autre afin de montrer où se situent les goulots d’étranglement et quels changements font réellement bouger les indicateurs, un travail difficile à mener dans un service en activité sans perturber les soins.

EDSim s’inscrit aux côtés des autres travaux du laboratoire sur les soins d’urgence, notamment une évaluation comparative de petits modèles de langage pour l’aide à la décision aux urgences et une étude sur la façon dont une intelligence artificielle agentique attentive à l’humain pourrait transformer les flux de travail des soins d’urgence. Le simulateur est à code source ouvert et s’accompagne d’une courte vidéo qui présente une exécution complète.
