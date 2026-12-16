---
layout: event
lang: zh-hk
title: Jialin Yang 在亞特蘭大 NeurIPS 2026 上展示 D-RPC
seo_title: Jialin Yang 在亞特蘭大 NeurIPS 2026 上展示 Structural Rationale Distillation
permalink: /zh-hk/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 2026年12月9日
description: DENOS Lab 博士研究生 Jialin Yang 與並列第一作者、密歇根大學的 Jiankun Wang 一同在亞特蘭大舉行的 NeurIPS 2026 上展示了論文 Structural Rationale Distillation via Reasoning Space Compression。
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang 佩戴 NeurIPS 參會證站在 D-RPC 海報旁，身後是海報上的流程圖與結果表格"
hero_caption: "Jialin Yang 在 D-RPC 海報旁。"
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">在 arXiv 閱讀 D-RPC 預印本</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">在 NeurIPS 2026 會議日程中查看論文</a>
</p>

亞特蘭大訊。DENOS Lab 博士研究生 [Jialin Yang](/zh-hk/team/jialin-yang/) 本月在亞特蘭大舉行的 NeurIPS 2026 上展示了實驗室的論文 [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139)。NeurIPS 即神經資訊處理系統大會，是人工智能研究領域競爭最激烈的會議之一。Yang 與並列第一作者、密歇根大學的 Jiankun Wang 一同站在海報前，向來訪者講解當教師模型每次都用同樣的方式講解相似的問題時，小型語言模型如何學會更好地推理。

這篇論文已於 [9 月被主會錄用](/zh-hk/news/2026-neurips-d-rpc/)，研究的是如何將大型語言模型（LLM）蒸餾為緊湊的小模型。小型學生模型通常用大型教師模型寫出的數千份解題過程來訓練，而教師模型很少用同一種方法解決兩道相似的題目。團隊提出的方法是基於推理路徑壓縮的蒸餾方法，簡稱 D-RPC，它在訓練學生模型之前，先把教師模型的推理結構壓縮成一個緊湊的、可複用的推理路徑庫。對於每一道新題，教師模型檢索出一條合適的路徑並沿着它作答，於是相似的問題得到相似的講解，學生模型學到的是可以反覆使用的策略。

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang 與 Jiankun Wang 分立於 NeurIPS 海報展廳 A410 號展板兩側，展板上是他們的研究海報 Structural Rationale Distillation via Reasoning Space Compression" caption="左為博士研究生 Jialin Yang，右為並列第一作者、密歇根大學的 Jiankun Wang，兩人在亞特蘭大 NeurIPS 2026 的海報前合影。" %}

海報上列出了最主要的結果。以 Meta 的 Llama 3.1 8B Instruct 為學生模型時，D-RPC 在五個數學與常識推理基準測試上的平均準確率達到 73.75%，而標準思維鏈蒸餾為 70.16%。以規模小得多的 Qwen 3 1.7B 為學生模型時，它將競賽級 MATH 基準上的準確率從 49.21% 提升到 59.72%。中等規模的路徑庫效果最好，這與論文中 PAC-Bayes 分析的預測一致。

Yang 由實驗室主任 [Steve Drew 博士](/zh-hk/team/steve-drew/)指導，Henry Leung 博士共同指導，兩人都是論文的合著者。其他作者是密歇根大學的 Jiayu Zhou 博士，以及 11 月在實驗室[通過博士論文答辯](/zh-hk/news/2026-jiajun-wu-phd-defense/)的 [Jiajun "Gerry" Wu 博士](/zh-hk/team/jiajun-wu/)。Yang 在會後撰文，感謝兩位導師「一直以來的支持、鼓勵與指導」，感謝 Zhou「在整個研究過程中富有洞見的指引」，也感謝 Wang 和 Wu 的貢獻與合作。

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang 在 A410 號展板的 D-RPC 海報前微笑並豎起大拇指" caption="並列第一作者、密歇根大學的 Jiankun Wang 在海報前。" %}

Yang 寫道，「能與來自世界各地的研究者建立聯繫、交流想法，並了解 AI 的最新進展，是一次很有收穫的經歷。」他還感謝了每一位到海報前駐足並給予意見的人，並表示期待繼續這項研究，探索新的合作機會。

D-RPC 是 Yang 將大模型推理能力壓縮到小模型這一研究計劃的最新進展，也是實驗室在分佈式學習、智能體仿真與推理方面更廣泛研究的一部分。推理能力強的小模型可以運行在普通硬件上，離數據所在之處更近，這對於實驗室大量工作所處的醫療等隱私敏感場景尤為重要。祝賀 Jialin 和所有合著者！
