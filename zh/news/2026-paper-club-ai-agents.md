---
layout: event
lang: zh
title: 论文研读会开讲，首期聚焦多智能体系统中的协同
permalink: /zh/news/2026-paper-club-ai-agents/
date: 2026-09-18
display_date: 2026年9月18日
description: DENOS Lab 首期论文研读会由实验室的一位 Mitacs Globalink 研究实习（GRI）学生主讲，将 Generative Agents、MetaGPT 与 HALO 三篇论文对照研读，探讨大语言模型智能体如何记忆、如何交接工作，以及如何搜索规划方案。
hero: /images/news/20260918-paper-club/IMG_3047.jpg
hero_alt: DENOS Lab 成员戴着统一的实验室帽子围坐在会议桌旁，屏幕上显示标题幻灯片 AI Agent Co-ordination Across 3 Research Papers
hero_caption: 首期论文研读会现场，实验室成员戴着统一的 DENOS 帽子，屏幕上是主讲人的标题幻灯片。
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="/images/news/20260918-paper-club/slides.pdf" target="_blank" rel="noopener">下载幻灯片（PDF）</a>
  <a class="btn btn--ghost" href="/images/news/20260918-paper-club/brochure.pdf" target="_blank" rel="noopener">下载讲义手册（PDF）</a>
</p>

2026 年 9 月 18 日，DENOS Lab 论文研读会举行了首期活动。这是一个由学生发起的读书会，实验室成员轮流主讲一组论文，大家一起把其中的思想讨论透彻。一位 2026 年在实验室进行 Mitacs Globalink 研究实习（GRI）的学生以 *AI Agent Co-ordination Across 3 Research Papers* 为题拉开了系列活动的序幕。十几位实验室成员戴着统一的 DENOS Lab 帽子坐满了会议室，桌上摆着咖啡和一盒 Timbits 甜甜圈球。主讲人为本次活动准备了一份五页的讲义手册并分发给大家，这样每个人都能一边看屏幕上的讲解，一边在纸面上对照三种架构。

活动以一个为整个上午定下基调的问题开场，这是 AI 智能体干的，还是我自己的问题？主讲人描述了三种常见的失败，智能体只能检索到记忆的碎片，智能体开始对陌生人胡言乱语，智能体忘记了自己被要求做什么，随后指出这三种失败都是基础设施问题，而不是模型问题。大语言模型之所以难以胜任持续的多智能体协作，是因为缺少记忆、协同与执行结构，而三篇论文分别从架构上回应了其中一项缺失。

第一篇论文是 [*Generative Agents: Interactive Simulacra of Human Behavior*](https://arxiv.org/abs/2304.03442)，它在 Smallville 沙盒中放入 25 个能够感知、规划、行动和反思的智能体。讲解的大部分时间花在记忆流上，这是一份用自然语言记录智能体全部经历的日志，此外还讲解了检索评分，它以指数衰减衡量时近性，以模型给出的 1 到 10 的整数衡量重要性，以记忆嵌入之间的余弦相似度衡量相关性。当累积的重要性超过阈值时，反思机制便会启动，提炼出更高层次的洞见，而规划则从一天逐级分解到一小时，再分解到五到十五分钟的具体行动。这部分的结论是，可信的长时程智能体不只是靠更好的模型，还需要一套记忆架构来决定记住什么、推断什么以及何时行动。随后一个一分钟的小组练习请大家推理，为什么夏威夷的地下水隧道会流出腌黄瓜味的水，以一种轻松的方式体会一串智能体能多快地跑偏。

由此引出了第二篇论文 [*MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework*](https://arxiv.org/abs/2308.00352)。简单串联起来的模型会陷入主讲人所说的传话游戏，微小的幻觉在每一环逐级放大，到最后一个智能体时，它所依据的已是对任务的扭曲理解。MetaGPT 把人类的标准作业流程编码为角色，产品经理撰写需求文档，架构师完成系统设计，项目经理按文件列出任务，工程师编写代码，QA 工程师编写单元测试。智能体之间交换的是固定格式的产出物，而不是自由形式的对话，它们把产出物发布到共享消息池，只有在所有前置条件都到齐后才会启动，同时还有一个可执行的反馈循环负责运行测试，并最多调试三次。大家一起看了它与 ChatDev 的对比，MetaGPT 在可执行性上得分 3.75，ChatDev 为 2.25，每行代码消耗 124.3 个 token，ChatDev 为 248.9，所需修订次数为 0.83，ChatDev 为 2.5。由此得出的观点是，结构并不是对模型创造力的束缚，而正是它让多智能体系统可靠到足以交付使用。

{% include figure.html src="/images/news/20260918-paper-club/IMG_3055.jpg" alt="Mitacs GRI 实习生向 DENOS Lab 论文研读会作报告，屏幕上的幻灯片写着 Did an AI agent do that or is this about me" caption="Mitacs GRI 实习生以贯穿整个上午的问题开场，大家对照着打印好的讲义手册跟进讲解。" %}

第三篇论文 [*HALO: Hierarchical Autonomous Logic-Oriented Orchestration for Multi-Agent LLM Systems*](https://arxiv.org/abs/2505.13516) 针对的是让 MetaGPT 在软件领域之外显得脆弱的固定角色。规划智能体把查询分解为子任务并向后传递历史记录，角色设计智能体为每个子任务即时生成智能体画像，再由蒙特卡洛树搜索来协调底层的推理智能体。主讲人逐一讲解了搜索的四个步骤，用 UCB1 规则进行选择，在前沿生成新的智能体进行扩展，由语言模型评审为每个节点打分进行评估，再把分数反向传播给所有祖先节点，这样好的推理路径下次就更容易被选中。同一套架构无需针对任务的专门工程，就能处理 HumanEval 上的代码生成、MMLU 上的通用推理和 MATH 上的算术问题，这部分的启示是，应当把多智能体工作流看作一个搜索问题，而不是一条固定的流水线。

讲义手册最后的对比表从记忆、协同、角色、任务执行、适用领域和关键局限几个维度把三个系统并列比较。Generative Agents 拥有持久记忆和涌现式协同，但运行成本高昂，MetaGPT 拥有结构化的产出物和固定流水线，但一离开软件领域就失效，HALO 拥有动态角色和搜索能力，但每次查询都要从零开始。最后一行成了本次活动余下时间的讨论焦点。三个系统都无法跨运行积累经验，因此每遇到新任务，性能都会归零，在智能体能够随时间积累并迁移知识之前，架构再精巧，系统也仍然是一次性的。对于一个构建急诊科与疏散场景智能体仿真、并为联邦分析配备智能体框架的实验室来说，这一缺口近在眼前，讨论一直持续到最后一张幻灯片之后很久。

本次活动准备的[幻灯片](/images/news/20260918-paper-club/slides.pdf)和[讲义手册](/images/news/20260918-paper-club/brochure.pdf)均可下载。感谢我们的 Mitacs GRI 实习生为今后的活动树立了标杆，也感谢每一位到场参与讨论的成员。
