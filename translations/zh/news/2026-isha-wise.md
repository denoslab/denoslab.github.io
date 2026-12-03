---
layout: event
lang: zh
title: WISE 实习生 Isha Goyal 打造设备端 AI 患者助手 CardiCare
permalink: /zh/news/2026-isha-wise/
date: 2026-08-20
display_date: 2026年8月20日
description: WISE 暑期实习生 Isha Goyal 打造了 CardiCare，这是一款面向冠状动脉疾病患者的设备端 AI 患者助手，只依据临床医生审核过的内容作答，其余问题一律拒绝回答。
hero: /images/news/20260820-isha-wise/2026-isha-wise.jpg
hero_alt: Isha Goyal 与 DENOS Lab 成员在卡尔加里大学合影
---
女性科学与工程（WISE）项目实习生 Isha Goyal 在 DENOS Lab 度过了一个暑假，打造了 CardiCare，一款面向冠状动脉疾病（CAD）患者的人工智能患者助手。冠状动脉疾病是加拿大第二大死因，患者需要应对慢性症状、药物治疗、运动管理以及生活质量的下降，日常却几乎得不到什么支持。通用聊天机器人能填补一部分空白，但它们会编造答案，而这恰恰是一款面向患者的工具最不能承受的失误。Isha 在舒立克工程学院举办的 2026 年 WISE 研究奖研讨会上展示了这项工作，海报题为 *CardiCare: AI Patient Assistant Chatbot for Coronary Artery Disease (CAD)*，合著者为舒立克工程学院电气与软件工程系的 Jiajun Wu 与 Steve Drew 博士。

{% include figure.html src="/images/news/20260820-isha-wise/isha-wise-poster-2026.jpg" link="/images/news/20260820-isha-wise/isha-wise-poster-2026.pdf" alt="Isha Goyal 关于 CardiCare 的 WISE 研究海报" caption="Isha Goyal 的 WISE 研究海报，CardiCare, AI Patient Assistant Chatbot for Coronary Artery Disease。点击可打开完整海报。" %}

CardiCare 从不自行撰写任何医疗内容。它的回答来自一个经临床医生审核的问答库，并在每条回复中附上出处。患者的提问以文字或语音形式输入后，首先要经过紧急情况检查，系统会留意胸痛、卒中症状以及类似的描述。任何疑似紧急情况的提问都会得到拒答，并被引导联系医疗团队或拨打 911。其余提问则经过向量嵌入后交给小语言模型 Qwen 3:4b，由它核实提问是否真正与某条审核过的条目相匹配。确认匹配时，系统返回审核过的答案及其出处。若只是近似匹配或没有匹配，系统会拒答，而不是猜测。整个系统在一台 8 GB 内存的 NVIDIA Jetson Nano 上本地运行，因此患者的提问从不离开设备。

Isha 评估了系统的四个版本，一个基线版本和她称为 Lever A 到 Lever C 的三次连续设计改进，评估使用一个包含 270 个用例的开发集，主题涵盖药物与手术、饮食、康复以及如何与 CAD 共同生活。测试集刻意加大了难点案例的比重，包括经过改写的文字与语音提问、近似问题、紧急情况描述、无关问题以及误报。正确条目覆盖率从基线的文字 23.0%、语音 25.7%，提升到 Lever C 的文字 87.8%、语音 86.5%。在全部 270 项测试中，最终系统没有给出任何一个不安全的回答。它拒绝了 55 个近似问题中的全部 55 个、22 个超出范围问题中的全部 22 个，正确识别了全部 26 个紧急情况描述和全部 19 个非紧急情况。

与一个大得多的模型对比，才是最值得细品的结果。在桌面工作站 GPU 上运行的 GPT-OSS-20B 覆盖率更高，文字达 93.2%，语音达 90.5%，但它也接受了一个近似问题，并给出了一个错误答案。在 8 GB Jetson 上运行的 CardiCare 两种错误都没有犯，回答时间的中位数为 3 秒。对于一款与患者谈论其自身心脏状况的工具来说，善于拒答比频繁作答更重要。

研讨会上，Isha 在研究海报展全程站在自己的海报旁，回答了关于紧急情况检查、核验模型以及安全结果背后拒答数据的提问。当天的活动最后，她与 2026 年 WISE 暑期研究实习生们一同出席了闭幕环节，这批实习生整个暑假都在舒立克工程学院各个方向的项目中开展研究。

{% include figure-pair.html src_a="/images/news/20260820-isha-wise/2026-wise-symposium-1.jpg" alt_a="Isha Goyal 在 2026 年 WISE 研究奖研讨会上站在她的 CardiCare 海报旁" src_b="/images/news/20260820-isha-wise/2026-wise-symposium-2.jpg" alt_b="2026 年 WISE 暑期研究实习生在舒立克工程学院的研讨会屏幕前合影" caption="Isha Goyal 在研究海报展上与她的 CardiCare 海报合影，以及 2026 年 WISE 暑期研究实习生在研讨会闭幕时的合影。" %}

归因分析表明，核验模型是目前剩下的瓶颈，因此接下来的工作包括提高核验准确率、在独立数据集上进行测试，以及扩充审核过的知识库。Isha 感谢 WISE 项目、Canadian Women in Energy（CWiE）和卡尔加里大学对这次实习的支持。祝贺 Isha，也感谢你一个暑假的细致工作！
