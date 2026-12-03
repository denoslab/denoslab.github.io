---
layout: project
lang: pt
permalink: /pt/projects/agent-evac/
title: "Simulação agêntica de evacuações em incêndios florestais"
card_description: "O AgentEvac é um simulador agêntico de evacuações em incêndios florestais que acopla a simulação de tráfego SUMO a agentes guiados por LLM que seguem o Modelo de Decisão de Ação Protetiva (PADM)."
description: "O AgentEvac é um simulador agêntico de evacuações em incêndios florestais desenvolvido pelo DENOS Lab, que acopla a simulação de tráfego SUMO a agentes baseados em grandes modelos de linguagem que seguem o Modelo de Decisão de Ação Protetiva (PADM)."
lead: "Um simulador agêntico de evacuações em incêndios florestais que acopla a simulação de tráfego SUMO a agentes baseados em grandes modelos de linguagem que seguem o Modelo de Decisão de Ação Protetiva (PADM)."
---

O AgentEvac simula a evacuação em um incêndio florestal como uma população de famílias que decidem o que fazer. Cada agente é guiado por um grande modelo de linguagem e raciocina segundo o Modelo de Decisão de Ação Protetiva (PADM), o referencial comportamental que descreve como as pessoas percebem um alerta, interpretam a ameaça anunciada e escolhem uma ação de proteção. Essas decisões se tornam deslocamentos de veículos no SUMO, um simulador de tráfego de código aberto, de modo que o momento em que uma família decide partir se converte em carga sobre uma malha viária real.

Acoplar os dois reúne comportamento e tráfego em um mesmo modelo, em vez de alimentar uma simulação de rede com uma curva de partidas fixa. O objetivo é estudar como o momento dos alertas, as partidas escalonadas e a orientação de rotas alteram o tempo de que uma comunidade precisa para evacuar, e identificar onde um plano que parece sólido no papel gera um congestionamento que consome a margem de tempo que as pessoas tinham.
