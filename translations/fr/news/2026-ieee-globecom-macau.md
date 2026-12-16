---
layout: event
lang: fr
title: Le DENOS Lab présente FL-MAESTRO à IEEE GLOBECOM 2026 à Macao
seo_title: FL-MAESTRO à IEEE GLOBECOM 2026 à Macao | DENOS Lab
permalink: /fr/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 10 déc. 2026
description: Le Dr Steve Drew a présenté FL-MAESTRO, un orchestrateur multi-agents à base de LLM pour l’apprentissage fédéré sous contraintes de ressources, dont le Dr Jiajun Wu est l’auteur principal, à IEEE GLOBECOM 2026 à Macao.
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "Le Dr Steve Drew prenant un égoportrait au poste 14 de la séance interactive d’IEEE GLOBECOM 2026, avec l’affiche FL-MAESTRO sur un grand écran derrière lui et l’article ouvert sur un ordinateur portable"
hero_caption: "Le Dr Steve Drew au poste FL-MAESTRO, lors de la séance interactive d’IEEE GLOBECOM 2026 à Macao."
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">Lire l’article FL-MAESTRO sur arXiv</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">Obtenir le code sur GitHub</a>
</p>

MACAO. Le directeur du laboratoire, le [Dr Steve Drew](/fr/team/steve-drew/), a présenté l’article du DENOS Lab [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518) à IEEE GLOBECOM 2026, l’IEEE Global Communications Conference, qui s’est tenue à Macao du 7 au 11 décembre. Il l’a présenté lors d’une séance interactive le jeudi 10 décembre, avec l’affiche sur un grand écran au poste 14 et l’article ouvert sur un ordinateur portable pour les visiteurs qui voulaient en connaître les détails.

L’auteur principal de l’article est le [Dr Jiajun « Gerry » Wu](/fr/team/jiajun-wu/), qui a [soutenu sa thèse de doctorat](/fr/news/2026-jiajun-wu-phd-defense/) au laboratoire en novembre. Ses coauteurs sont [Zirui Wang](/fr/team/zirui-wang/), étudiant à la maîtrise, le Dr Qiang Ye et Drew, tous du Département de génie électrique et logiciel de l’Université de Calgary, ainsi que le Dr Jiayu Zhou, de l’École d’information de l’Université du Michigan.

L’apprentissage fédéré (FL) entraîne un modèle commun sur des téléphones, des véhicules, des drones et des capteurs sans déplacer leurs données. Sur un vrai réseau en périphérie, ces appareils et leurs liaisons apparaissent et disparaissent, si bien qu’à chaque ronde le serveur doit trancher trois questions à la fois. Il doit choisir la topologie de communication, décider de la quantité de travail confiée à chaque client et retenir la règle qui combine les mises à jour des clients. Les méthodes classiques figent deux de ces trois choix et n’en adaptent qu’un seul. Le coût prend la forme d’énergie gaspillée à chaque ronde, lorsqu’un client dont la batterie est presque vide est admis dans une ronde, s’épuise à entraîner et à téléverser, puis décroche avant que sa mise à jour ne soit utilisée. Dans les expériences de l’article, les méthodes de référence standard perdent ainsi plus de 30 % de l’énergie de leurs rondes.

FL-MAESTRO prend les trois décisions ensemble. Trois agents spécialisés fondés sur de grands modèles de langage (LLM) analysent chacun l’une d’elles, un coordonnateur réunit leurs analyses en une seule décision, et une vérification de faisabilité qui ne fait appel à aucun LLM confirme cette décision avant le lancement de la ronde. Comme l’orchestrateur lit la liste des défaillances prévues par le serveur, il retient les clients dont les mises à jour ne seraient jamais agrégées. Il lit aussi l’état de chaque client sous la forme d’un profil en texte simple, de sorte que le même orchestrateur s’étend à de nouveaux types d’appareils sans modèle énergétique distinct pour chacun.

Sur un banc d’essai CIFAR-10 non IID, FL-MAESTRO égale la précision de la meilleure méthode de référence sensible à l’énergie tout en ramenant l’énergie gaspillée par ronde de plus d’un tiers à presque zéro. Les résultats se maintiennent lorsque le modèle infonuagique GPT-4.1-mini est remplacé par Qwen3.5-35b, un modèle à poids ouverts exécuté localement sur un NVIDIA DGX Spark. L’orchestrateur ne dépend donc pas d’un service infonuagique, ce qui compte partout où les données doivent rester sur place. Les auteurs indiquent que l’avance en précision observée sur trois graines aléatoires va dans le même sens sans être statistiquement significative, et ils réservent les déploiements à plus grande échelle à des travaux futurs. Le code est [ouvert sur GitHub](https://github.com/denoslab/FL-MAESTRO).

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="La porte ouverte d’une salle de bal à côté d’un panneau de l’IEEE Global Communications Conference 2026 annonçant la réunion du comité de rédaction de l’IEEE Internet of Things Journal le jeudi 10 décembre" caption="La salle de la réunion du comité de rédaction de l’IEEE Internet of Things Journal à IEEE GLOBECOM 2026." %}

Le voyage comportait aussi un volet de service éditorial. Drew est rédacteur associé de l’IEEE Internet of Things Journal, et il a pris part à la réunion du comité de rédaction de la revue, tenue à la conférence le même après-midi.

FL-MAESTRO réunit deux volets de la recherche du laboratoire sur l’apprentissage distribué, la simulation agentique et le raisonnement. Il applique des agents LLM à l’orchestration de l’apprentissage fédéré lui-même, afin que l’entraînement sur des appareils en périphérie alimentés par batterie consacre son énergie aux mises à jour qui comptent. Félicitations à Gerry et à tous les coauteurs !
