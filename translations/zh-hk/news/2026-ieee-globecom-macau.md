---
layout: event
lang: zh-hk
title: DENOS Lab 在澳門 IEEE GLOBECOM 2026 上展示 FL-MAESTRO
seo_title: FL-MAESTRO 亮相澳門 IEEE GLOBECOM 2026 | DENOS Lab
permalink: /zh-hk/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 2026年12月10日
description: Steve Drew 博士在澳門舉行的 IEEE GLOBECOM 2026 上展示了 FL-MAESTRO，這是由 Jiajun Wu 博士主導、面向資源受限聯邦學習的多智能體 LLM 編排器。
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "Steve Drew 博士在 IEEE GLOBECOM 2026 互動展示環節的 14 號展位自拍，身後的大屏幕上是 FL-MAESTRO 海報，旁邊的手提電腦上打開著論文"
hero_caption: "Steve Drew 博士在澳門 IEEE GLOBECOM 2026 互動展示環節的 FL-MAESTRO 展位。"
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">在 arXiv 閱讀 FL-MAESTRO 論文</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">在 GitHub 獲取程式碼</a>
</p>

澳門訊。實驗室主任 [Steve Drew 博士](/zh-hk/team/steve-drew/)在 IEEE GLOBECOM 2026 上展示了 DENOS Lab 的論文 [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518)。IEEE GLOBECOM 即 IEEE 全球通訊大會，於 12 月 7 日至 11 日在澳門舉行。他在 12 月 10 日星期四的互動展示環節作了報告，海報顯示在 14 號展位的大屏幕上，論文則在手提電腦上打開，供想了解細節的來訪者查閱。

這篇論文由 [Jiajun "Gerry" Wu 博士](/zh-hk/team/jiajun-wu/)主導，他已於 11 月在實驗室[通過博士論文答辯](/zh-hk/news/2026-jiajun-wu-phd-defense/)。合著者包括碩士研究生 [Zirui Wang](/zh-hk/team/zirui-wang/)、Qiang Ye 博士與 Drew，三人均來自卡加利大學電氣與軟件工程系，以及密歇根大學資訊學院的 Jiayu Zhou 博士。

聯邦學習（FL）讓手機、車輛、無人機和感應器在數據不離開設備的前提下共同訓練一個共享模型。在真實的邊緣網絡中，這些設備及其鏈路時斷時續，因此伺服器在每一輪都要同時解決三個問題。它必須選定通訊拓撲，決定每個客戶端承擔多少工作，並挑選合併各客戶端更新的規則。傳統方法固定其中兩項，只調整一項。代價體現為被浪費的輪次能耗，即電量幾乎耗盡的客戶端被納入某一輪，在訓練和上載中耗光電量，卻在其更新被使用之前就斷線了。在論文的實驗中，標準基線方法因此損失了超過 30% 的輪次能耗。

FL-MAESTRO 將這三項決策放在一起作出。三個專職的大型語言模型（LLM）智能體各自分析其中一項，一個協調者將它們的分析合併為單一決策，再由一個不涉及 LLM 的可行性檢查在該輪運行之前確認這一決策。由於編排器會讀取伺服器的預測失敗列表，它會把更新永遠不會被聚合的客戶端留在場外。它還把每個客戶端的狀態讀作一份純文字檔案，因此同一個編排器可以擴展到新的設備類型，而無需為每一類設備單獨建立能耗模型。

在非獨立同分佈（non-IID）的 CIFAR-10 基準上，FL-MAESTRO 的準確率與最強的能耗感知基線相當，同時把被浪費的輪次能耗從三分之一以上降到接近於零。把雲端模型 GPT-4.1-mini 換成在 NVIDIA DGX Spark 上本地運行的開放權重模型 Qwen3.5-35b 後，結果依然成立，因此編排器並不依賴雲端服務，這在數據必須留在本地的場合尤為重要。作者說明，三個隨機種子上的準確率領先在方向上一致，但尚未達到統計顯著，更大規模的部署則留待今後的工作。程式碼已[在 GitHub 上開源](https://github.com/denoslab/FL-MAESTRO)。

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="一扇敞開的宴會廳大門，門旁立著 IEEE Global Communications Conference 2026 的指示牌，上面列有 12 月 10 日星期四舉行的 IEEE Internet of Things Journal 編委會會議" caption="IEEE GLOBECOM 2026 期間 IEEE Internet of Things Journal 編委會會議的會議室。" %}

此行還包括編輯服務工作。Drew 是 IEEE Internet of Things Journal 的副主編，他參加了該期刊於同日下午在大會期間舉行的編委會會議。

FL-MAESTRO 把實驗室在分佈式學習、智能體仿真與推理方面的兩條研究主線結合在一起。它將 LLM 智能體用於聯邦學習自身的編排，讓依靠電池供電的邊緣設備在訓練時把能量花在真正起作用的更新上。祝賀 Gerry 和所有合著者！
