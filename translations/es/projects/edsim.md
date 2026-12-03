---
layout: project
lang: es
permalink: /es/projects/edsim/
title: Simulación agéntica para la operación de servicios de urgencias
card_description: EDSim es una simulación de un servicio de urgencias basada en grandes modelos de lenguaje, con agentes autónomos que representan a pacientes, personal de enfermería y médicos.
description: EDSim es una simulación de un servicio de urgencias desarrollada por DENOS Lab sobre grandes modelos de lenguaje, con agentes autónomos que representan a pacientes, personal de enfermería y médicos, y que sirve para detectar cuellos de botella y probar cambios operativos sin alterar la atención real.
lead: Una simulación de un servicio de urgencias basada en grandes modelos de lenguaje, con agentes autónomos que representan a pacientes, personal de enfermería y médicos.
links:
  - label: EDSim en GitHub
    url: https://github.com/denoslab/edsim
  - label: Ver la demostración
    url: "https://www.youtube.com/watch?v=FakLPb3d83s&t=3s"
---

EDSim modela un servicio de urgencias como una población de agentes autónomos. Los pacientes llegan con sus motivos de consulta y sus antecedentes, el personal de enfermería los clasifica y los vigila, y los médicos solicitan pruebas y deciden su destino, cada agente impulsado por un gran modelo de lenguaje que lee el estado del servicio y actúa en consecuencia. La simulación abarca toda la planta y no un único encuentro clínico, de modo que las colas, los traspasos y las esperas que definen un turno real surgen de lo que los agentes hacen entre sí.

Simular el servicio permite ensayar un cambio antes de que llegue a los pacientes. La combinación de personal, las reglas de triaje y la asignación de camas pueden variarse de una ejecución a otra para mostrar dónde se encuentran los cuellos de botella y qué cambios mejoran realmente los indicadores, un trabajo difícil de llevar a cabo en un servicio en funcionamiento sin alterar la atención.

EDSim se integra con el resto del trabajo del laboratorio en atención de urgencias, que incluye una evaluación comparativa de modelos de lenguaje pequeños para el apoyo a la toma de decisiones en urgencias y un estudio sobre cómo la inteligencia artificial agéntica consciente del factor humano podría transformar los flujos de trabajo de la atención de urgencias. El simulador es de código abierto y cuenta con un breve vídeo que recorre una ejecución completa.
