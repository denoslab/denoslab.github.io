---
layout: project
lang: es
permalink: /es/projects/federated-learning-edge-orchestration/
title: Aprendizaje federado para la orquestación de servicios en el borde
card_description: A medida que el aprendizaje federado (FL) se extiende por infraestructuras heterogéneas, la convergencia lenta provoca un consumo energético excesivo en la nube y en dispositivos de borde alimentados por batería. Diseñamos métodos de FL que asignan presupuestos a los clientes según su disponibilidad y su huella de carbono, y que orientan la orquestación entre la nube y el borde hacia despliegues resilientes en el mundo real.
description: DENOS Lab diseña métodos de aprendizaje federado que asignan presupuestos a los clientes según su disponibilidad y su huella de carbono, y que orientan la orquestación de servicios entre la nube y el borde hacia despliegues resilientes en el mundo real.
lead: Métodos de aprendizaje federado que asignan presupuestos a los clientes según su disponibilidad y su huella de carbono, y que orientan la orquestación entre la nube y el borde hacia despliegues resilientes en el mundo real.
---

A medida que el aprendizaje federado (FL) se extiende por infraestructuras heterogéneas, la convergencia lenta provoca un consumo energético excesivo en la nube y en dispositivos de borde alimentados por batería. El laboratorio diseña métodos de FL que asignan presupuestos a los clientes según su disponibilidad y su huella de carbono, y que orientan la orquestación entre la nube y el borde hacia despliegues resilientes en el mundo real.

Tres líneas recorren este trabajo. La **selección de clientes** decide quién entrena y cuándo, con la extensión de la vida útil de redes IoT alimentadas por batería en FedLE, presupuestos de disponibilidad que abandonan el supuesto de que todos los clientes son accesibles en cada ronda, y un muestreo de Owen que hace la estimación de contribuciones lo bastante rápida como para utilizarla mientras el entrenamiento sigue en curso. La **adaptación de modelos** cambia lo que recibe cada cliente, ajustando el tamaño del modelo al perfil de carbono y a la ubicación del cliente en FedGreen y asignando el tamaño de forma dinámica para ganar eficiencia energética. La **orquestación** lleva el resultado hasta la capa de plataforma, donde la predicción federada del consumo energético de las cargas de trabajo permite que planificadores de contenedores como Kubernetes tengan en cuenta el carbono sin centralizar los datos operativos de ninguna empresa.

Por debajo de las tres líneas se encuentra la pregunta de cómo la red condiciona el entrenamiento federado, revisada para la computación en el borde en ACM Computing Surveys y llevada a su límite en las redes aéreas y espaciales, donde la conectividad es intermitente y los clientes difieren entre sí mucho más que en un centro de datos.
