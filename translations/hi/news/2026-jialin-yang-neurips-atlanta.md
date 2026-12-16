---
layout: event
lang: hi
title: "Jialin Yang ने अटलांटा में NeurIPS 2026 में D-RPC प्रस्तुत किया"
seo_title: "Jialin Yang ने अटलांटा में NeurIPS 2026 में Structural Rationale Distillation प्रस्तुत किया"
permalink: /hi/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: "9 दिसंबर 2026"
description: "DENOS Lab के PhD छात्र Jialin Yang ने अटलांटा में NeurIPS 2026 में मिशिगन विश्वविद्यालय के संयुक्त प्रथम लेखक Jiankun Wang के साथ Structural Rationale Distillation via Reasoning Space Compression प्रस्तुत किया।"
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "अपना NeurIPS बैज पहने D-RPC पोस्टर के पास खड़े Jialin Yang, जिनके पीछे पोस्टर का पाइपलाइन आरेख और परिणाम तालिकाएँ दिख रही हैं"
hero_caption: "D-RPC पोस्टर के पास Jialin Yang।"
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">arXiv पर D-RPC प्रीप्रिंट पढ़ें</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">NeurIPS 2026 कार्यक्रम में शोधपत्र देखें</a>
</p>

अटलांटा। DENOS Lab के PhD छात्र [Jialin Yang](/hi/team/jialin-yang/) ने इस महीने अटलांटा में NeurIPS 2026 में लैब का शोधपत्र [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) प्रस्तुत किया। Conference on Neural Information Processing Systems यानी NeurIPS कृत्रिम बुद्धिमत्ता शोध के सबसे प्रतिस्पर्धी मंचों में से एक है। Yang पोस्टर पर मिशिगन विश्वविद्यालय के Jiankun Wang के साथ खड़े रहे, जो उनके साथ संयुक्त प्रथम लेखक हैं, और दोनों ने आगंतुकों को समझाया कि जब शिक्षक मॉडल मिलती-जुलती समस्याओं को हर बार एक ही तरीक़े से समझाता है, तो एक स्मॉल लैंग्वेज मॉडल बेहतर तर्क करना कैसे सीखता है।

यह शोधपत्र, जो [सितंबर में मुख्य सम्मेलन के लिए स्वीकृत हुआ था](/hi/news/2026-neurips-d-rpc/), इस बात को देखता है कि लार्ज लैंग्वेज मॉडलों (LLM) का सघन मॉडलों में डिस्टिलेशन कैसे किया जाता है। एक छोटे छात्र मॉडल को आम तौर पर एक बड़े शिक्षक मॉडल द्वारा लिखे हज़ारों हल किए गए उदाहरणों पर प्रशिक्षित किया जाता है, और शिक्षक मॉडल शायद ही कभी दो मिलती-जुलती समस्याओं को एक ही तरीक़े से हल करता है। टीम की पद्धति, Distillation through Reasoning Path Compression या D-RPC, छात्र मॉडल के प्रशिक्षण से पहले शिक्षक मॉडल की तर्क-संरचनाओं को दोबारा इस्तेमाल हो सकने वाले तर्क-पथों के एक सघन भंडार में संपीड़ित करती है। हर नए प्रश्न के लिए शिक्षक मॉडल एक उपयुक्त पथ निकालता है और उसी का अनुसरण करता है, इसलिए मिलती-जुलती समस्याओं को मिलती-जुलती व्याख्याएँ मिलती हैं और छात्र मॉडल ऐसी रणनीतियाँ सीखता है जिन्हें वह दोबारा इस्तेमाल कर सके।

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="NeurIPS के पोस्टर हॉल में बोर्ड A410 पर लगे अपने शोध पोस्टर Structural Rationale Distillation via Reasoning Space Compression के दोनों ओर खड़े Jialin Yang और Jiankun Wang" caption="अटलांटा में NeurIPS 2026 में अपने पोस्टर के साथ बाईं ओर PhD छात्र Jialin Yang और मिशिगन विश्वविद्यालय के संयुक्त प्रथम लेखक Jiankun Wang।" %}

पोस्टर पर मुख्य परिणाम दर्ज थे। Meta के Llama 3.1 8B Instruct को छात्र मॉडल बनाने पर D-RPC ने गणित और सामान्य बुद्धि तर्क के पाँच बेंचमार्कों पर औसतन 73.75 प्रतिशत हासिल किया, जबकि मानक चेन-ऑफ़-थॉट डिस्टिलेशन का औसत 70.16 प्रतिशत था। कहीं छोटे Qwen 3 1.7B के साथ इसने प्रतियोगिता-स्तरीय MATH बेंचमार्क पर सटीकता को 49.21 प्रतिशत से बढ़ाकर 59.72 प्रतिशत कर दिया। मध्यम आकार का भंडार सबसे अच्छा रहा, जैसा कि शोधपत्र का PAC-Bayes विश्लेषण पूर्वानुमान करता है।

Yang के पर्यवेक्षक लैब निदेशक [डॉ. Steve Drew](/hi/team/steve-drew/) और सह-पर्यवेक्षक डॉ. Henry Leung हैं, और दोनों इस शोधपत्र के सह-लेखक हैं। अन्य लेखक मिशिगन विश्वविद्यालय के डॉ. Jiayu Zhou और [डॉ. Jiajun "Gerry" Wu](/hi/team/jiajun-wu/) हैं, जिन्होंने नवंबर में लैब में [अपने PhD शोध-प्रबंध का बचाव किया](/hi/news/2026-jiajun-wu-phd-defense/)। सम्मेलन के बाद लिखते हुए Yang ने दोनों पर्यवेक्षकों को उनके "निरंतर सहयोग, प्रोत्साहन और मार्गदर्शन" के लिए, Zhou को "इस पूरे शोध के दौरान उनके गहन मार्गदर्शन" के लिए, और Wang तथा Wu को उनके योगदान और सहयोग के लिए धन्यवाद दिया।

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="बोर्ड A410 पर लगे D-RPC पोस्टर के सामने मुस्कुराते और अँगूठा दिखाते Jiankun Wang" caption="पोस्टर पर मिशिगन विश्वविद्यालय के संयुक्त प्रथम लेखक Jiankun Wang।" %}

Yang ने लिखा, "दुनिया भर के शोधकर्ताओं से जुड़ना, विचारों का आदान-प्रदान करना और AI की नवीनतम प्रगति के बारे में जानना एक संतोषजनक अनुभव रहा।" उन्होंने उन सभी का भी धन्यवाद किया जो पोस्टर पर रुके और अपनी राय साझा की, और कहा कि वे इस शोध को जारी रखने और सहयोग के नए अवसर तलाशने के लिए उत्सुक हैं।

D-RPC बड़े मॉडलों के तर्क को छोटे मॉडलों में संपीड़ित करने के Yang के शोध कार्यक्रम का नवीनतम चरण है, और वितरित शिक्षण, एजेंटिक सिमुलेशन और तर्क पर लैब के व्यापक शोध का हिस्सा है। अच्छा तर्क करने वाले छोटे मॉडल साधारण हार्डवेयर पर, डेटा के क़रीब चल सकते हैं, जो स्वास्थ्य सेवा जैसे गोपनीयता-संवेदनशील परिवेशों के लिए महत्वपूर्ण है, जहाँ लैब का अधिकांश कार्य होता है। Jialin और सभी सह-लेखकों को बधाई!
