---
layout: event
lang: fr
title: Jialin Yang présente D-RPC à NeurIPS 2026 à Atlanta
seo_title: Jialin Yang présente Structural Rationale Distillation à NeurIPS 2026 à Atlanta
permalink: /fr/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 9 déc. 2026
description: Jialin Yang, doctorant au DENOS Lab, a présenté Structural Rationale Distillation via Reasoning Space Compression à NeurIPS 2026 à Atlanta, avec Jiankun Wang, de l’Université du Michigan, premier auteur à parts égales.
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang portant son badge NeurIPS, debout à côté de l’affiche D-RPC, avec derrière lui le schéma du pipeline et les tableaux de résultats"
hero_caption: "Jialin Yang à côté de l’affiche D-RPC."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">Lire la prépublication D-RPC sur arXiv</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">Voir l’article dans le programme de NeurIPS 2026</a>
</p>

ATLANTA. [Jialin Yang](/fr/team/jialin-yang/), doctorant au DENOS Lab, a présenté ce mois-ci l’article du laboratoire, [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139), à NeurIPS 2026 à Atlanta. NeurIPS, la Conference on Neural Information Processing Systems, est l’une des tribunes les plus sélectives de la recherche en intelligence artificielle. Yang se tenait devant l’affiche avec Jiankun Wang, de l’Université du Michigan, premier auteur à parts égales, et tous deux ont expliqué aux visiteurs comment un petit modèle de langage apprend mieux à raisonner lorsque son enseignant explique toujours de la même manière des problèmes semblables.

L’article, [accepté à la conférence principale en septembre](/fr/news/2026-neurips-d-rpc/), porte sur la manière dont les grands modèles de langage (LLM) sont distillés en modèles compacts. Un petit modèle élève est habituellement entraîné sur des milliers de solutions détaillées rédigées par un grand modèle enseignant, et l’enseignant résout rarement deux problèmes semblables de la même manière. La méthode de l’équipe, la distillation par compression des chemins de raisonnement, ou D-RPC, comprime les structures de raisonnement de l’enseignant dans une banque compacte de chemins de raisonnement réutilisables avant l’entraînement de l’élève. Pour chaque nouvelle question, l’enseignant récupère un chemin approprié et le suit, de sorte que les problèmes semblables reçoivent des explications semblables et que l’élève apprend des stratégies réutilisables.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang et Jiankun Wang debout de part et d’autre de leur affiche de recherche, Structural Rationale Distillation via Reasoning Space Compression, sur le panneau A410 dans la salle des affiches de NeurIPS" caption="Le doctorant Jialin Yang, à gauche, et Jiankun Wang, de l’Université du Michigan, premier auteur à parts égales, avec leur affiche à NeurIPS 2026 à Atlanta." %}

L’affiche reprenait les principaux résultats. Avec Llama 3.1 8B Instruct de Meta comme élève, D-RPC a obtenu une moyenne de 73,75 % sur cinq bancs d’essai de raisonnement mathématique et de sens commun, contre 70,16 % pour la distillation par chaîne de pensée classique. Avec le beaucoup plus petit Qwen 3 1.7B, la méthode a porté la précision sur MATH, un banc d’essai de niveau compétition, à 59,72 %, contre 49,21 %. Une banque de taille intermédiaire a donné les meilleurs résultats, comme le prévoit l’analyse PAC-Bayes de l’article.

Yang est dirigé par le directeur du laboratoire, le [Dr Steve Drew](/fr/team/steve-drew/), et codirigé par le Dr Henry Leung, tous deux coauteurs de l’article. Les autres auteurs sont le Dr Jiayu Zhou, de l’Université du Michigan, et le [Dr Jiajun « Gerry » Wu](/fr/team/jiajun-wu/), qui a [soutenu sa thèse de doctorat](/fr/news/2026-jiajun-wu-phd-defense/) au laboratoire en novembre. Dans un message publié après la conférence, Yang a remercié ses deux directeurs pour leur « soutien constant, leurs encouragements et leur mentorat », Zhou pour ses « conseils éclairants tout au long de cette recherche », ainsi que Wang et Wu pour leurs contributions et leur collaboration.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang souriant, le pouce levé, devant l’affiche D-RPC sur le panneau A410" caption="Jiankun Wang, de l’Université du Michigan, premier auteur à parts égales, devant l’affiche." %}

« Ce fut une expérience enrichissante d’échanger avec des chercheurs du monde entier, de partager des idées et de découvrir les plus récentes avancées en IA », a écrit Yang. Il a aussi remercié toutes les personnes qui se sont arrêtées devant l’affiche et ont fait part de leurs commentaires, et il a dit avoir hâte de poursuivre cette recherche et d’explorer de nouvelles occasions de collaboration.

D-RPC est la plus récente étape du programme de Yang sur la compression du raisonnement des grands modèles dans des modèles plus petits, qui s’inscrit dans les recherches plus larges du laboratoire sur l’apprentissage distribué, la simulation agentique et le raisonnement. Des modèles plus petits qui raisonnent bien peuvent fonctionner sur du matériel modeste, plus près de l’endroit où résident les données, ce qui importe dans les contextes sensibles en matière de confidentialité, comme les soins de santé, où se déroule une grande partie des travaux du laboratoire. Félicitations à Jialin et à tous les coauteurs !
