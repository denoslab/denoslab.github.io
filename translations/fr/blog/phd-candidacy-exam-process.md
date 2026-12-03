---
layout: post
lang: fr
permalink: /fr/blog/phd-candidacy-exam-process/
title: "Le processus de l’examen de candidature au doctorat"
seo_title: "Le processus de l’examen de candidature au doctorat, étape par étape | DENOS Lab"
date: 2026-09-09
display_date: "9 sept. 2026"
author: Steve Drew
categories: [Études supérieures, Étapes du doctorat]
mermaid: true
summary: "Le département publie le calendrier de la candidature au doctorat sous la forme d’un tableau d’étapes et d’échéances. Ce schéma le trace comme un seul parcours. Chaque échéance se compte en mois à partir de l’inscription initiale."
description: "Le processus de candidature au doctorat du programme d’études supérieures ENEL de l’Université de Calgary, présenté sous forme d’organigramme, avec chaque étape et son échéance en mois à partir de l’inscription initiale."
---
Chaque doctorante et chaque doctorant du Département de génie électrique et logiciel franchit les mêmes étapes avant de devenir candidat. Le département les publie sous la forme d’un tableau d’étapes et d’échéances. Le schéma ci-dessous trace ces mêmes étapes comme un seul parcours. Chaque échéance se compte en mois à partir de l’inscription initiale.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Inscription initiale&lt;br/&gt;Mois 0"]) --> S1

    S1["&lt;b&gt;1. Formation du comité de supervision&lt;/b&gt;&lt;br/&gt;Directeur ou directrice, codirection le cas échéant,&lt;br/&gt;et deux membres supplémentaires&lt;br/&gt;&lt;i&gt;Au plus tard au mois 3&lt;/i&gt;"]
    S2["&lt;b&gt;2. Réunion préliminaire du comité de supervision&lt;/b&gt;&lt;br/&gt;Formulaire de rétroaction au Bureau des études supérieures de l’ESE,&lt;br/&gt;approuvé par le comité par courriel de réponse&lt;br/&gt;&lt;i&gt;Mois 5 à 10&lt;/i&gt;"]
    S3["&lt;b&gt;3. Scolarité terminée&lt;/b&gt;&lt;br/&gt;6 unités après une maîtrise ou 18 unités après un baccalauréat,&lt;br/&gt;dont au moins la moitié suivies au département&lt;br/&gt;&lt;i&gt;Au plus tard au mois 12&lt;/i&gt;"]
    S4["&lt;b&gt;4. Formation du comité d’examen de candidature&lt;/b&gt;&lt;br/&gt;Comité de supervision, un examinateur interne&lt;br/&gt;et un examinateur interne ou externe&lt;br/&gt;&lt;i&gt;Au plus tard au mois 16&lt;/i&gt;"]
    S5["&lt;b&gt;5. Dépôt du projet de thèse écrit&lt;/b&gt;&lt;br/&gt;La direction l’envoie au Bureau des études supérieures de l’ESE,&lt;br/&gt;qui le transmet au CEC avec le formulaire d’évaluation&lt;br/&gt;&lt;i&gt;Au plus tard au mois 18&lt;/i&gt;"]
    EVAL["Chaque membre du CEC remet une évaluation écrite&lt;br/&gt;avec une recommandation de réussite ou d’échec pour&lt;br/&gt;la revue de la recherche et le projet de recherche&lt;br/&gt;&lt;i&gt;Dans le mois suivant la réception du projet&lt;/i&gt;"]
    GATE{"Projet écrit&lt;br/&gt;réussi ?"}
    REDO["Réviser le projet écrit&lt;br/&gt;avec le comité de supervision"]
    S6["&lt;b&gt;6. Attribution des sujets du domaine d’études&lt;/b&gt;&lt;br/&gt;Formulaire des sujets d’examen oral au Bureau des études supérieures de l’ESE&lt;br/&gt;au moins 3 mois avant l’examen oral&lt;br/&gt;&lt;i&gt;Au plus tard au mois 19, peut se dérouler en parallèle de l’étape 5&lt;/i&gt;"]
    S7["&lt;b&gt;7. Examen oral combiné du domaine d’études&lt;br/&gt;et du projet de thèse&lt;/b&gt;&lt;br/&gt;La direction donne au bureau un préavis de 3 semaines,&lt;br/&gt;le bureau réserve la salle et une présidence neutre&lt;br/&gt;&lt;i&gt;Recommandé au plus tard au mois 22&lt;/i&gt;"]
    S8["&lt;b&gt;8. Approbation de la candidature&lt;/b&gt;&lt;br/&gt;Le Bureau des études supérieures de l’ESE transmet la recommandation&lt;br/&gt;d’admission à la candidature à la Faculté des études supérieures"]
    DONE(["Candidat au doctorat"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|Réussite| S7
    GATE -->|Échec| REDO
    REDO --> S5
    S6 --> S7 --> S8 --> DONE

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef gate fill:#fdf6da,stroke:#c79a06,stroke-width:1.5px,color:#1b2330
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class S1,S2,S3,S4,S5,S6,S7,S8 milestone
    class EVAL,REDO support
    class GATE gate
    class START,DONE terminus
</pre>
<figcaption>Le calendrier de la candidature au doctorat du programme d’études supérieures ENEL, chaque échéance étant comptée en mois à partir de l’inscription initiale.</figcaption>
</figure>

## La structure du schéma

La colonne centrale indique l’ordre obligatoire. Les sujets du domaine d’études se détachent sur le côté. Le comité d’examen de candidature peut les attribuer dès qu’il est formé. Le formulaire est souvent envoyé avec le projet écrit. L’examen oral ne peut être fixé qu’une fois le projet écrit réussi.

## Les étapes

### 1. Comité de supervision, au plus tard au mois 3

L’étudiant et sa direction nomment un comité de supervision dans les trois mois suivant l’inscription initiale. Le comité se compose du directeur ou de la directrice, d’un codirecteur ou d’une codirectrice s’il y a lieu, et de deux autres membres. Il soutient à la fois l’étudiant et sa direction. Les pratiques exemplaires de la Faculté des études supérieures pour les comités de supervision et la section G.J.5 de l’annuaire universitaire définissent ce rôle.

### 2. Réunion préliminaire du comité de supervision, mois 5 à 10

La direction remplit le formulaire de rétroaction du comité de supervision et le soumet au Bureau des études supérieures de l’ESE. L’étudiant envoie les formulaires de la réunion au bureau en mettant le comité en copie. Chaque membre approuve le formulaire par courriel de réponse. Les membres peuvent y ajouter leurs propres commentaires. La documentation du département pour cette étape se trouve aux sections C et C1. Ces sections portent sur la réunion préliminaire du comité de supervision et sur la réunion obligatoire du comité de supervision pour tous les doctorants de l’ESE.

### 3. Scolarité, au plus tard au mois 12

Les étudiants admis avec une maîtrise suivent 6 unités de cours de cycle supérieur au-delà de ce diplôme, soit l’équivalent d’un cours complet. Les étudiants admis avec un baccalauréat suivent 18 unités, soit trois équivalents de cours complets. Au moins la moitié des cours proviennent du programme du département. Il est conseillé aux étudiants de choisir leurs cours avec leur direction. Quiconque a suivi Engineering 601 et Engineering 603 pendant une maîtrise n’a pas à les reprendre.

### 4. Comité d’examen de candidature, au plus tard au mois 16

Le comité d’examen de candidature (CEC) ajoute deux examinateurs au comité de supervision. Le premier est interne. Le second est interne ou externe. Le second examinateur peut venir du département. Il doit toutefois travailler en dehors du domaine de la thèse.

### 5. Projet de thèse écrit, au plus tard au mois 18

La direction envoie le projet de thèse écrit au Bureau des études supérieures de l’ESE. Le bureau le transmet aux membres du CEC avec le formulaire d’évaluation. Chaque membre envoie par courriel une évaluation écrite à la présidence et au bureau. Chaque membre recommande aussi la réussite ou l’échec pour la section de revue de la recherche et pour la section du projet de recherche. Les membres disposent d’un mois à compter du jour où ils reçoivent le projet.

### 6. Sujets du domaine d’études, au plus tard au mois 19

Le CEC attribue les sujets du domaine d’études (FoS) au moyen du formulaire des sujets d’examen oral du domaine d’études de l’ESE. Le formulaire se trouve sur la [page des ressources du programme](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) du département. Il doit parvenir au Bureau des études supérieures de l’ESE au moins trois mois avant la date prévue de l’examen oral. L’étudiant et son comité peuvent le remplir à tout moment. Les sujets sont normalement attribués une fois que le comité comprend la thèse proposée. Le formulaire est souvent envoyé avec le projet écrit.

### 7. Examen oral combiné du domaine d’études et du projet de thèse, recommandé au plus tard au mois 22

La direction fixe l’examen une fois le projet écrit réussi. Elle avise le Bureau des études supérieures de l’ESE au moins trois semaines avant la date proposée. Ce préavis laisse au bureau le temps d’organiser la logistique et de trouver une présidence neutre. La direction transmet au bureau la date, l’heure et la composition du CEC. Le bureau réserve une salle. Il prépare l’avis d’examen oral, que signent l’étudiant, la direction et la direction du programme d’études supérieures. Le bureau prépare également le rapport de l’examen oral de candidature.

### 8. Approbation de la candidature

Le Bureau des études supérieures de l’ESE prépare la recommandation d’admission à la candidature et l’envoie à la Faculté des études supérieures. L’étudiant devient alors candidat au doctorat.

## La pression du calendrier

Les évaluations du CEC peuvent prendre jusqu’à un mois. Le formulaire du domaine d’études doit être remis trois mois avant l’examen oral. Le mois 18 pour le projet écrit et le mois 22 pour l’examen oral sont donc plus serrés qu’il n’y paraît. Commencez à rédiger le projet bien avant le mois 18.

## Source

Ce calendrier s’applique au programme d’études supérieures ENEL du Département de génie électrique et logiciel. L’annuaire universitaire et les règlements de la Faculté des études supérieures font foi. Consultez la [page des ressources du programme](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) du département dans sa version actuelle avant de vous fier à une date indiquée ici.
