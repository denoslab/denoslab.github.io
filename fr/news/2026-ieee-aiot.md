---
layout: event
lang: fr
title: Trois articles du DENOS Lab acceptés à IEEE AIoT 2026 à Kobe
seo_title: Trois articles du DENOS Lab à IEEE AIoT 2026 à Kobe, au Japon
permalink: /fr/news/2026-ieee-aiot/
date: 2026-10-16
display_date: 16 oct. 2026
description: Trois articles du DENOS Lab sont acceptés au 2026 IEEE Annual Congress on Artificial Intelligence of Things à Kobe, au Japon, sous la direction de Yunkai Bao sur la prédiction décentralisée de trajectoires en cas de connectivité défaillante, de Jiajun Wu sur la frontière de quantification sûre pour le désapprentissage fédéré, et de Farhan Abbas sur l’utilisation des LLM pour surveiller l’oubli catastrophique dans l’apprentissage fédéré continu en périphérie.
hero: /images/news/20261016-ieee-aiot/kobe-harbour.jpg
hero_alt: Le front de mer de Kobe la nuit, avec la grande roue illuminée, la tour du port de Kobe, le complexe commercial Mosaic et la silhouette de la ville qui se reflète dans l’eau
hero_caption: Kobe, au Japon, où IEEE AIoT 2026 se tiendra à l’hôtel Kobe Portopia du 14 au 16 décembre. Image tirée du site Web de la conférence.
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.ieee-aiot.org/2026/" target="_blank" rel="noopener">Site Web d’IEEE AIoT 2026</a>
</p>

CALGARY. Trois articles du DENOS Lab ont été acceptés au 2026 IEEE Annual Congress on Artificial Intelligence of Things (IEEE AIoT), qui se tiendra à Kobe, au Japon, du 14 au 16 décembre. Coparrainée sur le plan technique par l’IEEE, la conférence réunit des chercheurs qui travaillent à la rencontre de l’apprentissage automatique et des réseaux de capteurs, de véhicules et d’appareils en périphérie, et les trois articles du DENOS Lab abordent sous des angles différents une même question pratique. Comment un système d’apprentissage peut-il continuer de fonctionner lorsque les appareils sur lesquels il s’exécute sont petits, connectés par intermittence ou en train de tomber en panne sans bruit ?

Le premier article, *Decentralized Maneuver-Prototype Gossip for Trajectory Prediction under Intermittent Connectivity and Faulty Nodes*, est dirigé par le doctorant [Yunkai Bao](/fr/team/yunkai-bao/) avec le Dr Xin Wang et le directeur du laboratoire, le [Dr Steve Drew](/fr/team/steve-drew/), et a été accepté dans le volet ECFIoT. Prédire où les véhicules ou robots voisins se déplaceront ensuite est plus facile lorsque les agents peuvent apprendre les uns des autres, mais la solution habituelle repose sur un serveur central auquel chaque nœud fait rapport. Les travaux de Bao font plutôt échanger aux nœuds des prototypes compacts de manœuvres de conduite directement avec leurs voisins par commérage, le protocole pair à pair dans lequel l’information se propage d’un saut à la fois, et étudient la robustesse de cet échange lorsque les liens se coupent et se rétablissent et que certains nœuds transmettent des informations erronées. Ils prolongent les recherches de Bao sur un apprentissage fédéré qui tient compte de la fréquence à laquelle un appareil est réellement joignable.

{% include figure.html src="/images/news/20261016-ieee-aiot/ieee-iot-logos.png" alt="Le logo de l’IEEE à côté du logo IEEE Internet of Things" caption="IEEE AIoT 2026 est coparrainée sur le plan technique par l’IEEE et se tient sous la bannière IEEE Internet of Things." link="none" %}

Le deuxième, *Quantize with Care: Mapping the Safe-Deployment Boundary for Federated Unlearning on AIoT*, est dirigé par le candidat au doctorat [Jiajun « Gerry » Wu](/fr/team/jiajun-wu/) avec Xiaoguang Niu, le Dr Henry Leung et Drew, dans le volet STPAioT. Le désapprentissage fédéré permet à un modèle entraîné sur de nombreux appareils d’oublier la contribution d’un participant, comme l’exigent de plus en plus les règles sur la protection de la vie privée. La quantification réduit la taille d’un modèle pour qu’il tienne sur un petit appareil. L’article de Wu cherche jusqu’où un modèle peut être quantifié avant que le désapprentissage cesse d’être fiable, et cartographie la frontière à l’intérieur de laquelle les deux techniques peuvent être déployées ensemble en toute sécurité.

Le troisième, *LLM Monitoring for Catastrophic Forgetting in Edge Federated Continual Learning*, est dirigé par [Farhan Abbas](/fr/team/farhan-abbas/), qui s’est joint au laboratoire comme stagiaire d’été en 2026, avec Wu et Drew, dans le volet AAI. Un modèle qui continue d’apprendre à partir d’un flux de nouvelles données en périphérie tend à écraser ce qu’il savait déjà, une défaillance appelée oubli catastrophique, et dans un contexte fédéré, cette perte est difficile à détecter, car personne ne détient l’ensemble des données. L’article confie à un grand modèle de langage le rôle de surveillant, chargé de guetter dans le processus d’entraînement les signes d’un oubli en cours.

Ensemble, les trois articles prolongent les [recherches du laboratoire sur l’apprentissage fédéré](/fr/projects/federated-learning-edge-orchestration/) et son programme plus large en apprentissage distribué, simulation agentique et raisonnement. Chacun traite les contraintes des appareils réels, la connectivité inégale, la mémoire limitée et les données changeantes comme le problème à résoudre plutôt que comme un inconvénient à écarter par hypothèse. L’équipe présentera ces travaux à Kobe en décembre.
