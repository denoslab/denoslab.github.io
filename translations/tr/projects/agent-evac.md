---
layout: project
lang: tr
permalink: /tr/projects/agent-evac/
title: "Orman yangını tahliyeleri için ajan tabanlı simülasyon"
card_description: "AgentEvac, SUMO trafik simülasyonunu Koruyucu Eylem Karar Modeli’ni (PADM) izleyen ve büyük dil modelleriyle (LLM) yönlendirilen ajanlarla birleştiren, orman yangını tahliyelerine yönelik ajan tabanlı bir simülatördür."
description: "AgentEvac, DENOS Lab’in geliştirdiği, orman yangını tahliyelerine yönelik ajan tabanlı bir simülatördür ve SUMO trafik simülasyonunu Koruyucu Eylem Karar Modeli’ni (PADM) izleyen büyük dil modeli ajanlarıyla birleştirir."
lead: "SUMO trafik simülasyonunu Koruyucu Eylem Karar Modeli’ni (PADM) izleyen büyük dil modeli ajanlarıyla birleştiren, orman yangını tahliyelerine yönelik ajan tabanlı bir simülatör."
---

AgentEvac, bir orman yangını tahliyesini ne yapacağına karar veren hanelerden oluşan bir nüfus olarak simüle eder. Her ajan bir büyük dil modeliyle yönlendirilir ve Koruyucu Eylem Karar Modeli’ne (PADM) göre akıl yürütür. Bu davranışsal çerçeve, insanların bir uyarıyı nasıl fark ettiğini, uyarının haber verdiği tehdidi nasıl yorumladığını ve koruyucu bir eylemi nasıl seçtiğini açıklar. Bu kararlar açık kaynaklı bir trafik simülatörü olan SUMO içinde araç yolculuklarına dönüşür, böylece bir hanenin yola çıkmaya karar verdiği an gerçek bir yol ağı üzerindeki yüke çevrilir.

İkisini birleştirmek, bir ağ simülasyonuna sabit bir çıkış eğrisi vermek yerine davranışı ve trafiği aynı modelde buluşturur. Amaç, uyarı zamanlamasının, kademeli çıkışların ve güzergâh yönlendirmesinin bir topluluğun tahliye için ihtiyaç duyduğu süreyi nasıl değiştirdiğini incelemek ve kâğıt üzerinde sağlam görünen bir planın nerede insanları kendilerine tanınan zaman payından eden bir sıkışıklığa yol açtığını ortaya koymaktır.
