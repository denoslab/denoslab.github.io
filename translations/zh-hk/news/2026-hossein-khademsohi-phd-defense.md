---
layout: event
lang: zh-hk
title: Hossein KhademSohi 順利通過博士論文答辯
permalink: /zh-hk/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 2026年11月26日
description: 'DENOS Lab 博士候選人 Hossein KhademSohi 於 2026 年 11 月 26 日在卡加利大學順利通過博士論文答辯，論文題為 Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems。'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi 站在投影的 Zoom 遙距考官畫面前微笑，身旁是 Steve Drew 博士與實驗室成員
hero_caption: 居中為 Hossein KhademSohi，他在博士論文答辯後與右二的 Steve Drew 博士、實驗室成員以及 Zoom 上的答辯委員會成員合影。
---
卡加利訊。DENOS Lab 博士候選人 [Hossein KhademSohi](/zh-hk/team/hossein-khademsohi/) 於 11 月 26 日星期四在卡加利大學舒立克工程學院電氣與軟件工程系順利通過博士論文答辯。他由 Steve Drew 博士與 Hadi Hemmati 博士共同指導，成為 DENOS Lab 第二位博士畢業生。

他的博士論文 *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems* 從設備在記憶體、算力和數據上的差異出發。完整的網絡對小型設備而言可能開銷過大，而在聯邦學習（FL）中，共同訓練的客戶端所上傳的更新對共享模型的幫助也並不均等。衡量這種幫助既耗時又難以準確，論文探討如何高效地衡量它，並讓它決定由誰參與訓練、訓練哪種規模的模型，以及其更新佔多大權重。

第一項研究着眼於單台設備。SelfXit 利用固定預訓練模型在無標註輸入上的輸出學習提前退出，並藉助神經架構搜尋（NAS）選擇退出結構，使輸入在預測足夠可信時即可離開網絡。在 CIFAR-100 上的 ResNet-50 中，它減少了 58% 的運算量，準確率下降不到兩個百分點，且部署後無需任何標註數據。第二項研究 FedOwen 轉向多個客戶端共同訓練一個模型的場景。用 Shapley 值為客戶端上傳的每一種組合打分，其開銷隨客戶端數量呈指數增長，因此 FedOwen 採用 Owen 採樣對組合進行抽樣，複用重複組合的得分，並將結果輸入一個兼顧貢獻歷史與探索少被選中客戶端的多臂老虎機。它在 30 種數據集與劃分設置中的 28 種取得了最高的最終準確率。

第三項研究 SNOWFL 處理客戶端無法訓練同一模型的情況。它為每一檔模型規模及其中的每個客戶端分配貢獻度，再據此選擇參與者並重新分配其模型規模，在全部八種測試設置中的平均準確率均高於七種基線方法。第四項研究將這一思路應用於真實的軟件任務，多家公司在程式碼不出本地的前提下共同微調用於自動程式修復的 LoRA 適配器。按實測貢獻度為每個適配器加權後，Gemma-3-27B 在 SWE-bench-Live 上解決了 25 個問題，而基線為 20 個，相對提升 25%。

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi 與 Steve Drew 博士在 DENOS Lab 的辦公桌之間合影" caption="Hossein KhademSohi 與導師 Steve Drew 博士。" class="event-figure--portrait" %}

Hossein 的其他成果包括發表於 Transactions on Machine Learning Research（TMLR）的 SelfXit，以及發表於 ACM MMSys、與模型無關的聯邦影片超解像度方法 FedVSR。全體實驗室成員都為他在博士階段取得的成果感到驕傲。祝賀 KhademSohi 博士！
