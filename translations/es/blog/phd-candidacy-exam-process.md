---
layout: post
lang: es
permalink: /es/blog/phd-candidacy-exam-process/
title: El proceso del examen de candidatura doctoral
seo_title: El proceso del examen de candidatura doctoral, paso a paso | DENOS Lab
date: 2026-09-09
display_date: 9 sept 2026
author: Steve Drew
categories: [Estudios de posgrado, Hitos del doctorado]
mermaid: true
summary: El departamento publica el calendario de la candidatura doctoral como una tabla de pasos y plazos. Este diagrama lo traza como un único recorrido. Cada plazo se cuenta en meses desde la matrícula inicial.
description: El proceso de candidatura doctoral en el programa de posgrado ENEL de la Universidad de Calgary, trazado como un diagrama de flujo, con cada hito y su plazo en meses desde la matrícula inicial.
---
Cada estudiante de doctorado del Departamento de Ingeniería Eléctrica y de Software completa los mismos hitos antes de convertirse en candidato. El departamento los publica como una tabla de pasos y plazos. El diagrama siguiente traza esos mismos pasos como un único recorrido. Cada plazo se cuenta en meses desde la matrícula inicial.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Matrícula inicial&lt;br/&gt;Mes 0"]) --> S1

    S1["&lt;b&gt;1. Constitución del Comité de Supervisión&lt;/b&gt;&lt;br/&gt;Director, codirector si lo hay,&lt;br/&gt;y dos miembros adicionales&lt;br/&gt;&lt;i&gt;Antes del mes 3&lt;/i&gt;"]
    S2["&lt;b&gt;2. Reunión preliminar del Comité de Supervisión&lt;/b&gt;&lt;br/&gt;Formulario de retroalimentación a la Oficina de Posgrado de ESE,&lt;br/&gt;respaldado por el comité mediante correo de respuesta&lt;br/&gt;&lt;i&gt;Meses 5 a 10&lt;/i&gt;"]
    S3["&lt;b&gt;3. Cursos completados&lt;/b&gt;&lt;br/&gt;6 unidades tras una maestría o 18 unidades tras un grado,&lt;br/&gt;al menos la mitad cursadas en el departamento&lt;br/&gt;&lt;i&gt;Antes del mes 12&lt;/i&gt;"]
    S4["&lt;b&gt;4. Constitución del Comité del Examen de Candidatura&lt;/b&gt;&lt;br/&gt;Comité de Supervisión, un examinador interno&lt;br/&gt;y un examinador interno o externo&lt;br/&gt;&lt;i&gt;Antes del mes 16&lt;/i&gt;"]
    S5["&lt;b&gt;5. Entrega de la propuesta de tesis escrita&lt;/b&gt;&lt;br/&gt;El director la envía a la Oficina de Posgrado de ESE,&lt;br/&gt;que la distribuye al CEC con el formulario de evaluación&lt;br/&gt;&lt;i&gt;Antes del mes 18&lt;/i&gt;"]
    EVAL["Cada miembro del CEC devuelve una evaluación escrita&lt;br/&gt;con una recomendación de aprobado o suspenso sobre la&lt;br/&gt;revisión de la investigación y la propuesta de investigación&lt;br/&gt;&lt;i&gt;En el plazo de 1 mes desde la recepción de la propuesta&lt;/i&gt;"]
    GATE{"¿Propuesta escrita&lt;br/&gt;aprobada?"}
    REDO["Revisar la propuesta escrita&lt;br/&gt;con el Comité de Supervisión"]
    S6["&lt;b&gt;6. Asignación de los temas del campo de estudio&lt;/b&gt;&lt;br/&gt;Formulario de temas del examen oral a la Oficina de Posgrado de ESE&lt;br/&gt;al menos 3 meses antes del examen oral&lt;br/&gt;&lt;i&gt;Antes del mes 19, puede solaparse con el paso 5&lt;/i&gt;"]
    S7["&lt;b&gt;7. Examen oral conjunto del campo de estudio&lt;br/&gt;y de la propuesta de tesis&lt;/b&gt;&lt;br/&gt;El director avisa a la oficina con 3 semanas de antelación,&lt;br/&gt;la oficina reserva la sala y un presidente neutral&lt;br/&gt;&lt;i&gt;Recomendado antes del mes 22&lt;/i&gt;"]
    S8["&lt;b&gt;8. Aprobación de la candidatura&lt;/b&gt;&lt;br/&gt;La Oficina de Posgrado de ESE envía la Recomendación de&lt;br/&gt;Admisión a la Candidatura a la Facultad de Estudios de Posgrado"]
    DONE(["Candidato a doctor"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|Aprobado| S7
    GATE -->|Suspenso| REDO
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
<figcaption>El calendario de la candidatura doctoral en el programa de posgrado ENEL, con cada plazo contado en meses desde la matrícula inicial.</figcaption>
</figure>

## Estructura del diagrama

La columna central marca el orden obligatorio. Los temas del campo de estudio se ramifican hacia un lado. El Comité del Examen de Candidatura puede asignarlos en cuanto se constituye. El formulario suele enviarse junto con la propuesta escrita. El examen oral no puede programarse hasta que la propuesta escrita haya sido aprobada.

## Los pasos

### 1. Comité de Supervisión, antes del mes 3

El estudiante y su director nombran un Comité de Supervisión en los tres meses siguientes a la matrícula inicial. El comité está formado por el director, un codirector si lo hay y dos miembros más. Su función es apoyar tanto al estudiante como al director. Las buenas prácticas de la Facultad de Estudios de Posgrado para los comités de supervisión y la sección G.J.5 del Calendario Universitario definen ese papel.

### 2. Reunión preliminar del Comité de Supervisión, meses 5 a 10

El director completa el formulario de retroalimentación del Comité de Supervisión y lo presenta a la Oficina de Posgrado de ESE. El estudiante envía los formularios de la reunión a la oficina con copia al comité. Cada miembro respalda el formulario mediante un correo de respuesta. Los miembros pueden añadir sus propios comentarios. La documentación del departamento para este paso son las secciones C y C1, que abarcan la reunión preliminar del comité de supervisión y la reunión obligatoria del comité de supervisión para todos los estudiantes de doctorado de ESE.

### 3. Cursos, antes del mes 12

Los estudiantes que ingresan con un título de maestría cursan 6 unidades de nivel de posgrado más allá de ese título, el equivalente a un curso completo. Los estudiantes que ingresan con un título de grado cursan 18 unidades, es decir, tres equivalentes de curso completo. Al menos la mitad de los cursos deben pertenecer al programa del departamento. Se recomienda a los estudiantes elegir sus cursos junto con su director. Quien haya cursado Engineering 601 y Engineering 603 durante una maestría no tiene que repetirlos.

### 4. Comité del Examen de Candidatura, antes del mes 16

El Comité del Examen de Candidatura (CEC) añade dos examinadores al Comité de Supervisión. El primero es interno. El segundo es interno o externo. El segundo examinador puede pertenecer al departamento, pero debe trabajar fuera del área temática de la tesis.

### 5. Propuesta de tesis escrita, antes del mes 18

El director envía la propuesta de tesis escrita a la Oficina de Posgrado de ESE. La oficina la remite a los miembros del CEC junto con el formulario de evaluación. Cada miembro envía por correo electrónico una evaluación escrita al presidente y a la oficina. Cada miembro recomienda además el aprobado o el suspenso de la sección de revisión de la investigación y de la sección de propuesta de investigación. Los miembros disponen de un mes desde el día en que reciben la propuesta.

### 6. Temas del campo de estudio, antes del mes 19

El CEC asigna los temas del campo de estudio (FoS) en el formulario ESE Field of Studies Oral Exam Topics. El formulario está disponible en la [página de recursos del programa](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) del departamento y debe llegar a la Oficina de Posgrado de ESE al menos tres meses antes de la fecha prevista del examen oral. Los estudiantes y su comité pueden completarlo en cualquier momento. Los temas suelen asignarse una vez que el comité conoce la tesis propuesta. El formulario suele enviarse junto con la propuesta escrita.

### 7. Examen oral conjunto del campo de estudio y de la propuesta de tesis, recomendado antes del mes 22

El director programa el examen una vez aprobada la propuesta escrita. El director avisa a la Oficina de Posgrado de ESE al menos tres semanas antes de la fecha propuesta. Ese margen da a la oficina tiempo para organizar la logística y encontrar un presidente neutral. El director envía a la oficina la fecha, la hora y la composición del CEC. La oficina reserva una sala. La oficina prepara el formulario de aviso del examen oral para que lo firmen el estudiante, el director y el director del programa de posgrado. La oficina prepara también el informe del examen oral de candidatura.

### 8. Aprobación de la candidatura

La Oficina de Posgrado de ESE prepara la Recomendación de Admisión a la Candidatura y la envía a la Facultad de Estudios de Posgrado. A partir de ese momento, el estudiante pasa a ser candidato a doctor.

## Presión del calendario

Las evaluaciones del CEC pueden tardar hasta un mes. El formulario del campo de estudio debe entregarse tres meses antes del examen oral. El mes 18 para la propuesta escrita y el mes 22 para el examen oral son plazos más ajustados de lo que parecen. Empieza a redactar la propuesta mucho antes del mes 18.

## Fuente

Este calendario corresponde al programa de posgrado ENEL del Departamento de Ingeniería Eléctrica y de Software. Prevalecen el Calendario Universitario y la normativa de la Facultad de Estudios de Posgrado. Consulta la [página de recursos del programa](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) vigente del departamento antes de fiarte de cualquier fecha indicada aquí.
