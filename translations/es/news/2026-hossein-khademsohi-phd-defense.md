---
layout: event
lang: es
title: Hossein KhademSohi defiende con éxito su tesis doctoral
permalink: /es/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 26 nov 2026
description: 'Hossein KhademSohi, candidato a doctor de DENOS Lab, defendió con éxito su tesis, Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems, en la Universidad de Calgary el 26 de noviembre de 2026.'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi sonríe frente a una videollamada de Zoom proyectada con los examinadores a distancia, junto al Dr. Steve Drew y miembros del laboratorio
hero_caption: Hossein KhademSohi, en el centro, tras la defensa de su doctorado con el Dr. Steve Drew, segundo por la derecha, miembros del laboratorio y el tribunal examinador por Zoom.
---
CALGARY. [Hossein KhademSohi](/es/team/hossein-khademsohi/), candidato a doctor de DENOS Lab, defendió con éxito su tesis doctoral el jueves 26 de noviembre en el Departamento de Ingeniería Eléctrica y de Software de la Escuela de Ingeniería Schulich de la Universidad de Calgary. Codirigido por el Dr. Steve Drew y el Dr. Hadi Hemmati, se convierte en el segundo doctor formado en DENOS Lab.

Su tesis, *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems*, parte del hecho de que los dispositivos difieren en memoria, capacidad de cómputo y datos. Una red completa puede resultar demasiado costosa para un dispositivo pequeño y, en el aprendizaje federado (FL), los clientes que entrenan juntos envían actualizaciones que no contribuyen por igual al modelo compartido. Medir esa contribución es lento y difícil de hacer con precisión, y la tesis se pregunta cómo medirla de forma eficiente y cómo dejar que determine quién entrena, con qué modelo y cuánto pesa su actualización.

El primer estudio se centra en un solo dispositivo. SelfXit aprende salidas tempranas a partir de las respuestas de un modelo preentrenado fijo sobre entradas sin etiquetar, con una búsqueda de arquitectura neuronal (NAS) que elige el diseño de las salidas, de modo que una entrada abandona la red en cuanto la predicción es fiable. Con ResNet-50 sobre CIFAR-100 requiere un 58 % menos de operaciones con una pérdida de precisión inferior a dos puntos, sin necesidad de datos etiquetados tras el despliegue. El segundo estudio, FedOwen, aborda el caso de muchos clientes que entrenan un único modelo. Puntuar cada combinación de envíos de los clientes con valores de Shapley crece exponencialmente con el número de clientes, por lo que FedOwen muestrea combinaciones mediante el muestreo de Owen, reutiliza las puntuaciones repetidas y alimenta con el resultado un bandido multibrazo que equilibra el historial de contribuciones con la exploración de los clientes seleccionados con menos frecuencia. Alcanzó la mayor precisión final en 28 de 30 configuraciones de conjunto de datos y partición.

El tercer estudio, SNOWFL, se ocupa de clientes que no pueden entrenar todos el mismo modelo. Asigna mérito a cada nivel de tamaño de modelo y a cada cliente dentro de él, y luego utiliza ese mérito para elegir a los participantes y reasignar el tamaño de sus modelos, con lo que logra una precisión media superior a la de los siete métodos de referencia en las ocho configuraciones evaluadas. El cuarto estudio lleva la idea a una tarea de software real, en la que varias empresas ajustan conjuntamente adaptadores LoRA para la reparación automática de programas sin que su código salga de sus instalaciones. Al ponderar cada adaptador según su contribución medida, Gemma-3-27B resolvió 25 incidencias en SWE-bench-Live frente a 20 del método de referencia, una mejora relativa del 25 %.

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi y el Dr. Steve Drew de pie entre los escritorios de DENOS Lab" caption="Hossein KhademSohi con su director, el Dr. Steve Drew." class="event-figure--portrait" %}

La trayectoria de Hossein incluye además SelfXit, publicado en Transactions on Machine Learning Research (TMLR), y FedVSR, una superresolución de vídeo federada e independiente del modelo, presentada en ACM MMSys. Todo el laboratorio está orgulloso de lo que ha construido durante su doctorado. ¡Enhorabuena, Dr. KhademSohi!
