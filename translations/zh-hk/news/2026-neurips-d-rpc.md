---
layout: event
lang: zh-hk
title: DENOS Lab 兩篇論文入選 NeurIPS 2026 主會及其 SLM-Agents 研討會
seo_title: DENOS Lab 兩篇論文入選 NeurIPS 2026 與 SLM-Agents 研討會
permalink: /zh-hk/news/2026-neurips-d-rpc/
date: 2026-09-29
display_date: 2026年9月29日
description: DENOS Lab 將在巴黎舉行的 NeurIPS 2026 上發表兩篇論文。博士研究生 Jialin Yang 與 Gerry Wu 攜手密歇根大學合作者完成的 Structural Rationale Distillation via Reasoning Space Compression 被主會錄用，Gerry Wu 提出的 LegitOnEdge 基準測試面向邊緣設備上智能體小型語言模型的可靠性，被 SLM-Agents 研討會錄用。
hero: /images/news/20260928-neurips-accepted/neurips-logo.png
hero_alt: 神經資訊處理系統大會（NeurIPS）標誌
hero_link: none
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">在 arXiv 閱讀 D-RPC 預印本</a>
  <a class="btn btn--ghost" href="https://slmw2026.github.io/" target="_blank" rel="noopener">了解 SLM-Agents 研討會</a>
</p>

卡加利訊。DENOS Lab 的研究人員將在 NeurIPS 2026 上發表兩篇論文。NeurIPS 即神經資訊處理系統大會，是人工智能研究領域競爭最激烈的會議之一，今年 12 月在巴黎舉行。兩篇論文都在探討同一個問題，即如何讓小型語言模型在數據中心之外也能表現出色。第一篇被主會錄用，研究表明，當教師模型每次都用同樣的方式講解相似的問題時，小型 AI 模型能學會更好地推理。第二篇被 SLM-Agents 研討會錄用，研究表明，小模型所運行的設備本身就可能決定一個 AI 智能體的成敗。

第一篇論文 [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) 由 DENOS Lab 博士研究生 [Jialin Yang](/zh-hk/team/jialin-yang/) 主導，合著者包括博士候選人 [Jiajun "Gerry" Wu](/zh-hk/team/jiajun-wu/)、Henry Leung 博士，以及舒立克工程學院電氣與軟件工程系的實驗室主任 [Steve Drew 博士](/zh-hk/team/steve-drew/)。密歇根大學的 Jiankun Wang 與 Jiayu Zhou 博士也參與了這項工作，其中 Jiankun Wang 與 Yang 並列第一作者。

{% include figure.html src="/images/news/20260928-neurips-accepted/neurips-authors.jpg" alt="Gerry Wu、Steve Drew 博士與 Jialin Yang 在草坪上微笑自拍，身後是常青樹、秋日的白楊、群山與藍天" caption="左起依次為博士候選人 Gerry Wu、實驗室主任 Steve Drew 博士與博士研究生 Jialin Yang。" class="event-figure--portrait" %}

這項工作針對的是當今 AI 走向更小、更便宜過程中的一個核心問題。前沿大型語言模型（LLM）推理能力強，但運行成本高昂，因此開發者常常對其進行蒸餾，用大型教師模型寫出的數千份解題過程，也就是推理依據，來訓練一個緊湊的學生模型。問題在於，教師模型很少用同一種方法解決兩道相似的題目。作者把它比作一位廚師，同一道菜每次都做得不一樣。學生模型接收到這種不一致的示範，最終記住的是一次性的技巧，而不是可以反覆使用的策略。

他們給出的方案是基於推理路徑壓縮的蒸餾方法，簡稱 D-RPC。訓練開始之前，教師模型先解答約佔訓練題目 5% 的一小批種子題，系統再按意圖對這些解答進行歸類，形成一個緊湊的、可複用的高層推理路徑庫。對於每一道新的訓練題，D-RPC 從路徑庫中檢索最相關的路徑，並要求教師模型沿着其中一條路徑寫出完整解答。這樣，相似的問題得到相似的講解，不同類型的問題仍然採用不同的方法。當教師模型發現一種行之有效的新策略時，系統會先將其暫存，再定期併入路徑庫，因此路徑庫會隨着新題型的出現而不斷擴充。隨後，學生模型藉助輕量級訓練技術 LoRA，在這些風格一致的推理依據上進行微調。

這自然引出一個問題，路徑庫應該多大才合適。路徑太少，有些問題找不到合適的路徑。路徑太多，監督信號又會重新趨向噪聲。團隊藉助 PAC-Bayes 分析來權衡這一取捨，這是一種用於界定模型泛化能力的數學框架，其給出的界預測最佳點位於中間區域。實驗結果與之吻合。在小學數學基準測試 GSM8K 上，含 75 條路徑的路徑庫取得了 84.34% 的準確率，高於 50 條路徑的 83.19% 和 125 條路徑的 82.90%。

研究人員以 GPT-5.1 作為教師模型，測試了兩個學生模型，分別是 Meta 的 Llama 3.1 8B Instruct 和規模小得多的 Qwen 3 1.7B，評測覆蓋 GSM8K、AQUA、StrategyQA、AI2ARC 和 MATH 五個數學與常識推理基準測試。以 Llama 為學生模型時，D-RPC 在全部五個基準上都取得了最高準確率，平均達到 73.75%，而標準思維鏈蒸餾為 70.16%。提升最大的是最難的測試，在競賽級 MATH 基準上比次優方法高出 3.53 個百分點，在 AQUA 上高出 3.50 個百分點。以 17 億參數的 Qwen 為學生模型時，D-RPC 在五個基準中的四個上領先，並將 MATH 準確率從思維鏈蒸餾的 49.21% 提升到 59.72%，增幅超過 10 個百分點。它還勝過了大量依賴模板的 SuperCorrect 方法，同時使用的 token 明顯更少。

作者也坦率地說明了代價與尚待解決的問題。構建路徑庫並引導教師模型，所需的教師查詢次數約為標準思維鏈蒸餾的兩倍，不過這筆開銷只需離線支付一次，不會拖慢訓練完成後的學生模型。所有實驗都只使用了一個教師模型和兩個學生模型，任務也限於數學與常識推理，因此這些收益能否推廣到其他教師模型、其他模型規模，或者程式碼生成等任務，仍有待檢驗。

第二篇論文 *The Device Decides: Benchmarking the Reliability of Agentic SLMs at the Edge* 由 Wu 主導，Zhou 與 Drew 為合著者。論文被 SLM-Agents 研討會錄用，這是 NeurIPS 首個面向智能體系統小型語言模型的研討會，將於 12 月 13 日在巴黎舉行。

小型語言模型（SLM）智能體是能夠規劃並執行多步驟任務的 AI 助手，如今已經可以直接運行在手機、機器人和嵌入式電腦上。開發者通常根據模型能力來選擇部署哪個模型，也就是看它在標準基準測試上的得分。Wu 認為，這個分數忽略了模型真正部署之後最關鍵的東西。最慢的響應需要多長時間，模型兩次給出的答案是否一致，它的置信度與準確率是否匹配，這些既取決於模型本身，也同樣取決於硬件和軟件棧。論文把這稱為設備端性能可靠性，而據作者所知，目前還沒有任何能力基準測試報告這一指標。

為了度量它，團隊構建了 LegitOnEdge，這一基準測試在智能體小型語言模型實際運行的邊緣設備上對其進行測試。他們在兩台 NVIDIA 設備上評估了五個參數量從 38 億到 80 億不等的指令微調模型，一台是緊湊的 Jetson Orin Nano，另一台是桌面級的 DGX Spark，評測涵蓋四類工作負載。結果令人矚目。同一個模型在不同設備上運行時，完成多步驟智能體任務集的比例差異很大，而且在兩種構建之間，只有部分輸出是逐位元組一致的。由延遲、吞吐量和能耗構成的可靠性得分與模型能力之間沒有可檢測到的關聯，因此一個在排行榜上名列前茅的模型，並不能保證在特定設備上表現可靠。作者的結論是，智能體小型語言模型的部署方案，應當依據模型在目標設備上實測的可靠性來排序，而不是只看模型本身。

兩篇論文貫穿着同一條研究主線。D-RPC 是 Yang 將大模型推理能力壓縮到小模型這一研究計劃的最新進展，LegitOnEdge 則建立在 Wu 將小型語言模型用於急症室決策支持的工作之上，在那裏模型必須運行在本地硬件上。兩者都屬於實驗室在分佈式學習、智能體仿真與推理方面的更廣泛研究。推理能力強、行為可預測的小模型可以運行在普通硬件上，離數據所在之處更近，這對於實驗室大量工作所處的醫療等隱私敏感場景尤為重要。
