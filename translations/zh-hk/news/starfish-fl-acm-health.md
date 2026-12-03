---
layout: event
lang: zh-hk
title: 智能體聯邦分析論文 Starfish-FL 發表於 ACM Transactions on Computing for Healthcare
seo_title: Starfish-FL 發表於 ACM Transactions on Computing for Healthcare
permalink: /zh-hk/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: 2026年8月25日
description: DENOS Lab 論文 Starfish-FL, Harnessing Agentic Federated Analytics 發表於 ACM Transactions on Computing for Healthcare，開源框架已在 GitHub 上發佈。
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: Starfish-FL 標誌，基於 Python 與 R 的智能體聯邦學習
hero_link: none
---
DENOS Lab 的論文 [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) 已發表於 ACM Transactions on Computing for Healthcare。作者為 [Yunkai Bao](/zh-hk/team/yunkai-bao/)、[Zainab Saad](/zh-hk/team/zainab-saad/)、[Farhan Abbas](/zh-hk/team/farhan-abbas/)、Kaue Duarte、Tolulope Sajobi、Bijoy Menon、Jiayu Zhou 與 [Steve Drew 博士](/zh-hk/team/steve-drew/)，來自卡加利大學電氣與軟件工程系、臨床神經科學系和社區健康科學系，以及密歇根大學資訊學院。該框架以 Apache 2.0 許可證在 [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl) 開源，是實驗室安全、可交易健康數據共享項目 STARFISH 的聯邦學習與分析組件。

聯邦學習（FL）讓醫院和科研機構無需匯集患者記錄即可共同構建模型，但聯邦分析的編排、監控與解讀，對於最需要它的生物統計學家和臨床醫生來說仍然遙不可及。Starfish-FL 以一個面向跨機構醫療分析的多層智能體框架彌合了這一差距，整個框架圍繞單一的安全不變式構建。大型語言模型只提供建議，無法獨立觸發任何有實質影響的操作。智能體分三個層級運行。自主實驗智能體透過命令列工具端到端地編排實驗，嵌入式路由智能體負責自適應聚合、提前停止與故障分診，控制器智能體鈎子則為各站點的運行人員生成分站點摘要、異常標記與收斂信號。

SafeStop、SafeAggregate 與 SafeTriage 三項混合安全策略，以確定性的前置條件把關每一次站點剔除、提前停止與恢復操作，因此只要這些守衞條件本身正確，語言模型的失誤就不會導致不安全的狀態轉換。所有智能體功能都需要主動開啟，關閉後會平穩退回標準聯邦學習。在底層，平台提供 21 種任務實現，同時支持 Python 與 R，涵蓋邏輯回歸、Cox 比例風險模型、Kaplan-Meier 生存曲線、泊松與負二項模型、刪失回歸以及多重插補，每種任務都內置統計診斷，研究人員可以繼續使用自己熟悉的語言。

評估覆蓋四家大型語言模型供應商，並給出多次重複運行的置信區間。使用託管模型時，任務選擇的準確率約為 97%，網上 SafeStop 策略節省了 50% 至 70% 的訓練輪次且準確率沒有損失，安全策略驗證在注入故障的情況下達到 100% 的安全操作率，證實了維護安全的是確定性守衞，而不是語言模型。

程式碼、文件以及用於在本地試用整個系統的 Docker 工作台均已發佈在 [GitHub](https://github.com/denoslab/starfish-fl) 上，完整的 API 參考文件見 [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/)。祝賀 Yunkai、Zainab、Farhan 以及我們的合作者！
