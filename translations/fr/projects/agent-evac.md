---
layout: project
lang: fr
permalink: /fr/projects/agent-evac/
title: "Simulation agentique des évacuations lors de feux de forêt"
card_description: "AgentEvac est un simulateur agentique des évacuations lors de feux de forêt qui couple la simulation de trafic SUMO à des agents pilotés par des grands modèles de langage (LLM) suivant le modèle de décision des actions de protection (PADM)."
description: "AgentEvac est un simulateur agentique des évacuations lors de feux de forêt conçu par le DENOS Lab, qui couple la simulation de trafic SUMO à des agents fondés sur de grands modèles de langage suivant le modèle de décision des actions de protection (PADM)."
lead: "Un simulateur agentique des évacuations lors de feux de forêt qui couple la simulation de trafic SUMO à des agents fondés sur de grands modèles de langage suivant le modèle de décision des actions de protection (PADM)."
---

AgentEvac simule l’évacuation lors d’un feu de forêt comme une population de ménages qui décident de la conduite à tenir. Chaque agent est piloté par un grand modèle de langage et raisonne selon le modèle de décision des actions de protection (PADM), le cadre comportemental qui décrit la façon dont les gens remarquent une alerte, interprètent la menace qu’elle annonce et choisissent une action de protection. Ces décisions deviennent des déplacements de véhicules dans SUMO, un simulateur de trafic à code source ouvert, de sorte que le moment où un ménage choisit de partir se traduit en charge sur un véritable réseau routier.

Coupler les deux réunit le comportement et le trafic dans un même modèle, au lieu d’injecter une courbe de départs fixe dans une simulation de réseau. L’objectif est d’étudier comment le moment des alertes, les départs échelonnés et le guidage des itinéraires modifient le temps dont une collectivité a besoin pour évacuer, et de repérer où un plan qui semble solide sur papier produit une congestion qui prive les gens de la marge dont ils disposaient.
