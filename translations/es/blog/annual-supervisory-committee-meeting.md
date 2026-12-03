---
layout: post
lang: es
permalink: /es/blog/annual-supervisory-committee-meeting/
title: La reunión anual del comité de supervisión
seo_title: La reunión anual del comité de supervisión para estudiantes de doctorado de ESE | DENOS Lab
date: 2026-10-18
display_date: 18 oct 2026
author: Steve Drew
categories: [Estudios de posgrado, Hitos del doctorado]
mermaid: true
summary: Cada estudiante de doctorado de ESE celebra una reunión del comité de supervisión por año de matrícula y presenta después un formulario de retroalimentación. El periodo de informe depende del trimestre en que empezaste. El diagrama traza el ciclo.
description: La reunión anual obligatoria del comité de supervisión para estudiantes de doctorado del Departamento de Ingeniería Eléctrica y de Software de la Universidad de Calgary, con los periodos de informe según el trimestre de inicio, las responsabilidades del estudiante y cómo la fecha se incorpora al Informe Anual de Progreso.
---
Cada estudiante de doctorado del Departamento de Ingeniería Eléctrica y de Software celebra una reunión del Comité de Supervisión (SC) una vez por año de matrícula. La Oficina de Posgrado de ESE recordó este requisito a los estudiantes en una nota del 22 de septiembre de 2026, con el formulario de retroalimentación y sus pautas adjuntos. Los mismos documentos están disponibles en la [página de recursos del programa](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) del departamento. Este artículo explica qué exige este requisito al estudiante y cuándo.

Esta reunión no es lo mismo que la [reunión preliminar del comité de supervisión](/es/blog/phd-candidacy-exam-process/) ni que el examen de candidatura. Esos se celebran una sola vez. La reunión anual se repite cada año en que el estudiante está matriculado, también después de la candidatura, hasta la defensa de la tesis.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Comienza el año de matrícula&lt;br/&gt;en el aniversario de tu trimestre de inicio"])
    S1["&lt;b&gt;1. Programar la reunión&lt;/b&gt;&lt;br/&gt;Acuerda una fecha con tu director&lt;br/&gt;dentro de tu periodo de informe"]
    S2["&lt;b&gt;2. Prepararse&lt;/b&gt;&lt;br/&gt;Conoce lo que espera el comité&lt;br/&gt;antes y durante la reunión"]
    S3["&lt;b&gt;3. Asistir y tomar notas&lt;/b&gt;&lt;br/&gt;Recoge cada comentario y recomendación&lt;br/&gt;de cada miembro"]
    S4["&lt;b&gt;4. Completar el formulario&lt;/b&gt;&lt;br/&gt;Registra la retroalimentación del comité en la plantilla,&lt;br/&gt;consulta a cada miembro si algo no está claro"]
    S5["&lt;b&gt;5. Enviar el formulario&lt;/b&gt;&lt;br/&gt;Envíalo a cada miembro del comité&lt;br/&gt;y a la Oficina de Posgrado de ESE"]
    APR["&lt;b&gt;Informe Anual de Progreso&lt;/b&gt;&lt;br/&gt;Abierto por la FGS el 1 de mayo en los portales de estudiantes y profesorado,&lt;br/&gt;aquí se registra la fecha de la reunión"]
    DONE(["Cierra el periodo de informe"])

    START --> S1 --> S2 --> S3 --> S4 --> S5 --> DONE
    S5 -.->|fecha registrada en| APR
    DONE -.->|año siguiente| START

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class S1,S2,S3,S4,S5 milestone
    class APR support
    class START,DONE terminus
</pre>
<figcaption>El ciclo de la reunión anual del comité de supervisión para estudiantes de doctorado de ESE. El ciclo se repite una vez por año de matrícula.</figcaption>
</figure>

## Cuándo debe celebrarse la reunión

El requisito es una reunión por año de matrícula, y el año se cuenta a partir del trimestre en que el estudiante se matriculó por primera vez. La reunión debe celebrarse dentro de ese periodo.

| Trimestre de inicio original | Periodo de informe |
| --- | --- |
| Otoño | Del 1 de septiembre a finales de agosto |
| Invierno | Del 1 de enero al 31 de diciembre |
| Primavera | Del 1 de mayo al 30 de abril |
| Verano | Del 1 de julio al 30 de junio |

Un estudiante que empezó en otoño y se reúne con el comité en octubre de 2026 ha cumplido con el año 2026 a 2027 y necesita otra reunión antes de que termine agosto de 2027. Esperar a las últimas semanas del periodo es arriesgado, ya que cuatro o cinco personas muy ocupadas tienen que coincidir en la misma sala o en la misma llamada. Conviene reservar la fecha al principio del periodo, y así el plazo deja de ser un problema.

## De qué es responsable el estudiante

El departamento asigna al estudiante la responsabilidad de la reunión, con la ayuda de su director. La lista de la nota de la oficina se resume en cinco puntos.

### 1. Programarla

El estudiante trabaja con su director para organizar la reunión antes de que termine el periodo de informe. En la práctica, esto significa proponer fechas a los miembros del comité, encontrar una que convenga a todos y reservar la sala o la llamada.

### 2. Saber qué se espera

El estudiante debe entender con claridad lo que el comité espera de él antes de la reunión y durante ella. Pregunta a tu director qué presentar y cuánto tiempo hablar. El formato habitual es una breve presentación de diapositivas que recoja los avances desde la última reunión, los resultados, los problemas y el plan para el año siguiente.

### 3. Participar y tomar notas

El estudiante presenta, responde a las preguntas y anota la retroalimentación. Las notas son la materia prima del formulario, así que conviene registrar quién dijo qué en lugar de una impresión general.

### 4. Completar el formulario de retroalimentación

Después de la reunión, el estudiante completa el formulario de retroalimentación adjunto a la nota de la oficina, registrando los comentarios y recomendaciones de cada miembro. Si un comentario no está claro, el estudiante puede consultarlo individualmente con ese miembro antes de dar por terminado el formulario.

### 5. Enviarlo

El formulario completado se envía a todos los miembros del Comité de Supervisión y a la Oficina de Posgrado de ESE, en ese.gradstudies@ucalgary.ca. La oficina lo conserva en el expediente del estudiante.

## Cómo llega la fecha al Informe Anual de Progreso

La Facultad de Estudios de Posgrado (FGS) abre cada año el 1 de mayo el Informe Anual de Progreso (APR) a través de los portales de estudiantes y profesorado. El informe pide la fecha de la reunión del comité de supervisión celebrada en el año del informe. Por tanto, la reunión tiene que haberse celebrado, y su formulario haberse presentado, para que la fecha pueda registrarse cuando llegue el APR.

## La reunión preliminar se registra en el mismo formulario

La nota de la oficina añade una instrucción para los estudiantes nuevos. La fecha de la reunión del Comité de Supervisión Preliminar (PSC) también se registra en el formulario de retroalimentación una vez celebrada esa reunión. La reunión del PSC suele celebrarse dentro de los diez primeros meses del doctorado y es un primer intercambio entre el estudiante y el comité sobre el área de investigación propuesta. El apartado C de los [ENEL Doctoral Candidacy Requirements](https://schulich.ucalgary.ca/sites/default/files/teams/11/ENEL_program-candidacy-requirements_July%204%2C%202024.pdf) la describe, y el [artículo sobre la candidatura](/es/blog/phd-candidacy-exam-process/) de este blog la sitúa entre los meses 5 y 10 del calendario. Para un estudiante de primer año, la reunión del PSC suele hacer también las veces de primera reunión anual.

## Cómo lo gestiona DENOS Lab

Los miembros del laboratorio deben plantear la reunión del comité a Steve al comienzo de cada año de matrícula y fijar una fecha pronto, y después enviarle el borrador del formulario de retroalimentación para que lo revise antes de que llegue al comité. Guarda una copia del formulario de cada año. El conjunto se convierte en un registro útil de cómo avanzó el proyecto cuando llega el momento de redactar la tesis.

## Fuente

Este artículo resume la nota del 22 de septiembre de 2026 del Programa de Posgrado de ESE a los estudiantes de doctorado, junto con el formulario de retroalimentación de la Mandatory Supervisory Committee Meeting y sus pautas adjuntas. Prevalecen el Calendario Universitario y la normativa de la Facultad de Estudios de Posgrado. Consulta la [página de recursos del programa](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) vigente del departamento antes de fiarte de cualquier fecha indicada aquí.
