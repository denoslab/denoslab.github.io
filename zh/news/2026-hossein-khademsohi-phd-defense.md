---
layout: event
lang: zh
title: Hossein KhademSohi 顺利通过博士论文答辩
permalink: /zh/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 2026年11月26日
description: 'DENOS Lab 博士候选人 Hossein KhademSohi 于 2026 年 11 月 26 日在卡尔加里大学顺利通过博士论文答辩，论文题为 Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems。'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi 站在投影的 Zoom 远程考官画面前微笑，身旁是 Steve Drew 博士与实验室成员
hero_caption: 居中为 Hossein KhademSohi，他在博士论文答辩后与右二的 Steve Drew 博士、实验室成员以及 Zoom 上的答辩委员会成员合影。
---
卡尔加里讯。DENOS Lab 博士候选人 [Hossein KhademSohi](/zh/team/hossein-khademsohi/) 于 11 月 26 日星期四在卡尔加里大学舒立克工程学院电气与软件工程系顺利通过博士论文答辩。他由 Steve Drew 博士与 Hadi Hemmati 博士共同指导，继 [Jiajun Wu](/zh/news/2026-jiajun-wu-phd-defense/) 三天前通过答辩之后，成为 DENOS Lab 第二位博士毕业生。

他的博士论文 *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems* 从设备在内存、算力和数据上的差异出发。完整的网络对小型设备而言可能开销过大，而在联邦学习（FL）中，共同训练的客户端所上传的更新对共享模型的帮助也并不均等。衡量这种帮助既耗时又难以准确，论文探讨如何高效地衡量它，并让它决定由谁参与训练、训练哪种规模的模型，以及其更新占多大权重。

第一项研究着眼于单台设备。SelfXit 利用固定预训练模型在无标注输入上的输出学习提前退出，并借助神经架构搜索（NAS）选择退出结构，使输入在预测足够可信时即可离开网络。在 CIFAR-100 上的 ResNet-50 中，它减少了 58% 的运算量，准确率下降不到两个百分点，且部署后无需任何标注数据。第二项研究 FedOwen 转向多个客户端共同训练一个模型的场景。用 Shapley 值为客户端上传的每一种组合打分，其开销随客户端数量呈指数增长，因此 FedOwen 采用 Owen 采样对组合进行抽样，复用重复组合的得分，并将结果输入一个兼顾贡献历史与探索少被选中客户端的多臂老虎机。它在 30 种数据集与划分设置中的 28 种取得了最高的最终准确率。

第三项研究 SNOWFL 处理客户端无法训练同一模型的情况。它为每一档模型规模及其中的每个客户端分配贡献度，再据此选择参与者并重新分配其模型规模，在全部八种测试设置中的平均准确率均高于七种基线方法。第四项研究将这一思路应用于真实的软件任务，多家公司在代码不出本地的前提下共同微调用于自动程序修复的 LoRA 适配器。按实测贡献度为每个适配器加权后，Gemma-3-27B 在 SWE-bench-Live 上解决了 25 个问题，而基线为 20 个，相对提升 25%。

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi 与 Steve Drew 博士在 DENOS Lab 的工位间合影" caption="Hossein KhademSohi 与导师 Steve Drew 博士。" class="event-figure--portrait" %}

Hossein 的其他成果包括发表于 Transactions on Machine Learning Research（TMLR）的 SelfXit，以及发表于 ACM MMSys、与模型无关的联邦视频超分辨率方法 FedVSR。全体实验室成员都为他在博士阶段取得的成果感到骄傲。祝贺 KhademSohi 博士！
