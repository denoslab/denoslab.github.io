---
layout: event
lang: zh-hk
title: Jiajun Wu 順利通過博士論文答辯
permalink: /zh-hk/news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: 2026年11月23日
description: 'DENOS Lab 博士候選人 Jiajun Wu 於 2026 年 11 月 23 日在卡加利大學順利通過博士論文答辯，論文題為 Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment。'
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: Jiajun Wu 豎起大拇指，身旁是 Steve Drew 博士與答辯委員會成員，身後投影着透過 Zoom 遙距與會的考官
hero_caption: 右二為 Jiajun Wu，他在博士論文答辯後與居中的 Steve Drew 博士以及現場和 Zoom 上的答辯委員會成員合影。
---
卡加利訊。DENOS Lab 博士候選人 [Jiajun Wu](/zh-hk/team/jiajun-wu/) 於 11 月 23 日星期一在卡加利大學舒立克工程學院電氣與軟件工程系順利通過博士論文答辯，成為 DENOS Lab 首位博士畢業生。

他的博士論文 *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment* 從一個現實問題出發。聯邦學習（FL）讓物聯網（IoT）設備在數據不離開設備的前提下共同訓練一個共享模型，但許多此類設備依靠電池供電，只能將一小部分電量、算力和無線鏈路資源用於訓練。論文把這種預算視為首要約束，並追蹤模型的整個生命週期，從訓練輪次一直到最終運行模型的設備。

第一部分探討如何在能量受限的情況下延長訓練壽命而不犧牲準確率。FedLE 按模型相似度對設備進行一次性分組，並在每組中優先選擇剩餘電量更多的設備，從而讓網絡在更多輪次中保持運轉。其期刊擴展版本 FedBCS 根據每台設備模型的最後一層刻畫設備特徵，並加入一個在準確率與壽命之間權衡的參數。第二部分處理低預算設備永久退出、全局模型向剩餘高預算設備漂移的問題。Slack 決定伺服器選擇哪些設備，確保每個數據組在每一輪中都佔有一席之地，FedSlack 則按簇校正漂移，使已經離開的設備仍能得到代表，在所有測試的 FedAvg 配置中取得了最佳平均準確率，同時保持了 FedAvg 的收斂速度。

第三部分關注訓練之後的模型。FL-MAESTRO 利用大型語言模型智能體在運行時規劃每一輪的拓撲結構、客戶端資源與聚合方式，在準確率相當的情況下，將浪費的輪次能耗降至基線方法的一小部分。Quantize with Care 在模型為部署而壓縮之後對其重新審計，LegitOnEdge 基準測試則將語言模型智能體與運行它的硬件板卡一併評測，表明同一個模型可能在工作站上表現出色，卻在嵌入式設備上徹底失效。

這些工作以第一作者論文的形式發表於 ACM Computing Surveys、IEEE ICC、IEEE GLOBECOM、IEEE AIoT 以及 NeurIPS SLM-Agents 研討會，另有多篇期刊論文正在審稿中。

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Jiajun Wu 與 Steve Drew 博士站在 Drew 博士辦公室的書架前合影" caption="Jiajun Wu 與導師 Steve Drew 博士。" class="event-figure--portrait" %}

Jiajun 的研究不止於博士論文，還延伸到臨床決策支持領域，他牽頭負責實驗室面向急症室的病歷摘要與小型語言模型基準測試工作。全體實驗室成員都為他在博士階段取得的成果感到驕傲。祝賀 Wu 博士！
