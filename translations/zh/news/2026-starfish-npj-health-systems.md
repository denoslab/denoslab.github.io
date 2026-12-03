---
layout: event
lang: zh
title: DENOS Lab 关于患者主导的智能体健康数据交换的论文发表于 npj Health Systems
seo_title: STARFISH 患者主导的健康数据交换框架发表于 npj Health Systems
permalink: /zh/news/2026-starfish-npj-health-systems/
date: 2026-09-25
display_date: 2026年9月25日
description: DENOS Lab 的观点文章 Patient-governed agentic health data exchange 发表于 npj Health Systems，提出了 STARFISH 框架，让个人健康 AI 智能体按照每位患者自己的条件，为健康数据进行协商、授权并获得报酬。
hero: /images/news/20260925-starfish-npj/starfish-fig1.png
hero_alt: STARFISH 架构概览，个人健康智能体管理来自电子健康档案、健康应用、可穿戴设备和智能设备的健康记录，研究智能体代表临床试验、公共卫生机构、研究人员和制药公司行事，两者之间由支付网络连接
hero_caption: STARFISH 架构。个人健康智能体负责清洗、筛选、发布、协商并交付个人的健康数据，研究智能体代表数据使用方进行发现、匹配、协商、签约与付款，支付网络则在两者之间完成结算。图片为 Drew 等人 2026 年发表于 npj Health Systems 的论文中的图 1，依据 CC BY-NC-ND 4.0 许可使用。
hero_link: https://www.nature.com/articles/s44401-026-00155-3/figures/1
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.nature.com/articles/s44401-026-00155-3" target="_blank" rel="noopener">在 npj Health Systems 阅读论文</a>
</p>

卡尔加里讯。如果每位患者都有一个 AI 助手，它唯一的任务就是守护患者的健康数据，并在患者选择共享数据时帮他们获得报酬，会是怎样的情景？由卡尔加里大学研究人员领衔的团队在周五发表于 Nature Portfolio 旗下期刊 *npj Health Systems* 的一篇新论文中，描绘了这样的未来。

这篇观点文章 [*Patient-governed agentic health data exchange*](https://www.nature.com/articles/s44401-026-00155-3) 由舒立克工程学院电气与软件工程系的 DENOS Lab 主任 [Steve Drew 博士](/zh/team/steve-drew/)、博士研究生 [Guojun Tang](/zh/team/guojun-tang/) 和硕士研究生 [Zainab Saad](/zh/team/zainab-saad/) 撰写，合著者还有密歇根大学信息学院的 Jiayu Zhou 博士、宾夕法尼亚大学佩雷尔曼医学院的 Yong Chen 博士，以及威尔康奈尔医学院的 Fei Wang 博士。文章提出了 STARFISH，即 Secure Transactable Agentic Research Framework for Interoperable Sharing of Health data，并以开放获取形式发表。

文章要解决的问题，任何尝试转移过病历的人都不会陌生。健康数据分散在医院系统、检验数据库、健身追踪器和手机应用中，彼此之间很少互通，而为科研共享这些数据，至今仍依赖人工文书、一次性协议和很少有人细读的知情同意书。作者援引了 2025 年的一项全球荟萃分析，结果显示，在有适当保障的前提下，77% 的人愿意为科研共享自己的健康数据，但当数据接收方是私营公司时，人们对数据使用方式的信任度会降至约 54%。而那些确实共享了数据的患者，也很少得到任何回报。

在 STARFISH 框架下，每个人都将拥有一个个人健康智能体（PHA），这是一个完全由本人掌控的 AI 助手，它把来自诊所、可穿戴设备、基因检测和健康应用的记录汇集成一份私密的纵向健康档案。医院、公共卫生机构、临床试验组织方和制药企业则运行研究智能体，发布各自所需的数据。当某项请求与患者的个人资料以及患者用日常语言设定的偏好相匹配时，两个智能体会就数据范围、用途、期限和报酬进行协商，而对于任何新的或高风险的事项，个人健康智能体都会先征得患者同意。

交易以一份同意授权书敲定，这是一份用患者私钥签署的数字合同，写明谁可以获得哪些数据、用于什么目的、使用多长时间以及依据什么条款，并且无法被悄悄篡改或伪造。当原始记录过于敏感、不宜离开患者之手时，分析授权书则把研究送到数据那里。借助联邦学习，研究智能体的模型在患者自己的设备上训练，只有学习得到的更新会被传回，这与实验室上月发表于 ACM Transactions on Computing for Healthcare 的开源框架 [Starfish-FL](/zh/news/starfish-fl-acm-health/) 采用的是同一思路。

支付机制是内置的。STARFISH 借鉴智能体支付协议（AP2），把报酬与授权书绑定，只有在约定的款项到账后才交付数据，报酬形式可以是现金、数字代币或服务积分。合规层会根据患者和请求方所在地判断适用哪些法律，例如一家美国公司请求欧洲患者的数据时，数据在流转之前会同时接受 GDPR 和 HIPAA 的审查。患者可以查看其智能体所做的每一项有记录的决定，随时修改偏好，也可以完全撤回同意。

作者认为，最早的显著收益将出现在罕见病临床试验中，这类试验的合格患者数量少且分布分散。研究智能体可以发布入组标准，由匹配的个人智能体在几天内作出回应，而传统招募往往需要数月，这也能让试验走出大型学术中心。药物和医疗器械的安全监测也可以照此运作，个人智能体能够根据用药记录和可穿戴设备数据实时标记不良事件，而不必等待自愿上报。

文章也坦率指出了面临的障碍。智能体数据交换的前提是可靠的网络、兼容的设备和一定的数字素养，而农村、老年和低收入患者可能并不具备这些条件，报酬也可能对急需用钱的人形成不当诱导。AI 智能体仍会出错，而一旦出错，法律对责任归属几乎没有规定。已经交给第三方的数据，在撤回同意之后也无法保证被删除。作者呼吁开展试点部署，建立智能体行为的安全基准测试，并在患者、监管机构和卫生系统共同参与下设立监管沙盒。

这篇论文源自实验室关于安全、可交易健康数据共享的 [STARFISH 项目](/zh/projects/starfish/)，是实验室在分布式学习、智能体仿真与推理方面研究的一部分。
