---
layout: event
lang: es
title: Jiajun Wu defiende con éxito su tesis doctoral
permalink: /es/news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: 23 nov 2026
description: 'Jiajun Wu, candidato a doctor de DENOS Lab, defendió con éxito su tesis, Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment, en la Universidad de Calgary el 23 de noviembre de 2026.'
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: Jiajun Wu levanta el pulgar junto al Dr. Steve Drew y miembros del tribunal examinador, con los examinadores a distancia en una videollamada de Zoom proyectada detrás
hero_caption: Jiajun Wu, segundo por la derecha, tras la defensa de su doctorado con el Dr. Steve Drew, en el centro, y el tribunal examinador presencial y por Zoom.
---
CALGARY. [Jiajun Wu](/es/team/jiajun-wu/), candidato a doctor de DENOS Lab, defendió con éxito su tesis doctoral el lunes 23 de noviembre en el Departamento de Ingeniería Eléctrica y de Software de la Escuela de Ingeniería Schulich de la Universidad de Calgary. Se convierte así en el primer doctor formado en DENOS Lab.

Su tesis, *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment*, parte de un problema práctico. El aprendizaje federado (FL) permite que los dispositivos del Internet de las cosas (IoT) entrenen un modelo compartido mientras sus datos permanecen en el dispositivo, pero muchos de ellos funcionan con baterías y solo pueden dedicar al entrenamiento una pequeña parte de su batería, su procesador y su enlace inalámbrico. La tesis trata ese presupuesto como una restricción de primer orden y sigue al modelo a lo largo de toda su vida, desde las rondas de entrenamiento hasta el dispositivo que finalmente lo pone en servicio.

La primera parte se pregunta cómo prolongar el entrenamiento con límites de energía sin renunciar a la precisión. FedLE agrupa los dispositivos una sola vez según la similitud de sus modelos y favorece en cada grupo a los que conservan más batería, lo que mantiene viva la red durante más rondas, y su extensión en revista, FedBCS, perfila cada dispositivo a partir de la última capa de su modelo y añade un ajuste que intercambia precisión por vida útil. La segunda parte aborda lo que ocurre cuando los dispositivos de bajo presupuesto abandonan definitivamente y el modelo global deriva hacia los de alto presupuesto que permanecen. Slack decide a quién elige el servidor para que cada grupo de datos conserve su parte en cada ronda, y FedSlack corrige la deriva por clúster para que los dispositivos que se han ido sigan representados, con lo que obtiene la mejor precisión media en todas las configuraciones de FedAvg evaluadas manteniendo la velocidad de convergencia de FedAvg.

La tercera parte sigue al modelo después del entrenamiento. FL-MAESTRO utiliza un agente basado en un gran modelo de lenguaje para planificar en tiempo de ejecución la topología, los recursos de los clientes y la agregación de cada ronda, y reduce la energía desperdiciada por ronda a una fracción de la de los métodos de referencia con la misma precisión. Quantize with Care vuelve a auditar un modelo después de comprimirlo para su despliegue, y el banco de pruebas LegitOnEdge evalúa un agente basado en un modelo de lenguaje junto con la placa que lo ejecuta, y demuestra que el mismo modelo puede funcionar en una estación de trabajo y desplomarse en un dispositivo embebido.

El trabajo se ha publicado en artículos como primer autor en ACM Computing Surveys, IEEE ICC, IEEE GLOBECOM, IEEE AIoT y el taller NeurIPS SLM-Agents, y hay otros artículos de revista en evaluación.

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Jiajun Wu y el Dr. Steve Drew de pie frente a una estantería en el despacho del Dr. Drew" caption="Jiajun Wu con su director, el Dr. Steve Drew." class="event-figure--portrait" %}

La investigación de Jiajun va más allá de la tesis y llega al apoyo a la decisión clínica, donde dirige en el laboratorio los trabajos de resumen de historias clínicas y de evaluación comparativa de modelos de lenguaje pequeños para servicios de urgencias. Todo el laboratorio está orgulloso de lo que ha construido durante su doctorado. ¡Enhorabuena, Dr. Wu!
