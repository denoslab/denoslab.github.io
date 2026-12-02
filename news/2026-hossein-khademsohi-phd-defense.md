---
layout: event
title: Hossein KhademSohi successfully defends his PhD thesis
permalink: /news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: Nov 26, 2026
description: 'DENOS Lab PhD candidate Hossein KhademSohi successfully defended his thesis, Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems, at the University of Calgary on November 26, 2026.'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi smiling in front of a projected Zoom call with remote examiners, beside Dr. Steve Drew and lab members
hero_caption: Hossein KhademSohi, centre, after his PhD defense with Dr. Steve Drew, second from right, lab members, and the examining committee over Zoom.
---
CALGARY. DENOS Lab PhD candidate [Hossein KhademSohi](/team/hossein-khademsohi/) successfully defended his doctoral thesis on Thursday, Nov. 26, in the Department of Electrical and Software Engineering at the Schulich School of Engineering, University of Calgary. Co-supervised by Dr. Steve Drew and Dr. Hadi Hemmati, he becomes the second PhD graduate of DENOS Lab, three days after [Jiajun Wu](/news/2026-jiajun-wu-phd-defense/).

His thesis, *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems*, starts from the fact that devices differ in memory, computing power, and data. A full network can be too costly for a small device, and in federated learning (FL) the clients that train together send updates that help the shared model unequally. Measuring that help is slow and hard to get right, and the thesis asks how to measure it efficiently and then let it decide who trains, on what model, and how much their update counts.

The first study works on a single device. SelfXit learns early exits from the outputs of a fixed pretrained model on unlabeled inputs, with neural architecture search (NAS) choosing the exit designs, so an input leaves the network as soon as the prediction is confident. On ResNet-50 with CIFAR-100 it needs 58% fewer operations for a drop of under two points in accuracy, with no labeled data required after deployment. The second study, FedOwen, turns to many clients training one model. Scoring every combination of client uploads with Shapley values grows exponentially with the number of clients, so FedOwen samples combinations with Owen sampling, reuses repeated scores, and feeds the result into a multi-armed bandit that balances contribution history with exploration of rarely selected clients. It reached the highest final accuracy in 28 of 30 dataset and partition settings.

The third study, SNOWFL, handles clients that cannot all train the same model. It credits each tier of model size and each client within it, then uses that credit to choose participants and reassign their model sizes, achieving higher mean accuracy than all seven baselines in all eight settings tested. The fourth study carries the idea to a real software task, where companies jointly fine-tune LoRA adapters for automated program repair while their code stays private. Weighting each adapter by its measured contribution let Gemma-3-27B resolve 25 issues on SWE-bench-Live against 20 for the baseline, a 25% relative gain.

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi and Dr. Steve Drew standing together among the desks of the DENOS Lab" caption="Hossein KhademSohi with his supervisor, Dr. Steve Drew." class="event-figure--portrait" %}

Hossein's wider work includes SelfXit in Transactions on Machine Learning Research (TMLR) and FedVSR, model-agnostic federated video super-resolution, at ACM MMSys. The whole lab is proud of what he has built over his doctoral program. Congratulations, Dr. KhademSohi!
