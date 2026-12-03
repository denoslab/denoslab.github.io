---
layout: event
lang: zh
title: 智能体联邦分析论文 Starfish-FL 发表于 ACM Transactions on Computing for Healthcare
seo_title: Starfish-FL 发表于 ACM Transactions on Computing for Healthcare
permalink: /zh/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: 2026年8月25日
description: DENOS Lab 论文 Starfish-FL, Harnessing Agentic Federated Analytics 发表于 ACM Transactions on Computing for Healthcare，开源框架已在 GitHub 上发布。
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: Starfish-FL 标志，基于 Python 与 R 的智能体联邦学习
hero_link: none
---
DENOS Lab 的论文 [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) 已发表于 ACM Transactions on Computing for Healthcare。作者为 [Yunkai Bao](/zh/team/yunkai-bao/)、[Zainab Saad](/zh/team/zainab-saad/)、[Farhan Abbas](/zh/team/farhan-abbas/)、Kaue Duarte、Tolulope Sajobi、Bijoy Menon、Jiayu Zhou 与 [Steve Drew 博士](/zh/team/steve-drew/)，来自卡尔加里大学电气与软件工程系、临床神经科学系和社区健康科学系，以及密歇根大学信息学院。该框架以 Apache 2.0 许可证在 [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl) 开源，是实验室安全、可交易健康数据共享项目 STARFISH 的联邦学习与分析组件。

联邦学习（FL）让医院和科研机构无需汇集患者记录即可共同构建模型，但联邦分析的编排、监控与解读，对于最需要它的生物统计学家和临床医生来说仍然遥不可及。Starfish-FL 以一个面向跨机构医疗分析的多层智能体框架弥合了这一差距，整个框架围绕单一的安全不变式构建。大语言模型只提供建议，无法独立触发任何有实质影响的操作。智能体分三个层级运行。自主实验智能体通过命令行工具端到端地编排实验，嵌入式路由智能体负责自适应聚合、提前停止与故障分诊，控制器智能体钩子则为各站点的运行人员生成分站点摘要、异常标记与收敛信号。

SafeStop、SafeAggregate 与 SafeTriage 三项混合安全策略，以确定性的前置条件把关每一次站点剔除、提前停止与恢复操作，因此只要这些守卫条件本身正确，语言模型的失误就不会导致不安全的状态转换。所有智能体功能都需要主动开启，关闭后会平稳退回标准联邦学习。在底层，平台提供 21 种任务实现，同时支持 Python 与 R，涵盖逻辑回归、Cox 比例风险模型、Kaplan-Meier 生存曲线、泊松与负二项模型、删失回归以及多重插补，每种任务都内置统计诊断，研究人员可以继续使用自己熟悉的语言。

评估覆盖四家大语言模型提供商，并给出多次重复运行的置信区间。使用托管模型时，任务选择的准确率约为 97%，在线 SafeStop 策略节省了 50% 至 70% 的训练轮次且准确率没有损失，安全策略验证在注入故障的情况下达到 100% 的安全操作率，证实了维护安全的是确定性守卫，而不是语言模型。

代码、文档以及用于在本地试用整个系统的 Docker 工作台均已发布在 [GitHub](https://github.com/denoslab/starfish-fl) 上，完整的 API 参考文档见 [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/)。祝贺 Yunkai、Zainab、Farhan 以及我们的合作者！
