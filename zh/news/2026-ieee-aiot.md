---
layout: event
lang: zh
title: DENOS Lab 三篇论文被神户 IEEE AIoT 2026 录用
seo_title: DENOS Lab 三篇论文入选日本神户 IEEE AIoT 2026
permalink: /zh/news/2026-ieee-aiot/
date: 2026-10-16
display_date: 2026年10月16日
description: DENOS Lab 三篇论文被在日本神户举办的 2026 IEEE Annual Congress on Artificial Intelligence of Things 录用，分别由 Yunkai Bao、Jiajun Wu 与 Farhan Abbas 领衔，研究连接不稳定条件下的去中心化轨迹预测、联邦遗忘的安全量化边界，以及利用大语言模型监测边缘联邦持续学习中的灾难性遗忘。
hero: /images/news/20261016-ieee-aiot/kobe-harbour.jpg
hero_alt: 神户港夜景，灯火通明的摩天轮、神户港塔、Mosaic 购物中心与城市天际线倒映在水面上
hero_caption: 日本神户，IEEE AIoT 2026 将于 12 月 14 日至 16 日在神户 Portopia 酒店举行。图片来自会议官网。
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.ieee-aiot.org/2026/" target="_blank" rel="noopener">IEEE AIoT 2026 官网</a>
</p>

卡尔加里讯。DENOS Lab 的三篇论文被 2026 IEEE Annual Congress on Artificial Intelligence of Things（IEEE AIoT）录用，大会将于 12 月 14 日至 16 日在日本神户举行。本次会议由 IEEE 技术协办，汇聚了在机器学习与传感器、车辆及边缘设备网络交汇处开展研究的学者。DENOS Lab 的三篇论文从不同角度回应同一个现实问题，当学习系统所依赖的设备体积小、连接时断时续，甚至在悄无声息中出现故障时，系统如何继续正常运转？

第一篇论文 *Decentralized Maneuver-Prototype Gossip for Trajectory Prediction under Intermittent Connectivity and Faulty Nodes* 由博士研究生 [Yunkai Bao](/zh/team/yunkai-bao/) 领衔，合作者为 Xin Wang 博士与实验室主任 [Steve Drew 博士](/zh/team/steve-drew/)，录用于 ECFIoT 分会。如果智能体之间能够相互学习，预测周边车辆或机器人的下一步动向就会容易得多，但常见做法是设置一台中央服务器，由所有节点向其汇报。Bao 的工作则让节点通过 gossip 协议直接与邻居交换紧凑的驾驶机动原型，这种点对点协议让信息逐跳扩散。论文研究了在链路时通时断、部分节点发送错误信息的情况下，这种交换机制能否保持稳健。这项工作延续了 Bao 关于联邦学习的研究，即充分考虑设备实际可达的频率。

{% include figure.html src="/images/news/20261016-ieee-aiot/ieee-iot-logos.png" alt="IEEE 标志与 IEEE Internet of Things 标志并列" caption="IEEE AIoT 2026 由 IEEE 技术协办，并以 IEEE Internet of Things 为旗帜。" link="none" %}

第二篇论文 *Quantize with Care: Mapping the Safe-Deployment Boundary for Federated Unlearning on AIoT* 由博士候选人 [Jiajun "Gerry" Wu](/zh/team/jiajun-wu/) 领衔，合作者为 Xiaoguang Niu、Henry Leung 博士与 Drew，录用于 STPAioT 分会。随着隐私法规的要求日益严格，联邦遗忘让一个在众多设备上训练的模型能够遗忘某一参与方的贡献。量化则通过压缩模型，使其能够部署在小型设备上。Wu 的论文探讨模型最多能量化到什么程度而不致让遗忘失去可信性，并刻画出两种技术可以安全共同部署的边界。

第三篇论文 *LLM Monitoring for Catastrophic Forgetting in Edge Federated Continual Learning* 由 2026 年加入实验室的暑期实习生 [Farhan Abbas](/zh/team/farhan-abbas/) 领衔，合作者为 Wu 与 Drew，录用于 AAI 分会。在边缘端持续从新数据流中学习的模型，往往会覆盖已经掌握的知识，这种失效被称为灾难性遗忘。在联邦场景下，由于没有任何一方掌握全部数据，这种损失很难察觉。论文让大语言模型承担监测者的角色，在训练过程中留意遗忘正在发生的迹象。

这三篇论文共同拓展了实验室的[联邦学习研究](/zh/projects/federated-learning-edge-orchestration/)，以及更广泛的分布式学习、智能体仿真与推理研究方向。每一篇都把真实设备的约束，包括不稳定的连接、有限的内存和不断变化的数据，视为需要解决的问题，而不是可以假设不存在的麻烦。团队将于 12 月在神户报告这些工作。
