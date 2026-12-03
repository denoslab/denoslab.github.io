---
layout: project
lang: fr
permalink: /fr/projects/lens/
title: "Évaluation multiagent des résumés cliniques selon les rôles"
card_description: "LENS est un pipeline multiagent sensible aux rôles qui évalue les résumés cliniques à l’aide de LLM à poids ouverts."
description: "LENS est un pipeline multiagent sensible aux rôles, conçu par le DENOS Lab, qui évalue les résumés cliniques à l’aide de grands modèles de langage à poids ouverts."
lead: "Un pipeline multiagent sensible aux rôles qui évalue les résumés cliniques à l’aide de grands modèles de langage à poids ouverts."
---

Un résumé clinique n’est utile que si le lecteur peut se fier à ce qui en a été omis. LENS évalue les résumés au moyen d’un pipeline de grands modèles de langage à poids ouverts, chaque agent lisant le même texte du point de vue d’un rôle professionnel différent. La qualité ne se réduit pas à un seul chiffre. Ce qu’un résumé doit transmettre dépend de la personne qui le lit et de ce qu’elle doit faire ensuite, si bien que LENS note le texte au moyen de plusieurs évaluateurs sensibles aux rôles plutôt que de le ramener à un verdict unique.

Les modèles à poids ouverts rendent l’évaluation reproductible et lui permettent de s’exécuter à l’intérieur d’un réseau hospitalier où un modèle hébergé n’est pas envisageable. LENS complète les jugements humains que le laboratoire a recueillis dans ses travaux sur la synthèse automatique, dont un outil conçu pour recueillir les évaluations de médecins sur des dossiers de patients résumés, et il s’applique aux propres systèmes de synthèse du laboratoire, parmi lesquels un système en deux étapes qui condense hors ligne les dossiers des urgences sur des appareils embarqués.
