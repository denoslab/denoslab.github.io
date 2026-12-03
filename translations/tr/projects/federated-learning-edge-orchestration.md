---
layout: project
lang: tr
permalink: /tr/projects/federated-learning-edge-orchestration/
title: "Uç hizmet orkestrasyonu için federe öğrenme"
card_description: "Federe öğrenme (FL) heterojen altyapılara yayıldıkça yavaş yakınsama, bulutta ve pille çalışan uç cihazlarda aşırı enerji tüketimine yol açıyor. İstemcileri erişilebilirliklerine ve karbon ayak izlerine göre bütçeleyen, bulut ve uç orkestrasyonunu gerçek dünyada dayanıklı kurulumlara yönlendiren FL yöntemleri tasarlıyoruz."
description: "DENOS Lab, istemcileri erişilebilirliklerine ve karbon ayak izlerine göre bütçeleyen, bulut ve uç hizmet orkestrasyonunu gerçek dünyada dayanıklı kurulumlara yönlendiren federe öğrenme yöntemleri tasarlar."
lead: "İstemcileri erişilebilirliklerine ve karbon ayak izlerine göre bütçeleyen, bulut ve uç orkestrasyonunu gerçek dünyada dayanıklı kurulumlara yönlendiren federe öğrenme yöntemleri."
---

Federe öğrenme (FL) heterojen altyapılara yayıldıkça yavaş yakınsama, bulutta ve pille çalışan uç cihazlarda aşırı enerji tüketimine yol açıyor. Laboratuvar, istemcileri erişilebilirliklerine ve karbon ayak izlerine göre bütçeleyen, bulut ve uç orkestrasyonunu gerçek dünyada dayanıklı kurulumlara yönlendiren FL yöntemleri tasarlar.

Bu çalışmalar üç ana hat üzerinde ilerler. **İstemci seçimi** kimin ne zaman eğitim yapacağını belirler. Bu hatta FedLE pille çalışan IoT ağlarının ömrünü uzatır, erişilebilirlik bütçeleri her istemciye her turda ulaşılabileceği varsayımını bırakır, Owen örneklemesi ise katkı tahminini eğitim sürerken kullanılabilecek kadar hızlandırır. **Model uyarlama** her istemcinin ne aldığını değiştirir, FedGreen’de model boyutunu istemcinin karbon profiline ve konumuna göre ayarlar, enerji verimliliği için de boyutu dinamik olarak tahsis eder. **Orkestrasyon** bu sonuçları platform katmanına taşır. Burada iş yüklerinin enerji tüketiminin federe biçimde tahmin edilmesi, Kubernetes gibi konteyner zamanlayıcılarının hiçbir kuruluşun operasyonel verisini merkezde toplamadan karbonu hesaba katmasını sağlar.

Bu üç hattın temelinde, ağın federe eğitimi nasıl biçimlendirdiği sorusu yatar. Bu soru uç bilişim için ACM Computing Surveys’te yayımlanan bir derlemede ele alınmış, bağlantının kesintili olduğu ve istemcilerin birbirinden bir veri merkezindekine kıyasla çok daha fazla ayrıştığı hava ve uzay ağlarında ise sınırlarına kadar zorlanmıştır.
