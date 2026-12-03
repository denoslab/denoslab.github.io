---
layout: project
lang: zh
permalink: /zh/projects/starfish/
title: 安全、可交易、智能体驱动的健康数据共享
card_description: STARFISH 是一个安全、可互操作的全球健康数据共享框架，让个人掌控自己的数据，同时支持合规的科学研究。
description: STARFISH 是 DENOS Lab 开发的安全、可互操作、由个人掌控的健康数据共享框架。其联邦学习组件 Starfish-FL 已经开源，并发表于 ACM Transactions on Computing for Healthcare。
lead: 一个安全、可互操作的全球健康数据共享框架，让个人掌控自己的数据，同时支持合规的科学研究。
links:
  - label: Starfish-FL GitHub 仓库
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: 阅读论文
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: API 参考文档
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte、Tolulope Sajobi 与 Bijoy Menon，卡尔加里大学临床神经科学系与社区健康科学系。"
  - "Jiayu Zhou，密歇根大学信息学院。"
---

健康数据往往在最难流动的地方最有价值。STARFISH 把这视为一个设计问题而非法律问题，构建了这样一个框架，医院与科研机构可以联合开展分析，而每条记录都留在采集它的地方，数据所描述的个人也始终掌控数据的使用方式。

Starfish-FL 是其中的联邦学习与分析组件，以 Apache 2.0 许可证开源，并发表于 ACM Transactions on Computing for Healthcare。联邦学习（FL）已经让机构无需汇集患者记录即可训练模型，但联邦分析的编排、监控与解读，对于最需要它的生物统计学家和临床医生来说仍然遥不可及。Starfish-FL 以一个围绕单一安全不变式构建的多层智能体框架弥合了这一差距。大语言模型只提供建议，无法独立触发任何有实质影响的操作。自主实验智能体通过命令行工具端到端地运行实验，嵌入式路由智能体负责自适应聚合、提前停止与故障分诊，控制器智能体钩子则为各站点的运行人员生成分站点摘要、异常标记与收敛信号。

SafeStop、SafeAggregate 与 SafeTriage 三项混合安全策略，以确定性的前置条件把关每一次站点剔除、提前停止与恢复操作，因此语言模型的失误不会让系统进入不安全状态。所有智能体功能都需要主动开启，关闭后即退回标准联邦学习。平台提供 21 种任务实现，同时支持 Python 与 R，涵盖逻辑回归、Cox 比例风险模型、Kaplan-Meier 生存曲线、泊松与负二项模型、删失回归以及多重插补，每种任务都内置统计诊断，研究人员可以继续使用自己熟悉的语言。

同样的方法已经应用于真实的临床试验数据，通过联邦分析在不汇集患者记录的情况下，复现了 AcT 多中心卒中试验的非劣效性结果。
