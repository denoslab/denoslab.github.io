---
layout: event
lang: zh
title: DENOS Lab 在澳门 IEEE GLOBECOM 2026 上展示 FL-MAESTRO
seo_title: FL-MAESTRO 亮相澳门 IEEE GLOBECOM 2026 | DENOS Lab
permalink: /zh/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 2026年12月10日
description: Steve Drew 博士在澳门举行的 IEEE GLOBECOM 2026 上展示了 FL-MAESTRO，这是由 Jiajun Wu 博士主导、面向资源受限联邦学习的多智能体 LLM 编排器。
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "Steve Drew 博士在 IEEE GLOBECOM 2026 互动展示环节的 14 号展位自拍，身后的大屏幕上是 FL-MAESTRO 海报，旁边的笔记本电脑上打开着论文"
hero_caption: "Steve Drew 博士在澳门 IEEE GLOBECOM 2026 互动展示环节的 FL-MAESTRO 展位。"
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">在 arXiv 阅读 FL-MAESTRO 论文</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">在 GitHub 获取代码</a>
</p>

澳门讯。实验室主任 [Steve Drew 博士](/zh/team/steve-drew/)在 IEEE GLOBECOM 2026 上展示了 DENOS Lab 的论文 [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518)。IEEE GLOBECOM 即 IEEE 全球通信大会，于 12 月 7 日至 11 日在澳门举行。他在 12 月 10 日星期四的互动展示环节作了报告，海报显示在 14 号展位的大屏幕上，论文则在笔记本电脑上打开，供想了解细节的来访者查阅。

这篇论文由 [Jiajun "Gerry" Wu 博士](/zh/team/jiajun-wu/)主导，他已于 11 月在实验室[通过博士论文答辩](/zh/news/2026-jiajun-wu-phd-defense/)。合著者包括硕士研究生 [Zirui Wang](/zh/team/zirui-wang/)、Qiang Ye 博士与 Drew，三人均来自卡尔加里大学电气与软件工程系，以及密歇根大学信息学院的 Jiayu Zhou 博士。

联邦学习（FL）让手机、车辆、无人机和传感器在数据不离开设备的前提下共同训练一个共享模型。在真实的边缘网络中，这些设备及其链路时断时续，因此服务器在每一轮都要同时解决三个问题。它必须选定通信拓扑，决定每个客户端承担多少工作，并挑选合并各客户端更新的规则。传统方法固定其中两项，只调整一项。代价体现为被浪费的轮次能耗，即电量几乎耗尽的客户端被纳入某一轮，在训练和上传中耗光电量，却在其更新被使用之前就掉线了。在论文的实验中，标准基线方法因此损失了超过 30% 的轮次能耗。

FL-MAESTRO 将这三项决策放在一起作出。三个专职的大语言模型（LLM）智能体各自分析其中一项，一个协调者将它们的分析合并为单一决策，再由一个不涉及 LLM 的可行性检查在该轮运行之前确认这一决策。由于编排器会读取服务器的预测失败列表，它会把更新永远不会被聚合的客户端留在场外。它还把每个客户端的状态读作一份纯文本档案，因此同一个编排器可以扩展到新的设备类型，而无需为每一类设备单独建立能耗模型。

在非独立同分布（non-IID）的 CIFAR-10 基准上，FL-MAESTRO 的准确率与最强的能耗感知基线相当，同时把被浪费的轮次能耗从三分之一以上降到接近于零。把云端模型 GPT-4.1-mini 换成在 NVIDIA DGX Spark 上本地运行的开放权重模型 Qwen3.5-35b 后，结果依然成立，因此编排器并不依赖云服务，这在数据必须留在本地的场合尤为重要。作者说明，三个随机种子上的准确率领先在方向上一致，但尚未达到统计显著，更大规模的部署则留待今后的工作。代码已[在 GitHub 上开源](https://github.com/denoslab/FL-MAESTRO)。

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="一扇敞开的宴会厅大门，门旁立着 IEEE Global Communications Conference 2026 的指示牌，上面列有 12 月 10 日星期四举行的 IEEE Internet of Things Journal 编委会会议" caption="IEEE GLOBECOM 2026 期间 IEEE Internet of Things Journal 编委会会议的会议室。" %}

此行还包括编辑服务工作。Drew 是 IEEE Internet of Things Journal 的副主编，他参加了该期刊于同日下午在大会期间举行的编委会会议。

FL-MAESTRO 把实验室在分布式学习、智能体仿真与推理方面的两条研究主线结合在一起。它将 LLM 智能体用于联邦学习自身的编排，让依靠电池供电的边缘设备在训练时把能量花在真正起作用的更新上。祝贺 Gerry 和所有合著者！
