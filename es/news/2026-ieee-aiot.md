---
layout: event
lang: es
title: Tres artículos de DENOS Lab, aceptados en IEEE AIoT 2026 en Kobe
seo_title: Tres artículos de DENOS Lab en IEEE AIoT 2026 en Kobe, Japón
permalink: /es/news/2026-ieee-aiot/
date: 2026-10-16
display_date: 16 oct 2026
description: Tres artículos de DENOS Lab han sido aceptados en el 2026 IEEE Annual Congress on Artificial Intelligence of Things en Kobe, Japón, encabezados por Yunkai Bao sobre la predicción descentralizada de trayectorias con conectividad defectuosa, Jiajun Wu sobre el límite seguro de cuantización para el desaprendizaje federado y Farhan Abbas sobre el uso de LLM para vigilar el olvido catastrófico en el aprendizaje continuo federado en el borde.
hero: /images/news/20261016-ieee-aiot/kobe-harbour.jpg
hero_alt: El frente portuario de Kobe de noche, con la noria iluminada, la Torre del Puerto de Kobe, el complejo comercial Mosaic y el perfil de la ciudad reflejado en el agua
hero_caption: Kobe, Japón, donde IEEE AIoT 2026 se celebra en el Kobe Portopia Hotel del 14 al 16 de diciembre. Imagen del sitio web del congreso.
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.ieee-aiot.org/2026/" target="_blank" rel="noopener">Sitio web de IEEE AIoT 2026</a>
</p>

CALGARY. Tres artículos de DENOS Lab han sido aceptados en el 2026 IEEE Annual Congress on Artificial Intelligence of Things (IEEE AIoT), que se celebra en Kobe, Japón, del 14 al 16 de diciembre. El congreso, copatrocinado técnicamente por el IEEE, reúne a investigadores que trabajan donde el aprendizaje automático se encuentra con las redes de sensores, vehículos y dispositivos en el borde, y los tres artículos de DENOS Lab plantean la misma pregunta práctica desde ángulos distintos. ¿Cómo sigue funcionando un sistema de aprendizaje cuando los dispositivos en los que se ejecuta son pequeños, se conectan de forma intermitente o fallan sin dar señales?

El primer artículo, *Decentralized Maneuver-Prototype Gossip for Trajectory Prediction under Intermittent Connectivity and Faulty Nodes*, está encabezado por el estudiante de doctorado [Yunkai Bao](/es/team/yunkai-bao/) junto al Dr. Xin Wang y el director del laboratorio, el [Dr. Steve Drew](/es/team/steve-drew/), y fue aceptado en la sesión ECFIoT. Predecir hacia dónde se moverán los vehículos o robots cercanos resulta más fácil cuando los agentes pueden aprender unos de otros, pero la solución habitual es un servidor central al que informan todos los nodos. El trabajo de Bao hace, en cambio, que los nodos intercambien prototipos compactos de maniobras de conducción directamente con sus vecinos mediante gossip, el protocolo entre pares en el que la información se propaga salto a salto, y estudia cómo resiste ese intercambio cuando los enlaces se cortan y se restablecen y algunos nodos envían información errónea. Da continuidad a la investigación de Bao sobre un aprendizaje federado que tiene en cuenta con qué frecuencia un dispositivo es realmente accesible.

{% include figure.html src="/images/news/20261016-ieee-aiot/ieee-iot-logos.png" alt="El logotipo del IEEE junto al logotipo de IEEE Internet of Things" caption="IEEE AIoT 2026 está copatrocinado técnicamente por el IEEE y se celebra bajo el sello IEEE Internet of Things." link="none" %}

El segundo, *Quantize with Care: Mapping the Safe-Deployment Boundary for Federated Unlearning on AIoT*, está encabezado por el candidato a doctor [Jiajun «Gerry» Wu](/es/team/jiajun-wu/) junto a Xiaoguang Niu, el Dr. Henry Leung y Drew, en la sesión STPAioT. El desaprendizaje federado permite que un modelo entrenado en muchos dispositivos olvide la contribución de un participante, algo que las normas de privacidad exigen cada vez más. La cuantización reduce un modelo para que quepa en un dispositivo pequeño. El artículo de Wu se pregunta hasta qué punto puede cuantizarse un modelo antes de que el desaprendizaje deje de ser fiable, y traza el límite dentro del cual ambas técnicas pueden desplegarse juntas con seguridad.

El tercero, *LLM Monitoring for Catastrophic Forgetting in Edge Federated Continual Learning*, está encabezado por [Farhan Abbas](/es/team/farhan-abbas/), que se incorporó al laboratorio como estudiante en prácticas de verano en 2026, junto a Wu y Drew, en la sesión AAI. Un modelo que sigue aprendiendo de un flujo de datos nuevos en el borde tiende a sobrescribir lo que ya sabía, un fallo conocido como olvido catastrófico, y en un entorno federado esa pérdida es difícil de detectar porque nadie tiene todos los datos. El artículo asigna a un gran modelo de lenguaje el papel de supervisor, atento a las señales de que el olvido está en marcha durante el entrenamiento.

En conjunto, los tres artículos amplían la [investigación del laboratorio en aprendizaje federado](/es/projects/federated-learning-edge-orchestration/) y su programa más amplio en aprendizaje distribuido, simulación agéntica y razonamiento. Cada uno trata las limitaciones de los dispositivos reales, la conectividad irregular, la memoria limitada y los datos cambiantes como el problema que hay que resolver y no como un inconveniente que se pueda dar por descartado. El equipo presentará el trabajo en Kobe en diciembre.
