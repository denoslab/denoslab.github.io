---
layout: post
lang: fr
permalink: /fr/blog/denos-lab-badges/
title: "Les insignes du DENOS Lab"
seo_title: "Le système d’insignes du DENOS Lab | DENOS Lab"
date: 2026-09-13
display_date: "13 sept. 2026"
author: Steve Drew
categories: [Vie du laboratoire]
mermaid: true
summary: "Chaque membre porte désormais une rangée de petits disques à côté de son nom. Chaque disque marque une étape débloquée, d’un stage à un article accepté. Le schéma montre l’ordre dans lequel ils arrivent habituellement."
description: "Le système d’insignes du site du DENOS Lab, la signification de chacun des sept insignes, leur regroupement par couleur et l’ordre dans lequel les membres les obtiennent habituellement."
---
{% include badge-sprite.html %}
Chaque membre du DENOS Lab porte une rangée de petits disques à côté de son nom. Chaque disque est un insigne qui marque une étape que le membre a débloquée. Les insignes s’affichent dans la grille de l’équipe, sur la page de l’équipe et en haut de chaque profil. Survolez-en un pour lire son nom.

## Les insignes

{% include badge-legend.html %}

## Les groupes de couleurs

La couleur classe un insigne selon le type de réalisation qu’il représente. L’ardoise, le bleu et le marine marquent les programmes d’études. La paire dorée marque la production scientifique. Le vert et le violet marquent la contribution au laboratoire et à la discipline. Une personne qui détient des insignes des trois groupes a fait bien plus que suivre des cours.

## La progression habituelle

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Arrivée au DENOS Lab"])
    I["&lt;b&gt;Programme de stage débloqué&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Arrivée dans le cadre d’un stage&lt;/i&gt;"]
    M["&lt;b&gt;Programme de maîtrise débloqué&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Inscription au programme de maîtrise&lt;/i&gt;"]
    P["&lt;b&gt;Programme de doctorat débloqué&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Inscription au programme de doctorat&lt;/i&gt;"]
    SUB["&lt;b&gt;Soumission d’article débloquée&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Article soumis à une conférence ou à une revue&lt;/i&gt;"]
    ACC["&lt;b&gt;Acceptation d’article débloquée&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Article accepté&lt;/i&gt;"]
    TCH["&lt;b&gt;Enseignement débloqué&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Cours donné ou assisté&lt;/i&gt;"]
    SRV["&lt;b&gt;Service à la communauté débloqué&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Évaluation d’articles ou organisation d’une conférence&lt;/i&gt;"]

    START --> I
    START -.-> M
    START -.-> P
    I --> M
    M --> P
    I --> SUB
    M --> SUB
    P --> SUB
    SUB --> ACC
    P --> TCH
    P --> SRV

    classDef program fill:#eef2f8,stroke:#24538f,stroke-width:1.5px,color:#122c58
    classDef research fill:#fdf6da,stroke:#a8820a,stroke-width:1.5px,color:#4f3d07
    classDef teaching fill:#edf8f1,stroke:#2b7d52,stroke-width:1.5px,color:#1d5638
    classDef service fill:#f3eefb,stroke:#5c3f9e,stroke-width:1.5px,color:#3c2a68
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class I,M,P program
    class SUB,ACC research
    class TCH teaching
    class SRV service
    class START terminus
</pre>
<figcaption>L’ordre dans lequel les insignes arrivent habituellement. Les flèches pointillées concernent les membres qui entrent directement dans un programme d’études.</figcaption>
</figure>

La plupart des membres commencent par l’un des trois insignes de programme. Une personne qui arrive pour un été commence par le stage. Une personne qui arrive pour un diplôme commence plus bas, en suivant une flèche pointillée. Les articles ne sont pas réservés à un niveau de programme, et le laboratoire compte des stagiaires dont les articles ont été acceptés. L’enseignement et le service arrivent généralement pendant le doctorat.

## Les insignes d’inscription

Les insignes de programme indiquent « Programme débloqué » parce qu’ils marquent l’inscription. Une doctorante ou un doctorant détient l’insigne Programme de doctorat débloqué dès le jour de son inscription. L’obtention du diplôme est une tout autre affaire, et l’insigne n’en tient pas compte.

## L’attribution des insignes

Un insigne correspond à une entrée dans la fiche du membre sur le site.

    badges: [intern, paper-accepted]

Cette ligne affiche quatre disques. L’acceptation suppose la soumission, si bien que l’insigne de soumission n’a jamais besoin d’être inscrit. Les définitions se trouvent dans un seul fichier de données. Il contient chaque libellé, ses deux couleurs et son icône. Un nouvel insigne demande une entrée dans ce fichier et une icône dans le sprite.

La plupart des attributions découlent de renseignements que le site possède déjà. Le rôle d’un membre détermine l’insigne de programme. Les publications inscrites sur un profil déterminent l’acceptation d’article.

## L’attribution de l’enseignement et du service

L’enseignement et le service sont les deux insignes que le site ne peut pas déduire seul. Personne ne consigne qui a donné un cours ou évalué des articles pour une conférence ou une revue. Chacun est donc attribué à la main. Les membres du laboratoire qui ont fait l’un ou l’autre sont invités à le signaler, et l’insigne sera ajouté.
