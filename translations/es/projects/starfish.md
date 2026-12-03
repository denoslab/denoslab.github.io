---
layout: project
lang: es
permalink: /es/projects/starfish/
title: Intercambio de datos de salud seguro, transaccionable y agéntico
card_description: STARFISH es un marco seguro e interoperable para el intercambio global de datos de salud que permite a las personas controlar sus datos y, al mismo tiempo, hace posible una investigación conforme a la normativa.
description: STARFISH es un marco de DENOS Lab para el intercambio de datos de salud seguro, interoperable y controlado por cada persona. Su componente de aprendizaje federado, Starfish-FL, es de código abierto y se ha publicado en ACM Transactions on Computing for Healthcare.
lead: Un marco seguro e interoperable para el intercambio global de datos de salud que permite a las personas controlar sus datos y, al mismo tiempo, hace posible una investigación conforme a la normativa.
links:
  - label: Starfish-FL en GitHub
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: Leer el artículo
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: Referencia de la API
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte, Tolulope Sajobi y Bijoy Menon, Departamentos de Neurociencias Clínicas y de Ciencias de la Salud Comunitaria, Universidad de Calgary."
  - "Jiayu Zhou, Escuela de Información, Universidad de Míchigan."
---

Los datos de salud tienen más valor precisamente donde más difícil resulta moverlos. STARFISH aborda esa realidad como un problema de diseño y no como un problema jurídico, y construye un marco en el que hospitales e instituciones de investigación pueden realizar análisis conjuntos mientras cada registro permanece donde se recopiló y la persona a la que describe conserva el control sobre su uso.

Starfish-FL es el componente de aprendizaje y análisis federados, de código abierto bajo la licencia Apache 2.0 y publicado en ACM Transactions on Computing for Healthcare. El aprendizaje federado (FL) ya permite a las instituciones entrenar modelos sin reunir los registros de los pacientes, pero orquestar, supervisar e interpretar un análisis federado ha seguido fuera del alcance de los bioestadísticos y clínicos que más lo necesitan. Starfish-FL cierra esa brecha con un entorno de agentes de varios niveles construido en torno a un único invariante de seguridad. El gran modelo de lenguaje es solo consultivo y no puede desencadenar por sí mismo ninguna acción con consecuencias. Un agente de experimentación autónomo orquesta experimentos de principio a fin mediante herramientas de línea de comandos, un agente enrutador integrado se encarga de la agregación adaptativa, la parada temprana y la clasificación de fallos, y los ganchos del agente controlador generan resúmenes por centro, alertas de valores atípicos y señales de convergencia para las personas que gestionan cada centro.

Tres políticas de seguridad híbridas, denominadas SafeStop, SafeAggregate y SafeTriage, supeditan cada exclusión de un centro, cada parada temprana y cada acción de recuperación a condiciones previas deterministas, de modo que un error del modelo de lenguaje no puede llevar al sistema a un estado inseguro. Todas las funciones de agente son opcionales y, al desactivarse, el sistema vuelve al aprendizaje federado estándar. La plataforma incluye 21 implementaciones de tareas en Python y en R, desde la regresión logística y los riesgos proporcionales de Cox hasta las curvas de Kaplan-Meier, los modelos de Poisson y binomial negativo, la regresión censurada y la imputación múltiple, cada una con diagnósticos estadísticos integrados para que los investigadores puedan seguir trabajando en el lenguaje que ya utilizan.

El mismo enfoque se ha aplicado a datos reales de ensayos clínicos, reproduciendo mediante análisis federado los resultados de no inferioridad del ensayo multicéntrico de ictus AcT sin reunir los registros de los pacientes.
