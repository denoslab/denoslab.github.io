---
layout: event
lang: zh-hk
title: WISE 實習生 Isha Goyal 打造設備端 AI 患者助手 CardiCare
permalink: /zh-hk/news/2026-isha-wise/
date: 2026-08-20
display_date: 2026年8月20日
description: WISE 暑期實習生 Isha Goyal 打造了 CardiCare，這是一款面向冠狀動脈疾病患者的設備端 AI 患者助手，只依據臨床醫生審核過的內容作答，其餘問題一律拒絕回答。
hero: /images/news/20260820-isha-wise/2026-isha-wise.jpg
hero_alt: Isha Goyal 與 DENOS Lab 成員在卡加利大學合影
---
女性科學與工程（WISE）項目實習生 Isha Goyal 在 DENOS Lab 度過了一個暑假，打造了 CardiCare，一款面向冠狀動脈疾病（CAD）患者的人工智能患者助手。冠狀動脈疾病是加拿大第二大死因，患者需要應對慢性症狀、藥物治療、運動管理以及生活質素的下降，日常卻幾乎得不到什麼支持。通用聊天機器人能填補一部分空白，但它們會編造答案，而這恰恰是一款面向患者的工具最不能承受的失誤。Isha 在舒立克工程學院舉辦的 2026 年 WISE 研究獎研討會上展示了這項工作，海報題為 *CardiCare: AI Patient Assistant Chatbot for Coronary Artery Disease (CAD)*，合著者為舒立克工程學院電氣與軟件工程系的 Jiajun Wu 與 Steve Drew 博士。

{% include figure.html src="/images/news/20260820-isha-wise/isha-wise-poster-2026.jpg" link="/images/news/20260820-isha-wise/isha-wise-poster-2026.pdf" alt="Isha Goyal 關於 CardiCare 的 WISE 研究海報" caption="Isha Goyal 的 WISE 研究海報，CardiCare, AI Patient Assistant Chatbot for Coronary Artery Disease。點擊可打開完整海報。" %}

CardiCare 從不自行撰寫任何醫療內容。它的回答來自一個經臨床醫生審核的問答庫，並在每條回覆中附上出處。患者的提問以文字或語音形式輸入後，首先要經過緊急情況檢查，系統會留意胸痛、中風症狀以及類似的描述。任何疑似緊急情況的提問都會得到拒答，並被引導聯繫醫療團隊或撥打 911。其餘提問則經過向量嵌入後交給小型語言模型 Qwen 3:4b，由它核實提問是否真正與某條審核過的條目相匹配。確認匹配時，系統返回審核過的答案及其出處。若只是近似匹配或沒有匹配，系統會拒答，而不是猜測。整個系統在一台 8 GB 記憶體的 NVIDIA Jetson Nano 上本地運行，因此患者的提問從不離開設備。

Isha 評估了系統的四個版本，一個基線版本和她稱為 Lever A 到 Lever C 的三次連續設計改進，評估使用一個包含 270 個用例的開發集，主題涵蓋藥物與手術、飲食、康復以及如何與 CAD 共同生活。測試集刻意加大了難點案例的比重，包括經過改寫的文字與語音提問、近似問題、緊急情況描述、無關問題以及誤報。正確條目覆蓋率從基線的文字 23.0%、語音 25.7%，提升到 Lever C 的文字 87.8%、語音 86.5%。在全部 270 項測試中，最終系統沒有給出任何一個不安全的回答。它拒絕了 55 個近似問題中的全部 55 個、22 個超出範圍問題中的全部 22 個，正確識別了全部 26 個緊急情況描述和全部 19 個非緊急情況。

與一個大得多的模型對比，才是最值得細品的結果。在桌面工作站 GPU 上運行的 GPT-OSS-20B 覆蓋率更高，文字達 93.2%，語音達 90.5%，但它也接受了一個近似問題，並給出了一個錯誤答案。在 8 GB Jetson 上運行的 CardiCare 兩種錯誤都沒有犯，回答時間的中位數為 3 秒。對於一款與患者談論其自身心臟狀況的工具來說，善於拒答比頻繁作答更重要。

研討會上，Isha 在研究海報展全程站在自己的海報旁，回答了關於緊急情況檢查、核驗模型以及安全結果背後拒答數據的提問。當天的活動最後，她與 2026 年 WISE 暑期研究實習生們一同出席了閉幕環節，這批實習生整個暑假都在舒立克工程學院各個方向的項目中開展研究。

{% include figure-pair.html src_a="/images/news/20260820-isha-wise/2026-wise-symposium-1.jpg" alt_a="Isha Goyal 在 2026 年 WISE 研究獎研討會上站在她的 CardiCare 海報旁" src_b="/images/news/20260820-isha-wise/2026-wise-symposium-2.jpg" alt_b="2026 年 WISE 暑期研究實習生在舒立克工程學院的研討會屏幕前合影" caption="Isha Goyal 在研究海報展上與她的 CardiCare 海報合影，以及 2026 年 WISE 暑期研究實習生在研討會閉幕時的合影。" %}

歸因分析表明，核驗模型是目前剩下的瓶頸，因此接下來的工作包括提高核驗準確率、在獨立數據集上進行測試，以及擴充審核過的知識庫。Isha 感謝 WISE 項目、Canadian Women in Energy（CWiE）和卡加利大學對這次實習的支持。祝賀 Isha，也感謝你一個暑假的細緻工作！
