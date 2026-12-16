---
layout: event
title: Jiajun Wu successfully defends his PhD thesis
permalink: /news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: Nov 23, 2026
description: 'DENOS Lab PhD candidate Jiajun Wu successfully defended his thesis, Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment, at the University of Calgary on November 23, 2026.'
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: Jiajun Wu giving a thumbs up beside Dr. Steve Drew and members of the examining committee, with remote examiners on a Zoom call projected behind them
hero_caption: Jiajun Wu, second from right, after his PhD defense with Dr. Steve Drew, centre, and the examining committee in person and over Zoom.
---
CALGARY. DENOS Lab PhD candidate [Jiajun Wu](/team/jiajun-wu/) successfully defended his doctoral thesis on Monday, Nov. 23, in the Department of Electrical and Software Engineering at the Schulich School of Engineering, University of Calgary. He becomes the first PhD graduate of DENOS Lab.

His thesis, *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment*, starts from a practical problem. Federated learning (FL) lets Internet of Things (IoT) devices train one shared model while their data stays on the device, but many of those devices run on batteries and can spend only a small share of their battery, processor, and wireless link on training. The thesis treats that budget as a first-class constraint and follows the model through its whole life, from the training rounds to the device that finally serves it.

The first part asks how to make training last under energy limits without giving up accuracy. FedLE groups devices once by model similarity and favours those with more battery left in each group, which keeps the network alive for more rounds, and its journal extension FedBCS profiles each device from the last layer of its model and adds a setting that trades accuracy for lifespan. The second part tackles what happens when low-budget devices drop out for good and the global model drifts toward the high-budget ones that remain. Slack decides whom the server picks so that every data group keeps a share of each round, and FedSlack corrects drift per cluster so that devices that have left stay represented, achieving the best mean accuracy across every FedAvg configuration tested while keeping the convergence rate of FedAvg.

The third part follows the model after training. FL-MAESTRO uses a large language model agent to plan the topology, client resources, and aggregation of every round at runtime, cutting wasted round energy to a fraction of the baselines at matched accuracy. Quantize with Care audits a model again after it is compressed for deployment, and the LegitOnEdge benchmark scores a language model agent together with the board that runs it, showing that the same model can succeed on a workstation and collapse on an embedded device.

The work appears as first-authored papers in ACM Computing Surveys, IEEE ICC, IEEE GLOBECOM, IEEE AIoT, and the NeurIPS SLM-Agents workshop, with further journal papers under review.

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Jiajun Wu and Dr. Steve Drew standing together in front of a bookshelf in Dr. Drew's office" caption="Jiajun Wu with his supervisor, Dr. Steve Drew." class="event-figure--portrait" %}

Jiajun's research reaches beyond the thesis into clinical decision support, where he leads the lab's patient chart summarization and small language model benchmarking for emergency departments. The whole lab is proud of what he has built over his doctoral program. Congratulations, Dr. Wu!
