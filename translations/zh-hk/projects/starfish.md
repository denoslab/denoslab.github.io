---
layout: project
lang: zh-hk
permalink: /zh-hk/projects/starfish/
title: 安全、可交易、智能體驅動的健康數據共享
card_description: STARFISH 是一個安全、可互操作的全球健康數據共享框架，讓個人掌控自己的數據，同時支持合規的科學研究。
description: STARFISH 是 DENOS Lab 開發的安全、可互操作、由個人掌控的健康數據共享框架。其聯邦學習組件 Starfish-FL 已經開源，並發表於 ACM Transactions on Computing for Healthcare。
lead: 一個安全、可互操作的全球健康數據共享框架，讓個人掌控自己的數據，同時支持合規的科學研究。
links:
  - label: Starfish-FL GitHub 儲存庫
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: 閱讀論文
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: API 參考文件
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte、Tolulope Sajobi 與 Bijoy Menon，卡加利大學臨床神經科學系與社區健康科學系。"
  - "Jiayu Zhou，密歇根大學資訊學院。"
---

健康數據往往在最難流動的地方最有價值。STARFISH 把這視為一個設計問題而非法律問題，構建了這樣一個框架，醫院與科研機構可以聯合開展分析，而每條記錄都留在採集它的地方，數據所描述的個人也始終掌控數據的使用方式。

Starfish-FL 是其中的聯邦學習與分析組件，以 Apache 2.0 授權條款開源，並發表於 ACM Transactions on Computing for Healthcare。聯邦學習（FL）已經讓機構無需匯集患者記錄即可訓練模型，但聯邦分析的編排、監控與解讀，對於最需要它的生物統計學家和臨床醫生來說仍然遙不可及。Starfish-FL 以一個圍繞單一安全不變式構建的多層智能體框架彌合了這一差距。大型語言模型只提供建議，無法獨立觸發任何有實質影響的操作。自主實驗智能體通過命令列工具端到端地運行實驗，嵌入式路由智能體負責自適應聚合、提前停止與故障分診，控制器智能體鈎子則為各站點的營運人員生成分站點摘要、異常標記與收斂信號。

SafeStop、SafeAggregate 與 SafeTriage 三項混合安全策略，以確定性的前置條件把關每一次站點剔除、提前停止與恢復操作，因此語言模型的失誤不會讓系統進入不安全狀態。所有智能體功能都需要主動開啟，關閉後即退回標準聯邦學習。平台提供 21 種任務實現，同時支援 Python 與 R，涵蓋邏輯回歸、Cox 比例風險模型、Kaplan-Meier 生存曲線、泊松與負二項模型、刪失回歸以及多重插補，每種任務都內置統計診斷，研究人員可以繼續使用自己熟悉的語言。

同樣的方法已經應用於真實的臨床試驗數據，通過聯邦分析在不匯集患者記錄的情況下，復現了 AcT 多中心中風試驗的非劣效性結果。
