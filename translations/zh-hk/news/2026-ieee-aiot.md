---
layout: event
lang: zh-hk
title: DENOS Lab 三篇論文被神戶 IEEE AIoT 2026 錄用
seo_title: DENOS Lab 三篇論文入選日本神戶 IEEE AIoT 2026
permalink: /zh-hk/news/2026-ieee-aiot/
date: 2026-10-16
display_date: 2026年10月16日
description: DENOS Lab 三篇論文被在日本神戶舉辦的 2026 IEEE Annual Congress on Artificial Intelligence of Things 錄用，分別由 Yunkai Bao、Jiajun Wu 與 Farhan Abbas 領銜，研究連接不穩定條件下的去中心化軌跡預測、聯邦遺忘的安全量化邊界，以及利用大型語言模型監測邊緣聯邦持續學習中的災難性遺忘。
hero: /images/news/20261016-ieee-aiot/kobe-harbour.jpg
hero_alt: 神戶港夜景，燈火通明的摩天輪、神戶港塔、Mosaic 購物中心與城市天際線倒映在水面上
hero_caption: 日本神戶，IEEE AIoT 2026 將於 12 月 14 日至 16 日在神戶 Portopia 酒店舉行。圖片來自會議官網。
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.ieee-aiot.org/2026/" target="_blank" rel="noopener">IEEE AIoT 2026 官網</a>
</p>

卡加利訊。DENOS Lab 的三篇論文被 2026 IEEE Annual Congress on Artificial Intelligence of Things（IEEE AIoT）錄用，大會將於 12 月 14 日至 16 日在日本神戶舉行。本次會議由 IEEE 技術協辦，匯聚了在機器學習與感應器、車輛及邊緣設備網絡交匯處開展研究的學者。DENOS Lab 的三篇論文從不同角度回應同一個現實問題，當學習系統所依賴的設備體積小、連接時斷時續，甚至在悄無聲息中出現故障時，系統如何繼續正常運轉？

第一篇論文 *Decentralized Maneuver-Prototype Gossip for Trajectory Prediction under Intermittent Connectivity and Faulty Nodes* 由博士研究生 [Yunkai Bao](/zh-hk/team/yunkai-bao/) 領銜，合作者為 Xin Wang 博士與實驗室主任 [Steve Drew 博士](/zh-hk/team/steve-drew/)，錄用於 ECFIoT 分會。如果智能體之間能夠相互學習，預測周邊車輛或機器人的下一步動向就會容易得多，但常見做法是設置一台中央伺服器，由所有節點向其匯報。Bao 的工作則讓節點透過 gossip 協議直接與鄰居交換緊湊的駕駛機動原型，這種點對點協議讓資訊逐跳擴散。論文研究了在鏈路時通時斷、部分節點發送錯誤資訊的情況下，這種交換機制能否保持穩健。這項工作延續了 Bao 關於聯邦學習的研究，即充分考慮設備實際可達的頻率。

{% include figure.html src="/images/news/20261016-ieee-aiot/ieee-iot-logos.png" alt="IEEE 標誌與 IEEE Internet of Things 標誌並列" caption="IEEE AIoT 2026 由 IEEE 技術協辦，並以 IEEE Internet of Things 為旗幟。" link="none" %}

第二篇論文 *Quantize with Care: Mapping the Safe-Deployment Boundary for Federated Unlearning on AIoT* 由博士候選人 [Jiajun "Gerry" Wu](/zh-hk/team/jiajun-wu/) 領銜，合作者為 Xiaoguang Niu、Henry Leung 博士與 Drew，錄用於 STPAioT 分會。隨着隱私法規的要求日益嚴格，聯邦遺忘讓一個在眾多設備上訓練的模型能夠遺忘某一參與方的貢獻。量化則透過壓縮模型，使其能夠部署在小型設備上。Wu 的論文探討模型最多能量化到什麼程度而不致讓遺忘失去可信性，並刻畫出兩種技術可以安全共同部署的邊界。

第三篇論文 *LLM Monitoring for Catastrophic Forgetting in Edge Federated Continual Learning* 由 2026 年加入實驗室的暑期實習生 [Farhan Abbas](/zh-hk/team/farhan-abbas/) 領銜，合作者為 Wu 與 Drew，錄用於 AAI 分會。在邊緣端持續從新數據流中學習的模型，往往會覆蓋已經掌握的知識，這種失效被稱為災難性遺忘。在聯邦場景下，由於沒有任何一方掌握全部數據，這種損失很難察覺。論文讓大型語言模型承擔監測者的角色，在訓練過程中留意遺忘正在發生的跡象。

這三篇論文共同拓展了實驗室的[聯邦學習研究](/zh-hk/projects/federated-learning-edge-orchestration/)，以及更廣泛的分佈式學習、智能體仿真與推理研究方向。每一篇都把真實設備的約束，包括不穩定的連接、有限的記憶體和不斷變化的數據，視為需要解決的問題，而不是可以假設不存在的麻煩。團隊將於 12 月在神戶報告這些工作。
