---
layout: event
lang: zh
title: DENOS Lab 两篇论文入选 NeurIPS 2026 主会及其 SLM-Agents 研讨会
seo_title: DENOS Lab 两篇论文入选 NeurIPS 2026 与 SLM-Agents 研讨会
permalink: /zh/news/2026-neurips-d-rpc/
date: 2026-09-29
display_date: 2026年9月29日
description: DENOS Lab 将在巴黎举行的 NeurIPS 2026 上发表两篇论文。博士研究生 Jialin Yang 与 Gerry Wu 携手密歇根大学合作者完成的 Structural Rationale Distillation via Reasoning Space Compression 被主会录用，Gerry Wu 提出的 LegitOnEdge 基准测试面向边缘设备上智能体小语言模型的可靠性，被 SLM-Agents 研讨会录用。
hero: /images/news/20260928-neurips-accepted/neurips-logo.png
hero_alt: 神经信息处理系统大会（NeurIPS）标志
hero_link: none
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">在 arXiv 阅读 D-RPC 预印本</a>
  <a class="btn btn--ghost" href="https://slmw2026.github.io/" target="_blank" rel="noopener">了解 SLM-Agents 研讨会</a>
</p>

卡尔加里讯。DENOS Lab 的研究人员将在 NeurIPS 2026 上发表两篇论文。NeurIPS 即神经信息处理系统大会，是人工智能研究领域竞争最激烈的会议之一，今年 12 月在巴黎举行。两篇论文都在探讨同一个问题，即如何让小语言模型在数据中心之外也能表现出色。第一篇被主会录用，研究表明，当教师模型每次都用同样的方式讲解相似的问题时，小型 AI 模型能学会更好地推理。第二篇被 SLM-Agents 研讨会录用，研究表明，小模型所运行的设备本身就可能决定一个 AI 智能体的成败。

第一篇论文 [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) 由 DENOS Lab 博士研究生 [Jialin Yang](/zh/team/jialin-yang/) 主导，合著者包括博士候选人 [Jiajun "Gerry" Wu](/zh/team/jiajun-wu/)、Henry Leung 博士，以及舒立克工程学院电气与软件工程系的实验室主任 [Steve Drew 博士](/zh/team/steve-drew/)。密歇根大学的 Jiankun Wang 与 Jiayu Zhou 博士也参与了这项工作，其中 Jiankun Wang 与 Yang 并列第一作者。

{% include figure.html src="/images/news/20260928-neurips-accepted/neurips-authors.jpg" alt="Gerry Wu、Steve Drew 博士与 Jialin Yang 在草坪上微笑自拍，身后是常青树、秋日的白杨、群山与蓝天" caption="左起依次为博士候选人 Gerry Wu、实验室主任 Steve Drew 博士与博士研究生 Jialin Yang。" class="event-figure--portrait" %}

这项工作针对的是当今 AI 走向更小、更便宜过程中的一个核心问题。前沿大语言模型（LLM）推理能力强，但运行成本高昂，因此开发者常常对其进行蒸馏，用大型教师模型写出的数千份解题过程，也就是推理依据，来训练一个紧凑的学生模型。问题在于，教师模型很少用同一种方法解决两道相似的题目。作者把它比作一位厨师，同一道菜每次都做得不一样。学生模型接收到这种不一致的示范，最终记住的是一次性的技巧，而不是可以反复使用的策略。

他们给出的方案是基于推理路径压缩的蒸馏方法，简称 D-RPC。训练开始之前，教师模型先解答约占训练题目 5% 的一小批种子题，系统再按意图对这些解答进行归类，形成一个紧凑的、可复用的高层推理路径库。对于每一道新的训练题，D-RPC 从路径库中检索最相关的路径，并要求教师模型沿着其中一条路径写出完整解答。这样，相似的问题得到相似的讲解，不同类型的问题仍然采用不同的方法。当教师模型发现一种行之有效的新策略时，系统会先将其暂存，再定期并入路径库，因此路径库会随着新题型的出现而不断扩充。随后，学生模型借助轻量级训练技术 LoRA，在这些风格一致的推理依据上进行微调。

这自然引出一个问题，路径库应该多大才合适。路径太少，有些问题找不到合适的路径。路径太多，监督信号又会重新趋向噪声。团队借助 PAC-Bayes 分析来权衡这一取舍，这是一种用于界定模型泛化能力的数学框架，其给出的界预测最佳点位于中间区域。实验结果与之吻合。在小学数学基准测试 GSM8K 上，含 75 条路径的路径库取得了 84.34% 的准确率，高于 50 条路径的 83.19% 和 125 条路径的 82.90%。

研究人员以 GPT-5.1 作为教师模型，测试了两个学生模型，分别是 Meta 的 Llama 3.1 8B Instruct 和规模小得多的 Qwen 3 1.7B，评测覆盖 GSM8K、AQUA、StrategyQA、AI2ARC 和 MATH 五个数学与常识推理基准测试。以 Llama 为学生模型时，D-RPC 在全部五个基准上都取得了最高准确率，平均达到 73.75%，而标准思维链蒸馏为 70.16%。提升最大的是最难的测试，在竞赛级 MATH 基准上比次优方法高出 3.53 个百分点，在 AQUA 上高出 3.50 个百分点。以 17 亿参数的 Qwen 为学生模型时，D-RPC 在五个基准中的四个上领先，并将 MATH 准确率从思维链蒸馏的 49.21% 提升到 59.72%，增幅超过 10 个百分点。它还胜过了大量依赖模板的 SuperCorrect 方法，同时使用的 token 明显更少。

作者也坦率地说明了代价与尚待解决的问题。构建路径库并引导教师模型，所需的教师查询次数约为标准思维链蒸馏的两倍，不过这笔开销只需离线支付一次，不会拖慢训练完成后的学生模型。所有实验都只使用了一个教师模型和两个学生模型，任务也限于数学与常识推理，因此这些收益能否推广到其他教师模型、其他模型规模，或者代码生成等任务，仍有待检验。

第二篇论文 *The Device Decides: Benchmarking the Reliability of Agentic SLMs at the Edge* 由 Wu 主导，Zhou 与 Drew 为合著者。论文被 SLM-Agents 研讨会录用，这是 NeurIPS 首个面向智能体系统小语言模型的研讨会，将于 12 月 13 日在巴黎举行。

小语言模型（SLM）智能体是能够规划并执行多步骤任务的 AI 助手，如今已经可以直接运行在手机、机器人和嵌入式计算机上。开发者通常根据模型能力来选择部署哪个模型，也就是看它在标准基准测试上的得分。Wu 认为，这个分数忽略了模型真正部署之后最关键的东西。最慢的响应需要多长时间，模型两次给出的答案是否一致，它的置信度与准确率是否匹配，这些既取决于模型本身，也同样取决于硬件和软件栈。论文把这称为设备端性能可靠性，而据作者所知，目前还没有任何能力基准测试报告这一指标。

为了度量它，团队构建了 LegitOnEdge，这一基准测试在智能体小语言模型实际运行的边缘设备上对其进行测试。他们在两台 NVIDIA 设备上评估了五个参数量从 38 亿到 80 亿不等的指令微调模型，一台是紧凑的 Jetson Orin Nano，另一台是桌面级的 DGX Spark，评测涵盖四类工作负载。结果令人瞩目。同一个模型在不同设备上运行时，完成多步骤智能体任务集的比例差异很大，而且在两种构建之间，只有部分输出是逐字节一致的。由延迟、吞吐量和能耗构成的可靠性得分与模型能力之间没有可检测到的关联，因此一个在排行榜上名列前茅的模型，并不能保证在特定设备上表现可靠。作者的结论是，智能体小语言模型的部署方案，应当依据模型在目标设备上实测的可靠性来排序，而不是只看模型本身。

两篇论文贯穿着同一条研究主线。D-RPC 是 Yang 将大模型推理能力压缩到小模型这一研究计划的最新进展，LegitOnEdge 则建立在 Wu 将小语言模型用于急诊科决策支持的工作之上，在那里模型必须运行在本地硬件上。两者都属于实验室在分布式学习、智能体仿真与推理方面的更广泛研究。推理能力强、行为可预测的小模型可以运行在普通硬件上，离数据所在之处更近，这对于实验室大量工作所处的医疗等隐私敏感场景尤为重要。
