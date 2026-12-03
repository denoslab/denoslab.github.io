---
layout: event
lang: zh-hk
title: 論文研讀會開講，首期聚焦多智能體系統中的協同
permalink: /zh-hk/news/2026-paper-club-ai-agents/
date: 2026-09-18
display_date: 2026年9月18日
description: DENOS Lab 首期論文研讀會由實驗室的一位 Mitacs Globalink 研究實習（GRI）學生主講，將 Generative Agents、MetaGPT 與 HALO 三篇論文對照研讀，探討大型語言模型智能體如何記憶、如何交接工作，以及如何搜尋規劃方案。
hero: /images/news/20260918-paper-club/IMG_3047.jpg
hero_alt: DENOS Lab 成員戴着統一的實驗室帽子圍坐在會議桌旁，屏幕上顯示標題投影片 AI Agent Co-ordination Across 3 Research Papers
hero_caption: 首期論文研讀會現場，實驗室成員戴着統一的 DENOS 帽子，屏幕上是主講人的標題投影片。
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="/images/news/20260918-paper-club/slides.pdf" target="_blank" rel="noopener">下載投影片（PDF）</a>
  <a class="btn btn--ghost" href="/images/news/20260918-paper-club/brochure.pdf" target="_blank" rel="noopener">下載講義手冊（PDF）</a>
</p>

2026 年 9 月 18 日，DENOS Lab 論文研讀會舉行了首期活動。這是一個由學生發起的讀書會，實驗室成員輪流主講一組論文，大家一起把其中的思想討論透徹。一位 2026 年在實驗室進行 Mitacs Globalink 研究實習（GRI）的學生以 *AI Agent Co-ordination Across 3 Research Papers* 為題拉開了系列活動的序幕。十幾位實驗室成員戴着統一的 DENOS Lab 帽子坐滿了會議室，桌上擺着咖啡和一盒 Timbits 冬甩球。主講人為本次活動準備了一份五頁的講義手冊並分發給大家，這樣每個人都能一邊看屏幕上的講解，一邊在紙面上對照三種架構。

活動以一個為整個上午定下基調的問題開場，這是 AI 智能體做的，還是我自己的問題？主講人描述了三種常見的失敗，智能體只能檢索到記憶的碎片，智能體開始對陌生人胡言亂語，智能體忘記了自己被要求做什麼，隨後指出這三種失敗都是基礎設施問題，而不是模型問題。大型語言模型之所以難以勝任持續的多智能體協作，是因為缺少記憶、協同與執行結構，而三篇論文分別從架構上回應了其中一項缺失。

第一篇論文是 [*Generative Agents: Interactive Simulacra of Human Behavior*](https://arxiv.org/abs/2304.03442)，它在 Smallville 沙盒中放入 25 個能夠感知、規劃、行動和反思的智能體。講解的大部分時間花在記憶流上，這是一份用自然語言記錄智能體全部經歷的日誌，此外還講解了檢索評分，它以指數衰減衡量時近性，以模型給出的 1 到 10 的整數衡量重要性，以記憶嵌入之間的餘弦相似度衡量相關性。當累積的重要性超過閾值時，反思機制便會啟動，提煉出更高層次的洞見，而規劃則從一天逐級分解到一小時，再分解到五到十五分鐘的具體行動。這部分的結論是，可信的長時程智能體不只是靠更好的模型，還需要一套記憶架構來決定記住什麼、推斷什麼以及何時行動。隨後一個一分鐘的小組練習請大家推理，為什麼夏威夷的地下水隧道會流出醃黃瓜味的水，以一種輕鬆的方式體會一串智能體能多快地跑偏。

由此引出了第二篇論文 [*MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework*](https://arxiv.org/abs/2308.00352)。簡單串聯起來的模型會陷入主講人所說的傳話遊戲，微小的幻覺在每一環逐級放大，到最後一個智能體時，它所依據的已是對任務的扭曲理解。MetaGPT 把人類的標準作業流程編碼為角色，產品經理撰寫需求文件，架構師完成系統設計，項目經理按文件列出任務，工程師編寫程式碼，QA 工程師編寫單元測試。智能體之間交換的是固定格式的產出物，而不是自由形式的對話，它們把產出物發佈到共享訊息池，只有在所有前置條件都到齊後才會啟動，同時還有一個可執行的反饋循環負責運行測試，並最多除錯三次。大家一起看了它與 ChatDev 的對比，MetaGPT 在可執行性上得分 3.75，ChatDev 為 2.25，每行程式碼消耗 124.3 個 token，ChatDev 為 248.9，所需修訂次數為 0.83，ChatDev 為 2.5。由此得出的觀點是，結構並不是對模型創造力的束縛，而正是它讓多智能體系統可靠到足以交付使用。

{% include figure.html src="/images/news/20260918-paper-club/IMG_3055.jpg" alt="Mitacs GRI 實習生向 DENOS Lab 論文研讀會作報告，屏幕上的投影片寫着 Did an AI agent do that or is this about me" caption="Mitacs GRI 實習生以貫穿整個上午的問題開場，大家對照着列印好的講義手冊跟進講解。" %}

第三篇論文 [*HALO: Hierarchical Autonomous Logic-Oriented Orchestration for Multi-Agent LLM Systems*](https://arxiv.org/abs/2505.13516) 針對的是讓 MetaGPT 在軟件領域之外顯得脆弱的固定角色。規劃智能體把查詢分解為子任務並向後傳遞歷史記錄，角色設計智能體為每個子任務即時生成智能體畫像，再由蒙地卡羅樹搜尋來協調底層的推理智能體。主講人逐一講解了搜尋的四個步驟，用 UCB1 規則進行選擇，在前沿生成新的智能體進行擴展，由語言模型評審為每個節點打分進行評估，再把分數反向傳播給所有祖先節點，這樣好的推理路徑下次就更容易被選中。同一套架構無需針對任務的專門工程，就能處理 HumanEval 上的程式碼生成、MMLU 上的通用推理和 MATH 上的算術問題，這部分的啟示是，應當把多智能體工作流看作一個搜尋問題，而不是一條固定的流水線。

講義手冊最後的對比表從記憶、協同、角色、任務執行、適用領域和關鍵局限幾個維度把三個系統並列比較。Generative Agents 擁有持久記憶和湧現式協同，但運行成本高昂，MetaGPT 擁有結構化的產出物和固定流水線，但一離開軟件領域就失效，HALO 擁有動態角色和搜尋能力，但每次查詢都要從零開始。最後一行成了本次活動餘下時間的討論焦點。三個系統都無法跨運行積累經驗，因此每遇到新任務，性能都會歸零，在智能體能夠隨時間積累並遷移知識之前，架構再精巧，系統也仍然是一次性的。對於一個構建急症室與疏散場景智能體仿真、並為聯邦分析配備智能體框架的實驗室來說，這一缺口近在眼前，討論一直持續到最後一張投影片之後很久。

本次活動準備的[投影片](/images/news/20260918-paper-club/slides.pdf)和[講義手冊](/images/news/20260918-paper-club/brochure.pdf)均可下載。感謝我們的 Mitacs GRI 實習生為今後的活動樹立了標杆，也感謝每一位到場參與討論的成員。
