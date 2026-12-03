---
layout: project
lang: fr
permalink: /fr/projects/federated-learning-edge-orchestration/
title: "Apprentissage fédéré pour l’orchestration des services en périphérie"
card_description: "À mesure que l’apprentissage fédéré (FL) se répand sur des infrastructures hétérogènes, une convergence lente entraîne une consommation d’énergie excessive dans l’infonuagique et sur les appareils périphériques alimentés par batterie. Nous concevons des méthodes de FL qui attribuent un budget aux clients selon leur disponibilité et leur empreinte carbone, et qui orientent l’orchestration nuage-périphérie vers des déploiements résilients en conditions réelles."
description: "Le DENOS Lab conçoit des méthodes d’apprentissage fédéré qui attribuent un budget aux clients selon leur disponibilité et leur empreinte carbone, et qui orientent l’orchestration des services nuage-périphérie vers des déploiements résilients en conditions réelles."
lead: "Des méthodes d’apprentissage fédéré qui attribuent un budget aux clients selon leur disponibilité et leur empreinte carbone, et qui orientent l’orchestration nuage-périphérie vers des déploiements résilients en conditions réelles."
---

À mesure que l’apprentissage fédéré (FL) se répand sur des infrastructures hétérogènes, une convergence lente entraîne une consommation d’énergie excessive dans l’infonuagique et sur les appareils périphériques alimentés par batterie. Le laboratoire conçoit des méthodes de FL qui attribuent un budget aux clients selon leur disponibilité et leur empreinte carbone, et qui orientent l’orchestration nuage-périphérie vers des déploiements résilients en conditions réelles.

Trois axes traversent ces travaux. La **sélection des clients** détermine qui s’entraîne et à quel moment, avec la prolongation de la durée de vie des réseaux IoT alimentés par batterie dans FedLE, des budgets de disponibilité qui renoncent à supposer que chaque client est joignable à chaque ronde, et un échantillonnage d’Owen qui rend l’estimation des contributions assez rapide pour servir pendant l’entraînement. L’**adaptation des modèles** modifie ce que reçoit chaque client, en ajustant la taille du modèle au profil carbone et à l’emplacement du client dans FedGreen et en attribuant la taille de façon dynamique pour gagner en efficacité énergétique. L’**orchestration** porte ces résultats jusqu’à la couche de la plateforme, où la prédiction fédérée de l’énergie consommée par les charges de travail permet à des ordonnanceurs de conteneurs comme Kubernetes de tenir compte du carbone sans centraliser les données opérationnelles d’aucune entreprise.

Sous ces trois axes se trouve la question de la façon dont le réseau façonne l’entraînement fédéré, examinée pour l’informatique en périphérie dans une revue publiée dans ACM Computing Surveys et poussée à sa limite dans les réseaux aériens et spatiaux, où la connectivité est intermittente et où les clients diffèrent bien davantage les uns des autres que dans un centre de données.
