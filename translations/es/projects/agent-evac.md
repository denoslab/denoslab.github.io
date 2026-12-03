---
layout: project
lang: es
permalink: /es/projects/agent-evac/
title: Simulación agéntica para evacuaciones por incendios forestales
card_description: AgentEvac es un simulador agéntico de evacuaciones por incendios forestales que combina la simulación de tráfico SUMO con agentes basados en grandes modelos de lenguaje que siguen el Modelo de Decisión de Acción Protectora (PADM).
description: AgentEvac es un simulador agéntico de evacuaciones por incendios forestales desarrollado por DENOS Lab, que combina la simulación de tráfico SUMO con agentes basados en grandes modelos de lenguaje que siguen el Modelo de Decisión de Acción Protectora (PADM).
lead: Un simulador agéntico de evacuaciones por incendios forestales que combina la simulación de tráfico SUMO con agentes basados en grandes modelos de lenguaje que siguen el Modelo de Decisión de Acción Protectora (PADM).
---

AgentEvac simula una evacuación por incendio forestal como una población de hogares que deciden qué hacer. Cada agente está impulsado por un gran modelo de lenguaje y razona a través del Modelo de Decisión de Acción Protectora (PADM), el marco conductual que describe cómo las personas perciben una alerta, interpretan la amenaza que esta anuncia y eligen una acción protectora. Esas decisiones se convierten en viajes de vehículos dentro de SUMO, un simulador de tráfico de código abierto, de modo que el instante en que un hogar decide marcharse se traduce en carga sobre una red vial real.

Acoplar ambos sistemas sitúa el comportamiento y el tráfico en un mismo modelo, en lugar de introducir una curva de salidas fija en una simulación de red. El objetivo es estudiar cómo el momento de las alertas, las salidas escalonadas y la orientación de rutas modifican el tiempo que necesita una comunidad para evacuar, y en qué puntos un plan que parece sólido sobre el papel genera una congestión que arrebata a las personas el margen de seguridad con el que contaban.
