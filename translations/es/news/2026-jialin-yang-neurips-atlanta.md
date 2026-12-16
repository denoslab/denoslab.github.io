---
layout: event
lang: es
title: Jialin Yang presenta D-RPC en NeurIPS 2026 en Atlanta
seo_title: Jialin Yang presenta Structural Rationale Distillation en NeurIPS 2026 en Atlanta
permalink: /es/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 9 dic 2026
description: Jialin Yang, estudiante de doctorado de DENOS Lab, presentó Structural Rationale Distillation via Reasoning Space Compression en NeurIPS 2026 en Atlanta, junto con Jiankun Wang, de la Universidad de Míchigan, con quien comparte la primera autoría.
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang con su acreditación de NeurIPS, de pie junto al póster de D-RPC, con el diagrama del proceso y las tablas de resultados detrás"
hero_caption: "Jialin Yang junto al póster de D-RPC."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">Leer el preprint de D-RPC en arXiv</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">Ver el artículo en el programa de NeurIPS 2026</a>
</p>

ATLANTA. [Jialin Yang](/es/team/jialin-yang/), estudiante de doctorado de DENOS Lab, presentó este mes el artículo del laboratorio, [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139), en NeurIPS 2026 en Atlanta. NeurIPS, la Conference on Neural Information Processing Systems, es uno de los foros más competitivos de la investigación en inteligencia artificial. Yang atendió el póster con Jiankun Wang, de la Universidad de Míchigan, que comparte la primera autoría, y ambos explicaron a los visitantes cómo un modelo de lenguaje pequeño aprende a razonar mejor cuando su maestro explica siempre del mismo modo los problemas similares.

El artículo, [aceptado en la conferencia principal en septiembre](/es/news/2026-neurips-d-rpc/), estudia cómo se destilan los grandes modelos de lenguaje (LLM) en modelos compactos. Un modelo estudiante pequeño suele entrenarse con miles de soluciones desarrolladas escritas por un gran modelo maestro, y el maestro rara vez resuelve dos problemas similares de la misma manera. El método del equipo, Distillation through Reasoning Path Compression o D-RPC, comprime las estructuras de razonamiento del maestro en un banco compacto de trayectorias de razonamiento reutilizables antes de entrenar al estudiante. Para cada pregunta nueva, el maestro recupera una trayectoria adecuada y la sigue, de modo que los problemas similares reciben explicaciones similares y el estudiante aprende estrategias reutilizables.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang y Jiankun Wang de pie a ambos lados de su póster de investigación, Structural Rationale Distillation via Reasoning Space Compression, en el panel A410 de la sala de pósteres de NeurIPS" caption="El estudiante de doctorado Jialin Yang, a la izquierda, y Jiankun Wang, de la Universidad de Míchigan, con quien comparte la primera autoría, junto a su póster en NeurIPS 2026 en Atlanta." %}

El póster recogía los resultados principales. Con Llama 3.1 8B Instruct de Meta como estudiante, D-RPC alcanzó una media del 73,75 % en cinco bancos de pruebas de razonamiento matemático y de sentido común, frente al 70,16 % de la destilación estándar por cadena de pensamiento. Con el mucho más pequeño Qwen 3 1.7B, elevó la precisión en MATH, un banco de pruebas de nivel de competición, al 59,72 % desde el 49,21 %. Un banco de tamaño intermedio dio los mejores resultados, tal como predice el análisis PAC-Bayes del artículo.

Yang está dirigido por el director del laboratorio, el [Dr. Steve Drew](/es/team/steve-drew/), y codirigido por el Dr. Henry Leung, ambos coautores del artículo. Los demás autores son el Dr. Jiayu Zhou, de la Universidad de Míchigan, y el [Dr. Jiajun «Gerry» Wu](/es/team/jiajun-wu/), que [defendió su tesis doctoral](/es/news/2026-jiajun-wu-phd-defense/) en el laboratorio en noviembre. En un mensaje publicado tras la conferencia, Yang agradeció a sus dos directores su «apoyo, ánimo y mentoría constantes», a Zhou su «valiosa orientación a lo largo de esta investigación», y a Wang y Wu sus aportaciones y su colaboración.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang sonríe y levanta el pulgar delante del póster de D-RPC en el panel A410" caption="Jiankun Wang, de la Universidad de Míchigan, con quien Yang comparte la primera autoría, ante el póster." %}

«Fue una experiencia gratificante conectar con investigadores de todo el mundo, intercambiar ideas y conocer los últimos avances en IA», escribió Yang. También dio las gracias a todas las personas que se acercaron al póster y compartieron sus comentarios, y dijo que espera continuar esta investigación y explorar nuevas oportunidades de colaboración.

D-RPC es el paso más reciente del programa de Yang sobre cómo comprimir el razonamiento de los modelos grandes en otros más pequeños, parte de la investigación más amplia del laboratorio en aprendizaje distribuido, simulación agéntica y razonamiento. Los modelos más pequeños que razonan bien pueden ejecutarse en hardware modesto, más cerca de donde residen los datos, algo importante en entornos sensibles a la privacidad, como la atención sanitaria, en los que se desarrolla buena parte del trabajo del laboratorio. ¡Enhorabuena a Jialin y a todos los coautores!
