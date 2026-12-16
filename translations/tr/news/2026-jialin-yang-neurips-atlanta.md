---
layout: event
lang: tr
title: Jialin Yang, D-RPC’yi Atlanta’daki NeurIPS 2026’da sundu
seo_title: Jialin Yang, Structural Rationale Distillation çalışmasını Atlanta’daki NeurIPS 2026’da sundu
permalink: /tr/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 9 Ara 2026
description: DENOS Lab doktora öğrencisi Jialin Yang, Structural Rationale Distillation via Reasoning Space Compression başlıklı bildiriyi, ilk yazarlığı paylaştığı Michigan Üniversitesi’nden Jiankun Wang ile birlikte Atlanta’daki NeurIPS 2026’da sundu.
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang, NeurIPS yaka kartıyla D-RPC posterinin yanında duruyor, arkasında posterin iş akışı şeması ve sonuç tabloları görülüyor"
hero_caption: "Jialin Yang, D-RPC posterinin yanında."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">D-RPC ön baskısını arXiv’de okuyun</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">Makaleyi NeurIPS 2026 programında görüntüleyin</a>
</p>

ATLANTA. DENOS Lab doktora öğrencisi [Jialin Yang](/tr/team/jialin-yang/), laboratuvarın [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) başlıklı bildirisini bu ay Atlanta’da düzenlenen NeurIPS 2026’da sundu. NeurIPS, yani Conference on Neural Information Processing Systems, yapay zeka araştırmalarının en rekabetçi platformlarından biri. Yang, ilk yazarlığı paylaştığı Michigan Üniversitesi’nden Jiankun Wang ile birlikte posterin başında durdu ve ikisi ziyaretçilere, küçük bir dil modelinin, öğretmeni benzer problemleri her seferinde aynı biçimde açıkladığında akıl yürütmeyi nasıl daha iyi öğrendiğini anlattı.

[Eylül ayında ana konferansa kabul edilen](/tr/news/2026-neurips-d-rpc/) bildiri, büyük dil modellerinin (LLM) kompakt modellere nasıl damıtıldığını ele alıyor. Küçük bir öğrenci modeli genellikle büyük bir öğretmenin yazdığı binlerce adım adım çözüm üzerinde eğitilir ve öğretmen benzer iki problemi nadiren aynı yoldan çözer. Ekibin yöntemi olan Distillation through Reasoning Path Compression, kısaca D-RPC, öğrenci eğitilmeden önce öğretmenin akıl yürütme yapılarını yeniden kullanılabilir akıl yürütme yollarından oluşan kompakt bir bankaya sıkıştırıyor. Her yeni soru için öğretmen bankadan uygun bir yol getirip onu izliyor, böylece benzer problemler benzer açıklamalara kavuşuyor ve öğrenci yeniden kullanabileceği stratejileri öğreniyor.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang ve Jiankun Wang, NeurIPS poster salonunda A410 numaralı panoya asılı Structural Rationale Distillation via Reasoning Space Compression başlıklı araştırma posterlerinin iki yanında duruyor" caption="Solda doktora öğrencisi Jialin Yang ve ilk yazarlığı paylaştığı Michigan Üniversitesi’nden Jiankun Wang, Atlanta’daki NeurIPS 2026’da posterleriyle birlikte." %}

Posterde çalışmanın öne çıkan sonuçları yer aldı. Öğrenci olarak Meta’nın Llama 3.1 8B Instruct modeli kullanıldığında D-RPC, beş matematik ve sağduyu akıl yürütme kıyaslamasında standart düşünce zinciri damıtmasının yüzde 70,16’lık ortalamasına karşılık yüzde 73,75 ortalama tutturdu. Çok daha küçük olan Qwen 3 1.7B ile yarışma düzeyindeki MATH kıyaslamasında doğruluğu yüzde 49,21’den yüzde 59,72’ye çıkardı. Bildirideki PAC-Bayes analizinin öngördüğü gibi, en iyi sonucu orta büyüklükte bir banka verdi.

Yang’ın danışmanlığını laboratuvar direktörü [Dr. Steve Drew](/tr/team/steve-drew/), eş danışmanlığını ise Dr. Henry Leung yürütüyor ve ikisi de bildirinin ortak yazarları arasında. Diğer yazarlar Michigan Üniversitesi’nden Dr. Jiayu Zhou ile kasım ayında laboratuvarda [doktora tezini savunan](/tr/news/2026-jiajun-wu-phd-defense/) [Dr. Jiajun “Gerry” Wu](/tr/team/jiajun-wu/). Konferansın ardından yazdığı yazıda Yang, iki danışmanına “sürekli destekleri, teşvikleri ve yol göstericilikleri” için, Zhou’ya “bu araştırma boyunca sunduğu ufuk açıcı rehberlik” için, Wang ve Wu’ya ise katkıları ve iş birlikleri için teşekkür etti.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang, A410 numaralı panodaki D-RPC posterinin önünde gülümseyerek başparmağını kaldırıyor" caption="İlk yazarlığı paylaşan Michigan Üniversitesi’nden Jiankun Wang, posterin başında." %}

Yang, “Dünyanın dört bir yanından araştırmacılarla tanışmak, fikir alışverişinde bulunmak ve yapay zekadaki en son gelişmeleri öğrenmek çok değerli bir deneyimdi” diye yazdı. Postere uğrayıp görüşlerini paylaşan herkese de teşekkür etti ve bu araştırmayı sürdürmeyi ve yeni iş birliği fırsatlarını keşfetmeyi dört gözle beklediğini belirtti.

D-RPC, Yang’ın büyük modellerin akıl yürütmesini daha küçük modellere sıkıştırmaya yönelik araştırma programının en son adımı ve laboratuvarın dağıtık öğrenme, ajan tabanlı simülasyon ve akıl yürütme üzerine daha geniş araştırmalarının bir parçası. İyi akıl yürüten daha küçük modeller mütevazı donanımlarda, verinin bulunduğu yere daha yakın çalışabilir. Bu da laboratuvarın çalışmalarının büyük bölümünün yürütüldüğü sağlık hizmetleri gibi mahremiyete duyarlı ortamlarda önem taşıyor. Jialin’i ve tüm ortak yazarları tebrik ederiz!
