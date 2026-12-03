---
layout: event
lang: zh
title: Jiajun Wu 顺利通过博士论文答辩
permalink: /zh/news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: 2026年11月23日
description: 'DENOS Lab 博士候选人 Jiajun Wu 于 2026 年 11 月 23 日在卡尔加里大学顺利通过博士论文答辩，论文题为 Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment。'
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: Jiajun Wu 竖起大拇指，身旁是 Steve Drew 博士与答辩委员会成员，身后投影着通过 Zoom 远程参会的考官
hero_caption: 右二为 Jiajun Wu，他在博士论文答辩后与居中的 Steve Drew 博士以及现场和 Zoom 上的答辩委员会成员合影。
---
卡尔加里讯。DENOS Lab 博士候选人 [Jiajun Wu](/zh/team/jiajun-wu/) 于 11 月 23 日星期一在卡尔加里大学舒立克工程学院电气与软件工程系顺利通过博士论文答辩，成为 DENOS Lab 首位博士毕业生。

他的博士论文 *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment* 从一个现实问题出发。联邦学习（FL）让物联网（IoT）设备在数据不离开设备的前提下共同训练一个共享模型，但许多此类设备依靠电池供电，只能将一小部分电量、算力和无线链路资源用于训练。论文把这种预算视为首要约束，并追踪模型的整个生命周期，从训练轮次一直到最终运行模型的设备。

第一部分探讨如何在能量受限的情况下延长训练寿命而不牺牲准确率。FedLE 按模型相似度对设备进行一次性分组，并在每组中优先选择剩余电量更多的设备，从而让网络在更多轮次中保持运转。其期刊扩展版本 FedBCS 根据每台设备模型的最后一层刻画设备特征，并加入一个在准确率与寿命之间权衡的参数。第二部分处理低预算设备永久退出、全局模型向剩余高预算设备漂移的问题。Slack 决定服务器选择哪些设备，确保每个数据组在每一轮中都占有一席之地，FedSlack 则按簇校正漂移，使已经离开的设备仍能得到代表，在所有测试的 FedAvg 配置中取得了最佳平均准确率，同时保持了 FedAvg 的收敛速度。

第三部分关注训练之后的模型。FL-MAESTRO 利用大语言模型智能体在运行时规划每一轮的拓扑结构、客户端资源与聚合方式，在准确率相当的情况下，将浪费的轮次能耗降至基线方法的一小部分。Quantize with Care 在模型为部署而压缩之后对其重新审计，LegitOnEdge 基准测试则将语言模型智能体与运行它的硬件板卡一并评测，表明同一个模型可能在工作站上表现出色，却在嵌入式设备上彻底失效。

这些工作以第一作者论文的形式发表于 ACM Computing Surveys、IEEE ICC、IEEE GLOBECOM、IEEE AIoT 以及 NeurIPS SLM-Agents 研讨会，另有多篇期刊论文正在审稿中。

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Jiajun Wu 与 Steve Drew 博士站在 Drew 博士办公室的书架前合影" caption="Jiajun Wu 与导师 Steve Drew 博士。" class="event-figure--portrait" %}

Jiajun 的研究不止于博士论文，还延伸到临床决策支持领域，他牵头负责实验室面向急诊科的病历摘要与小语言模型基准测试工作。全体实验室成员都为他在博士阶段取得的成果感到骄傲。祝贺 Wu 博士！
