---
layout: event
lang: zh
title: Ruili Xu 关于智能体野火疏散仿真的研究在 IEEE SMC 2026 上报告
permalink: /zh/news/2026-ieee-smc/
date: 2026-10-07
display_date: 2026年10月7日
description: Steve Drew 博士在华盛顿州贝尔维尤举行的 2026 IEEE International Conference on Systems, Man, and Cybernetics 上，报告了即将加入 DENOS Lab 的学生 Ruili Xu 的摘要论文。这项工作将实验室的野火疏散仿真器与大语言模型智能体社交仿真框架 OASIS 相结合，研究官方预警、邻里行为和推荐算法如何影响居民的撤离时机。
hero: /images/news/20261007-ieee-smc/steve-drew-smc-banner.jpg
hero_alt: Steve Drew 博士站在 IEEE SMC 2026 横幅前，横幅上写着 IEEE International Conference on Systems, Man, and Cybernetics, Human-Centric Intelligence Shaping the Digital Future, October 4 to 7, 2026, Bellevue, WA, USA
hero_caption: Steve Drew 博士在华盛顿州贝尔维尤的 IEEE SMC 2026 会场，他于 10 月 7 日在此报告了这篇摘要论文。
---
华盛顿州贝尔维尤讯。DENOS Lab 主任 [Steve Drew 博士](/zh/team/steve-drew/)本月前往西雅图地区，出席 [2026 IEEE International Conference on Systems, Man, and Cybernetics](https://www.ieeesmc2026.org/)（SMC）。会议于 10 月 4 日至 7 日在 Hyatt Regency Bellevue 举行，主题为“Human-Centric Intelligence: Shaping the Digital Future”。在会议最后一天下午，他报告了摘要论文 *Simulating Socially Mediated Wildfire Evacuation Decisions with LLM Agents*，这篇论文由即将加入 DENOS Lab 的学生 [Ruili Xu](/zh/team/ruili-xu/) 完成，Drew 为合著者。

这场报告是 10 月 7 日星期三 WeB12 分会的首个报告，归属于会议的 Social simulations、Artificial Social Intelligence 与 Generative AI 主题。研究的出发点是，一个家庭是否从野火中撤离，并不只取决于火情本身。官方预警、邻居的举动以及社交媒体上出现的内容，都会左右这一决定。现有的疏散仿真器能够很好地处理交通、路线选择和出发时机，但通常用固定规则来决定居民是否撤离，而固定规则无法反映人们如何回应那些每分钟都在变化、并经由他人传递而来的信息。

{% include figure.html src="/images/news/20261007-ieee-smc/smc-conference-banners.jpg" alt="会场的两块立式横幅，一块是 AICA 2026 Competition 的，另一块是 IEEE SMC 2026 的，列出了主旨演讲嘉宾 Mengchu Zhou、Danielle Belgrave 与 Hiroshi Ishiguro" caption="Hyatt Regency Bellevue 会场的会议横幅。SMC 2026 的主旨演讲嘉宾为 Mengchu Zhou、Danielle Belgrave 与 Hiroshi Ishiguro。" class="event-figure--portrait" %}

这项研究将实验室自主研发的野火疏散仿真器 [AgentEvac](/zh/projects/agent-evac/) 与 OASIS 相连接，后者是一个用于大规模模拟社交媒体平台的开源大语言模型智能体框架。每位居民都成为一个大语言模型智能体，阅读官方公告，观察邻里行为，接收由平台推荐算法挑选的帖子，然后决定是否撤离以及何时撤离。这种结合让团队能够从居民而非交通工程师的视角研究疏散。

团队以新斯科舍省 Halifax 和 Tantallon 为原型构建场景，后者是在 2023 年野火中被疏散的郊区。初步的单次运行结果揭示了一个团队原本并未着意寻找的发现。仿真中的撤离时机受底层语言模型选择的影响，至少与受平台推荐策略的影响一样大。对于任何计划用大语言模型智能体检验应急沟通策略的人来说，这是一个值得牢记的提醒，因为关于某项策略的结论，可能在一定程度上只是关于驱动智能体的那个模型的结论。

这篇摘要论文源自 Xu 在 DENOS Lab 度过的暑期，随着 Xu 以研究生身份加入实验室，这项工作也将继续推进。它拓展了实验室在分布式学习、智能体仿真与推理方面的研究，AgentEvac 已经将遵循防护行动决策模型（PADM）的大语言模型驱动家庭与 SUMO 交通仿真结合起来。在此之上再加入一层社交维度，提出了一个更难的问题，一个社区在灾难中彼此分享的信息，会如何改变它撤离的速度。
