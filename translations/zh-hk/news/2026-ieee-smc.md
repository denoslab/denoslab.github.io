---
layout: event
lang: zh-hk
title: Ruili Xu 關於智能體山火疏散仿真的研究在 IEEE SMC 2026 上報告
permalink: /zh-hk/news/2026-ieee-smc/
date: 2026-10-07
display_date: 2026年10月7日
description: Steve Drew 博士在華盛頓州貝爾維尤舉行的 2026 IEEE International Conference on Systems, Man, and Cybernetics 上，報告了即將加入 DENOS Lab 的學生 Ruili Xu 的摘要論文。這項工作將實驗室的山火疏散仿真器與大型語言模型智能體社交仿真框架 OASIS 相結合，研究官方預警、鄰里行為和推薦演算法如何影響居民的撤離時機。
hero: /images/news/20261007-ieee-smc/steve-drew-smc-banner.jpg
hero_alt: Steve Drew 博士站在 IEEE SMC 2026 橫幅前，橫幅上寫着 IEEE International Conference on Systems, Man, and Cybernetics, Human-Centric Intelligence Shaping the Digital Future, October 4 to 7, 2026, Bellevue, WA, USA
hero_caption: Steve Drew 博士在華盛頓州貝爾維尤的 IEEE SMC 2026 會場，他於 10 月 7 日在此報告了這篇摘要論文。
---
華盛頓州貝爾維尤訊。DENOS Lab 主任 [Steve Drew 博士](/zh-hk/team/steve-drew/)本月前往西雅圖地區，出席 [2026 IEEE International Conference on Systems, Man, and Cybernetics](https://www.ieeesmc2026.org/)（SMC）。會議於 10 月 4 日至 7 日在 Hyatt Regency Bellevue 舉行，主題為「Human-Centric Intelligence: Shaping the Digital Future」。在會議最後一天下午，他報告了摘要論文 *Simulating Socially Mediated Wildfire Evacuation Decisions with LLM Agents*，這篇論文由即將加入 DENOS Lab 的學生 [Ruili Xu](/zh-hk/team/ruili-xu/) 完成，Drew 為合著者。

這場報告是 10 月 7 日星期三 WeB12 分會的首個報告，歸屬於會議的 Social simulations、Artificial Social Intelligence 與 Generative AI 主題。研究的出發點是，一個家庭是否從山火中撤離，並不只取決於火情本身。官方預警、鄰居的舉動以及社交媒體上出現的內容，都會左右這一決定。現有的疏散仿真器能夠很好地處理交通、路線選擇和出發時機，但通常用固定規則來決定居民是否撤離，而固定規則無法反映人們如何回應那些每分鐘都在變化、並經由他人傳遞而來的資訊。

{% include figure.html src="/images/news/20261007-ieee-smc/smc-conference-banners.jpg" alt="會場的兩塊立式橫幅，一塊是 AICA 2026 Competition 的，另一塊是 IEEE SMC 2026 的，列出了主題演講嘉賓 Mengchu Zhou、Danielle Belgrave 與 Hiroshi Ishiguro" caption="Hyatt Regency Bellevue 會場的會議橫幅。SMC 2026 的主題演講嘉賓為 Mengchu Zhou、Danielle Belgrave 與 Hiroshi Ishiguro。" class="event-figure--portrait" %}

這項研究將實驗室自主研發的山火疏散仿真器 [AgentEvac](/zh-hk/projects/agent-evac/) 與 OASIS 相連接，後者是一個用於大規模模擬社交媒體平台的開源大型語言模型智能體框架。每位居民都成為一個大型語言模型智能體，閱讀官方公告，觀察鄰里行為，接收由平台推薦演算法挑選的帖文，然後決定是否撤離以及何時撤離。這種結合讓團隊能夠從居民而非交通工程師的視角研究疏散。

團隊以新斯科舍省 Halifax 和 Tantallon 為原型構建場景，後者是在 2023 年山火中被疏散的郊區。初步的單次運行結果揭示了一個團隊原本並未着意尋找的發現。仿真中的撤離時機受底層語言模型選擇的影響，至少與受平台推薦策略的影響一樣大。對於任何計劃用大型語言模型智能體檢驗應急溝通策略的人來說，這是一個值得牢記的提醒，因為關於某項策略的結論，可能在一定程度上只是關於驅動智能體的那個模型的結論。

這篇摘要論文源自 Xu 在 DENOS Lab 度過的暑期，隨着 Xu 以研究生身份加入實驗室，這項工作也將繼續推進。它拓展了實驗室在分佈式學習、智能體仿真與推理方面的研究，AgentEvac 已經將遵循防護行動決策模型（PADM）的大型語言模型驅動家庭與 SUMO 交通仿真結合起來。在此之上再加入一層社交維度，提出了一個更難的問題，一個社區在災難中彼此分享的資訊，會如何改變它撤離的速度。
