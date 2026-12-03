---
layout: post
lang: es
permalink: /es/blog/denos-lab-badges/
title: Las insignias de DENOS Lab
seo_title: El sistema de insignias de DENOS Lab | DENOS Lab
date: 2026-09-13
display_date: 13 sept 2026
author: Steve Drew
categories: [Vida en el laboratorio]
mermaid: true
summary: Cada miembro lleva ahora una fila de pequeños discos junto a su nombre. Cada disco marca un logro desbloqueado, desde unas prácticas hasta un artículo aceptado. El diagrama muestra el orden en que suelen llegar.
description: El sistema de insignias del sitio de DENOS Lab, el significado de cada una de las siete insignias, cómo se agrupan por color y el orden en que los miembros suelen obtenerlas.
---
{% include badge-sprite.html %}
Cada miembro de DENOS Lab lleva una fila de pequeños discos junto a su nombre. Cada disco es una insignia por algo que el miembro ha desbloqueado. Las insignias aparecen en la cuadrícula del equipo, en la página del equipo y en la parte superior de cada perfil. Basta con pasar el cursor sobre una para leer su nombre.

## Las insignias

{% include badge-legend.html %}

## Grupos de color

El color clasifica cada insignia según el tipo de logro que la respalda. El pizarra, el azul y el azul marino señalan los programas académicos. La pareja dorada señala la producción científica. El verde y el violeta señalan la contribución al laboratorio y a la disciplina. Quien tiene insignias de los tres grupos ha hecho mucho más que cursar asignaturas.

## Progresión habitual

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Incorporación a DENOS Lab"])
    I["&lt;b&gt;Programa de prácticas desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Incorporación mediante unas prácticas&lt;/i&gt;"]
    M["&lt;b&gt;Programa de maestría desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Matrícula en el programa de maestría&lt;/i&gt;"]
    P["&lt;b&gt;Programa de doctorado desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Matrícula en el programa de doctorado&lt;/i&gt;"]
    SUB["&lt;b&gt;Envío de artículo desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Envío de un artículo a una revista o congreso&lt;/i&gt;"]
    ACC["&lt;b&gt;Aceptación de artículo desbloqueada&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Un artículo aceptado&lt;/i&gt;"]
    TCH["&lt;b&gt;Docencia desbloqueada&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Impartición o asistencia en un curso&lt;/i&gt;"]
    SRV["&lt;b&gt;Servicio académico desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Revisión o ayuda en la organización de un congreso o revista&lt;/i&gt;"]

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
<figcaption>El orden en que suelen llegar las insignias. Las flechas discontinuas corresponden a los miembros que se incorporan directamente a un programa de posgrado.</figcaption>
</figure>

La mayoría de los miembros empiezan por una de las tres insignias de programa. Quien llega para pasar un verano empieza por las prácticas. Quien llega para cursar un posgrado empieza más abajo, siguiendo una flecha discontinua. Los artículos no están reservados a ningún nivel de programa, y en el laboratorio hay estudiantes en prácticas con artículos aceptados. La docencia y el servicio académico suelen llegar durante el doctorado.

## Insignias de matrícula

Las insignias de programa dicen «Programa desbloqueado» porque marcan la matrícula. Un estudiante de doctorado tiene la insignia «Programa de doctorado desbloqueado» desde el día en que se matricula. Terminar el título es otra cuestión, y la insignia no lo registra.

## Concesión de insignias

Una insignia es una entrada en el archivo del miembro en el sitio.

    badges: [intern, paper-accepted]

Esa línea genera cuatro discos. La aceptación implica el envío, así que la insignia de envío nunca tiene que indicarse. Las definiciones están en un único archivo de datos, que guarda la etiqueta de cada insignia, sus dos colores y su icono. Una insignia nueva solo necesita una entrada allí y un icono en el sprite.

La mayoría de las concesiones se basan en información que el sitio ya tiene. El rol de un miembro determina la insignia de programa. Las publicaciones que figuran en un perfil determinan la de aceptación de artículo.

## Insignias de docencia y de servicio académico

La docencia y el servicio académico son las dos insignias que el sitio no puede deducir por sí solo. Nadie lleva un registro de quién ha impartido un curso o ha revisado para un congreso o una revista. Ambas se conceden a mano. Los miembros del laboratorio que hayan hecho cualquiera de las dos cosas deben comunicarlo y se les añadirá la insignia.
