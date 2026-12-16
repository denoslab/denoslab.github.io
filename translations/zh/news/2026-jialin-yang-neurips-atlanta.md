---
layout: event
lang: zh
title: Jialin Yang 在亚特兰大 NeurIPS 2026 上展示 D-RPC
seo_title: Jialin Yang 在亚特兰大 NeurIPS 2026 上展示 Structural Rationale Distillation
permalink: /zh/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 2026年12月9日
description: DENOS Lab 博士研究生 Jialin Yang 与并列第一作者、密歇根大学的 Jiankun Wang 一同在亚特兰大举行的 NeurIPS 2026 上展示了论文 Structural Rationale Distillation via Reasoning Space Compression。
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang 佩戴 NeurIPS 参会证站在 D-RPC 海报旁，身后是海报上的流程图与结果表格"
hero_caption: "Jialin Yang 在 D-RPC 海报旁。"
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">在 arXiv 阅读 D-RPC 预印本</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">在 NeurIPS 2026 会议日程中查看论文</a>
</p>

亚特兰大讯。DENOS Lab 博士研究生 [Jialin Yang](/zh/team/jialin-yang/) 本月在亚特兰大举行的 NeurIPS 2026 上展示了实验室的论文 [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139)。NeurIPS 即神经信息处理系统大会，是人工智能研究领域竞争最激烈的会议之一。Yang 与并列第一作者、密歇根大学的 Jiankun Wang 一同站在海报前，向来访者讲解当教师模型每次都用同样的方式讲解相似的问题时，小语言模型如何学会更好地推理。

这篇论文已于 [9 月被主会录用](/zh/news/2026-neurips-d-rpc/)，研究的是如何将大语言模型（LLM）蒸馏为紧凑的小模型。小型学生模型通常用大型教师模型写出的数千份解题过程来训练，而教师模型很少用同一种方法解决两道相似的题目。团队提出的方法是基于推理路径压缩的蒸馏方法，简称 D-RPC，它在训练学生模型之前，先把教师模型的推理结构压缩成一个紧凑的、可复用的推理路径库。对于每一道新题，教师模型检索出一条合适的路径并沿着它作答，于是相似的问题得到相似的讲解，学生模型学到的是可以反复使用的策略。

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang 与 Jiankun Wang 分立于 NeurIPS 海报展厅 A410 号展板两侧，展板上是他们的研究海报 Structural Rationale Distillation via Reasoning Space Compression" caption="左为博士研究生 Jialin Yang，右为并列第一作者、密歇根大学的 Jiankun Wang，两人在亚特兰大 NeurIPS 2026 的海报前合影。" %}

海报上列出了最主要的结果。以 Meta 的 Llama 3.1 8B Instruct 为学生模型时，D-RPC 在五个数学与常识推理基准测试上的平均准确率达到 73.75%，而标准思维链蒸馏为 70.16%。以规模小得多的 Qwen 3 1.7B 为学生模型时，它将竞赛级 MATH 基准上的准确率从 49.21% 提升到 59.72%。中等规模的路径库效果最好，这与论文中 PAC-Bayes 分析的预测一致。

Yang 由实验室主任 [Steve Drew 博士](/zh/team/steve-drew/)指导，Henry Leung 博士共同指导，两人都是论文的合著者。其他作者是密歇根大学的 Jiayu Zhou 博士，以及 11 月在实验室[通过博士论文答辩](/zh/news/2026-jiajun-wu-phd-defense/)的 [Jiajun "Gerry" Wu 博士](/zh/team/jiajun-wu/)。Yang 在会后撰文，感谢两位导师“一直以来的支持、鼓励与指导”，感谢 Zhou“在整个研究过程中富有洞见的指引”，也感谢 Wang 和 Wu 的贡献与合作。

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang 在 A410 号展板的 D-RPC 海报前微笑并竖起大拇指" caption="并列第一作者、密歇根大学的 Jiankun Wang 在海报前。" %}

Yang 写道，“能与来自世界各地的研究者建立联系、交流想法，并了解 AI 的最新进展，是一次很有收获的经历。”他还感谢了每一位到海报前驻足并给出反馈的人，并表示期待继续这项研究，探索新的合作机会。

D-RPC 是 Yang 将大模型推理能力压缩到小模型这一研究计划的最新进展，也是实验室在分布式学习、智能体仿真与推理方面更广泛研究的一部分。推理能力强的小模型可以运行在普通硬件上，离数据所在之处更近，这对于实验室大量工作所处的医疗等隐私敏感场景尤为重要。祝贺 Jialin 和所有合著者！
