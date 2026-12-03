---
layout: project
lang: fr
permalink: /fr/projects/starfish/
title: "Partage de données de santé sécurisé, transactionnel et agentique"
card_description: "STARFISH est un cadre sécurisé et interopérable de partage mondial des données de santé qui permet aux personnes de garder le contrôle de leurs données tout en rendant possible une recherche conforme."
description: "STARFISH est un cadre du DENOS Lab pour un partage des données de santé sécurisé, interopérable et contrôlé par chaque personne. Sa composante d’apprentissage fédéré, Starfish-FL, est à code source ouvert et publiée dans ACM Transactions on Computing for Healthcare."
lead: "Un cadre sécurisé et interopérable de partage mondial des données de santé qui permet aux personnes de garder le contrôle de leurs données tout en rendant possible une recherche conforme."
links:
  - label: "Starfish-FL sur GitHub"
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: "Lire l’article"
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: "Référence de l’API"
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte, Tolulope Sajobi et Bijoy Menon, Département des neurosciences cliniques et Département des sciences de la santé communautaire, Université de Calgary."
  - "Jiayu Zhou, École d’information, Université du Michigan."
---

Les données de santé ont le plus de valeur là où elles sont le plus difficiles à déplacer. STARFISH aborde cette réalité comme un problème de conception plutôt que comme un problème juridique, en bâtissant un cadre dans lequel les hôpitaux et les établissements de recherche peuvent mener des analyses ensemble pendant que chaque dossier reste là où il a été recueilli et que la personne qu’il décrit garde le contrôle de son utilisation.

Starfish-FL en est la composante d’apprentissage et d’analyse fédérés, à code source ouvert sous licence Apache 2.0 et publiée dans ACM Transactions on Computing for Healthcare. L’apprentissage fédéré (FL) permet déjà aux établissements d’entraîner des modèles sans regrouper les dossiers des patients, mais l’orchestration, le suivi et l’interprétation d’une analyse fédérée sont restés hors de portée des biostatisticiens et des cliniciens qui en ont le plus besoin. Starfish-FL comble cet écart grâce à une infrastructure d’agents à plusieurs niveaux bâtie autour d’un seul invariant de sécurité. Le grand modèle de langage joue un rôle consultatif et ne peut déclencher seul aucune action lourde de conséquences. Un agent d’expérimentation autonome mène des expériences de bout en bout au moyen d’outils en ligne de commande, un agent routeur intégré gère l’agrégation adaptative, l’arrêt anticipé et le triage des défaillances, et des crochets d’agent contrôleur produisent, pour les personnes qui exploitent chaque site, des résumés par site, des signalements de valeurs aberrantes et des signaux de convergence.

Trois politiques de sécurité hybrides, nommées SafeStop, SafeAggregate et SafeTriage, soumettent chaque exclusion de site, chaque arrêt anticipé et chaque action de reprise à des conditions préalables déterministes, de sorte qu’une erreur du modèle de langage ne peut pas faire basculer le système dans un état dangereux. Chaque fonction agentique s’active sur demande et se replie sur l’apprentissage fédéré standard lorsqu’elle est désactivée. La plateforme offre 21 implémentations de tâches en Python et en R, de la régression logistique et du modèle à risques proportionnels de Cox aux courbes de Kaplan-Meier, aux modèles de Poisson et binomiaux négatifs, à la régression censurée et à l’imputation multiple, chacune dotée de diagnostics statistiques intégrés afin que les chercheuses et chercheurs puissent continuer à travailler dans le langage qu’ils utilisent déjà.

La même approche a été appliquée à des données d’essai réelles, reproduisant par analyse fédérée les résultats de non-infériorité de l’essai multicentrique AcT sur l’AVC sans regrouper les dossiers des patients.
