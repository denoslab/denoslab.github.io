---
layout: event
lang: es
title: DENOS Lab presenta FL-MAESTRO en IEEE GLOBECOM 2026 en Macao
seo_title: FL-MAESTRO en IEEE GLOBECOM 2026 en Macao | DENOS Lab
permalink: /es/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 10 dic 2026
description: El Dr. Steve Drew presentó FL-MAESTRO, un orquestador multiagente basado en LLM para el aprendizaje federado con recursos limitados, liderado por el Dr. Jiajun Wu, en IEEE GLOBECOM 2026 en Macao.
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "El Dr. Steve Drew haciéndose una selfi en el puesto 14 de la sesión interactiva de IEEE GLOBECOM 2026, con el póster de FL-MAESTRO en una pantalla grande detrás de él y el artículo abierto en un portátil"
hero_caption: "El Dr. Steve Drew en el puesto de FL-MAESTRO, en la sesión interactiva de IEEE GLOBECOM 2026 en Macao."
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">Leer el artículo de FL-MAESTRO en arXiv</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">Obtener el código en GitHub</a>
</p>

MACAO. El director del laboratorio, el [Dr. Steve Drew](/es/team/steve-drew/), presentó el artículo de DENOS Lab [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518) en IEEE GLOBECOM 2026, la IEEE Global Communications Conference, celebrada en Macao del 7 al 11 de diciembre. Lo presentó en una sesión interactiva el jueves 10 de diciembre, con el póster en una pantalla grande en el puesto 14 y el artículo abierto en un portátil para los visitantes que querían conocer los detalles.

El artículo está liderado por el [Dr. Jiajun «Gerry» Wu](/es/team/jiajun-wu/), quien [defendió su tesis doctoral](/es/news/2026-jiajun-wu-phd-defense/) en el laboratorio en noviembre. Sus coautores son el estudiante de maestría [Zirui Wang](/es/team/zirui-wang/), el Dr. Qiang Ye y Drew, todos del Departamento de Ingeniería Eléctrica y de Software de la Universidad de Calgary, y el Dr. Jiayu Zhou, de la Escuela de Información de la Universidad de Míchigan.

El aprendizaje federado (FL) entrena un modelo compartido en teléfonos, vehículos, drones y sensores sin mover sus datos. En una red real en el borde, esos dispositivos y sus enlaces aparecen y desaparecen, de modo que en cada ronda el servidor tiene que resolver tres cuestiones a la vez. Debe elegir la topología de comunicación, decidir cuánto trabajo hace cada cliente y escoger la regla con la que se combinan las actualizaciones de los clientes. Los métodos clásicos fijan dos de las tres y adaptan solo una. El coste aparece como energía de ronda desperdiciada, cuando un cliente con la batería casi agotada es admitido en una ronda, se agota entrenando y subiendo datos, y abandona antes de que su actualización llegue a usarse. En los experimentos del artículo, los métodos de referencia estándar pierden así más del 30 % de la energía de sus rondas.

FL-MAESTRO toma las tres decisiones en conjunto. Tres agentes especializados basados en grandes modelos de lenguaje (LLM) analizan cada uno una de ellas, un coordinador combina sus análisis en una única decisión, y una comprobación de viabilidad en la que no interviene ningún LLM confirma la decisión antes de que se ejecute la ronda. Como el orquestador lee la lista de fallos previstos por el servidor, deja fuera a los clientes cuyas actualizaciones nunca llegarían a agregarse. También lee el estado de cada cliente como un perfil en texto sencillo, por lo que el mismo orquestador se extiende a nuevos tipos de dispositivos sin un modelo de energía aparte para cada uno.

En un banco de pruebas CIFAR-10 no IID, FL-MAESTRO iguala la precisión del mejor método de referencia consciente de la energía y reduce la energía de ronda desperdiciada de más de un tercio a casi cero. Los resultados se mantienen cuando el modelo en la nube GPT-4.1-mini se sustituye por Qwen3.5-35b, un modelo de pesos abiertos que se ejecuta localmente en un NVIDIA DGX Spark. El orquestador, por tanto, no depende de un servicio en la nube, algo importante allí donde los datos deben permanecer en las instalaciones. Los autores señalan que la ventaja en precisión observada con tres semillas aleatorias es coherente en su dirección sin llegar a ser estadísticamente significativa, y dejan los despliegues de mayor tamaño para trabajos futuros. El código está [abierto en GitHub](https://github.com/denoslab/FL-MAESTRO).

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="La puerta abierta de un salón de actos junto a un cartel de la IEEE Global Communications Conference 2026 que anuncia la reunión del consejo editorial de IEEE Internet of Things Journal el jueves 10 de diciembre" caption="La sala de la reunión del consejo editorial de IEEE Internet of Things Journal en IEEE GLOBECOM 2026." %}

El viaje incluyó también labores editoriales. Drew es editor asociado de IEEE Internet of Things Journal y participó en la reunión del consejo editorial de la revista, celebrada en la conferencia esa misma tarde.

FL-MAESTRO une dos líneas de la investigación del laboratorio en aprendizaje distribuido, simulación agéntica y razonamiento. Aplica agentes LLM a la orquestación del propio aprendizaje federado, de modo que el entrenamiento en dispositivos en el borde alimentados por batería dedique su energía a las actualizaciones que cuentan. ¡Enhorabuena a Gerry y a todos los coautores!
