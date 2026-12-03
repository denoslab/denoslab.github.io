---
layout: event
lang: zh-hk
title: DENOS Lab 關於患者主導的智能體健康數據交換的論文發表於 npj Health Systems
seo_title: STARFISH 患者主導的健康數據交換框架發表於 npj Health Systems
permalink: /zh-hk/news/2026-starfish-npj-health-systems/
date: 2026-09-25
display_date: 2026年9月25日
description: DENOS Lab 的觀點文章 Patient-governed agentic health data exchange 發表於 npj Health Systems，提出了 STARFISH 框架，讓個人健康 AI 智能體按照每位患者自己的條件，為健康數據進行協商、授權並獲得報酬。
hero: /images/news/20260925-starfish-npj/starfish-fig1.png
hero_alt: STARFISH 架構概覽，個人健康智能體管理來自電子健康檔案、健康應用程式、可穿戴設備和智能設備的健康記錄，研究智能體代表臨床試驗、公共衞生機構、研究人員和製藥公司行事，兩者之間由支付網絡連接
hero_caption: STARFISH 架構。個人健康智能體負責清洗、篩選、發佈、協商並交付個人的健康數據，研究智能體代表數據使用方進行發現、匹配、協商、簽約與付款，支付網絡則在兩者之間完成結算。圖片為 Drew 等人 2026 年發表於 npj Health Systems 的論文中的圖 1，依據 CC BY-NC-ND 4.0 許可使用。
hero_link: https://www.nature.com/articles/s44401-026-00155-3/figures/1
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.nature.com/articles/s44401-026-00155-3" target="_blank" rel="noopener">在 npj Health Systems 閱讀論文</a>
</p>

卡加利訊。如果每位患者都有一個 AI 助手，它唯一的任務就是守護患者的健康數據，並在患者選擇共享數據時幫他們獲得報酬，會是怎樣的情景？由卡加利大學研究人員領銜的團隊在週五發表於 Nature Portfolio 旗下期刊 *npj Health Systems* 的一篇新論文中，描繪了這樣的未來。

這篇觀點文章 [*Patient-governed agentic health data exchange*](https://www.nature.com/articles/s44401-026-00155-3) 由舒立克工程學院電氣與軟件工程系的 DENOS Lab 主任 [Steve Drew 博士](/zh-hk/team/steve-drew/)、博士研究生 [Guojun Tang](/zh-hk/team/guojun-tang/) 和碩士研究生 [Zainab Saad](/zh-hk/team/zainab-saad/) 撰寫，合著者還有密歇根大學資訊學院的 Jiayu Zhou 博士、賓夕法尼亞大學佩雷爾曼醫學院的 Yong Chen 博士，以及威爾康奈爾醫學院的 Fei Wang 博士。文章提出了 STARFISH，即 Secure Transactable Agentic Research Framework for Interoperable Sharing of Health data，並以開放獲取形式發表。

文章要解決的問題，任何嘗試轉移過病歷的人都不會陌生。健康數據分散在醫院系統、檢驗數據庫、健身追蹤器和手機應用程式中，彼此之間很少互通，而為科研共享這些數據，至今仍依賴人工文書、一次性協議和很少有人細讀的知情同意書。作者援引了 2025 年的一項全球薈萃分析，結果顯示，在有適當保障的前提下，77% 的人願意為科研共享自己的健康數據，但當數據接收方是私營公司時，人們對數據使用方式的信任度會降至約 54%。而那些確實共享了數據的患者，也很少得到任何回報。

在 STARFISH 框架下，每個人都將擁有一個個人健康智能體（PHA），這是一個完全由本人掌控的 AI 助手，它把來自診所、可穿戴設備、基因檢測和健康應用程式的記錄匯集成一份私密的縱向健康檔案。醫院、公共衞生機構、臨床試驗組織方和製藥企業則運行研究智能體，發佈各自所需的數據。當某項請求與患者的個人資料以及患者用日常語言設定的偏好相匹配時，兩個智能體會就數據範圍、用途、期限和報酬進行協商，而對於任何新的或高風險的事項，個人健康智能體都會先徵得患者同意。

交易以一份同意授權書敲定，這是一份用患者私鑰簽署的數碼合約，寫明誰可以獲得哪些數據、用於什麼目的、使用多長時間以及依據什麼條款，並且無法被悄悄篡改或偽造。當原始記錄過於敏感、不宜離開患者之手時，分析授權書則把研究送到數據那裏。藉助聯邦學習，研究智能體的模型在患者自己的設備上訓練，只有學習得到的更新會被傳回，這與實驗室上月發表於 ACM Transactions on Computing for Healthcare 的開源框架 [Starfish-FL](/zh-hk/news/starfish-fl-acm-health/) 採用的是同一思路。

支付機制是內置的。STARFISH 借鑑智能體支付協議（AP2），把報酬與授權書綁定，只有在約定的款項到賬後才交付數據，報酬形式可以是現金、數碼代幣或服務積分。合規層會根據患者和請求方所在地判斷適用哪些法律，例如一家美國公司請求歐洲患者的數據時，數據在流轉之前會同時接受 GDPR 和 HIPAA 的審查。患者可以查看其智能體所做的每一項有記錄的決定，隨時修改偏好，也可以完全撤回同意。

作者認為，最早的顯著收益將出現在罕見病臨床試驗中，這類試驗的合格患者數量少且分佈分散。研究智能體可以發佈入組標準，由匹配的個人智能體在幾天內作出回應，而傳統招募往往需要數月，這也能讓試驗走出大型學術中心。藥物和醫療儀器的安全監測也可以照此運作，個人智能體能夠根據用藥記錄和可穿戴設備數據實時標記不良事件，而不必等待自願上報。

文章也坦率指出了面臨的障礙。智能體數據交換的前提是可靠的網絡、兼容的設備和一定的數碼素養，而農村、老年和低收入患者可能並不具備這些條件，報酬也可能對急需用錢的人形成不當誘導。AI 智能體仍會出錯，而一旦出錯，法律對責任歸屬幾乎沒有規定。已經交給第三方的數據，在撤回同意之後也無法保證被刪除。作者呼籲開展試點部署，建立智能體行為的安全基準測試，並在患者、監管機構和衞生系統共同參與下設立監管沙盒。

這篇論文源自實驗室關於安全、可交易健康數據共享的 [STARFISH 項目](/zh-hk/projects/starfish/)，是實驗室在分佈式學習、智能體仿真與推理方面研究的一部分。
