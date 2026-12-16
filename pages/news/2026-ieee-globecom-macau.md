---
layout: event
title: DENOS Lab presents FL-MAESTRO at IEEE GLOBECOM 2026 in Macau
seo_title: FL-MAESTRO at IEEE GLOBECOM 2026 in Macau | DENOS Lab
permalink: /news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: Dec 10, 2026
description: Dr. Steve Drew presented FL-MAESTRO, a multi-agent LLM orchestrator for resource-constrained federated learning led by Dr. Jiajun Wu, at IEEE GLOBECOM 2026 in Macau.
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: Dr. Steve Drew taking a selfie at station 14 of the IEEE GLOBECOM 2026 interactive session, with the FL-MAESTRO poster on a large screen behind him and the paper open on a laptop
hero_caption: Dr. Steve Drew at the FL-MAESTRO station in the interactive session of IEEE GLOBECOM 2026 in Macau.
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">Read the FL-MAESTRO paper on arXiv</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">Get the code on GitHub</a>
</p>

MACAU. Lab director [Dr. Steve Drew](/team/steve-drew/) presented the DENOS Lab paper [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518) at IEEE GLOBECOM 2026, the IEEE Global Communications Conference, held in Macau from Dec. 7 to 11. He presented in an interactive session on Thursday, Dec. 10, with the poster on a large screen at station 14 and the paper open on a laptop for visitors who wanted the details.

The paper is led by [Dr. Jiajun "Gerry" Wu](/team/jiajun-wu/), who [defended his PhD thesis](/news/2026-jiajun-wu-phd-defense/) at the lab in November. His co-authors are master's student [Zirui Wang](/team/zirui-wang/), Dr. Qiang Ye, and Drew, all of the Department of Electrical and Software Engineering at the University of Calgary, and Dr. Jiayu Zhou of the School of Information at the University of Michigan.

Federated learning (FL) trains a shared model across phones, vehicles, drones, and sensors without moving their data. On a real edge network those devices and their links drop in and out, so in every round the server has to settle three questions at once. It must choose the communication topology, decide how much work each client does, and pick the rule for combining the clients' updates. Classical methods fix two of the three and adapt only one. The cost shows up as wasted round energy, where a client with a nearly empty battery is admitted to a round, drains itself on training and upload, and drops out before its update is ever used. In the paper's experiments, standard baselines lose more than 30 per cent of their round energy this way.

FL-MAESTRO makes the three decisions together. Three specialist large language model (LLM) agents each analyze one of them, a coordinator combines their analyses into a single decision, and a feasibility check that involves no LLM confirms the decision before the round runs. Because the orchestrator reads the server's list of predicted failures, it holds back the clients whose updates would never be aggregated. It also reads each client's state as a plain text profile, so the same orchestrator extends to new kinds of devices without a separate energy model for each.

On a non-IID CIFAR-10 benchmark, FL-MAESTRO matches the accuracy of the strongest energy-aware baseline while cutting wasted round energy from over a third to near zero. The results hold when the cloud model GPT-4.1-mini is swapped for the open-weight Qwen3.5-35b running locally on an NVIDIA DGX Spark, so the orchestrator does not depend on a cloud service, which matters wherever data has to stay on site. The authors report the accuracy lead across three random seeds as consistent in direction rather than statistically significant, and they leave larger deployments to future work. The code is [open on GitHub](https://github.com/denoslab/FL-MAESTRO).

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="An open ballroom door beside an IEEE Global Communications Conference 2026 sign listing the IEEE Internet of Things Journal Editorial Board Meeting on Thursday, 10 December" caption="The room for the IEEE Internet of Things Journal Editorial Board Meeting at IEEE GLOBECOM 2026." %}

The trip also covered editorial service. Drew is an Associate Editor of the IEEE Internet of Things Journal, and he joined the journal's Editorial Board Meeting held at the conference on the same afternoon.

FL-MAESTRO brings together two threads of the lab's research on distributed learning, agentic simulation and reasoning. It applies LLM agents to the orchestration of federated learning itself, so that training on battery-powered edge devices spends its energy on updates that count. Congratulations to Gerry and all the co-authors!
