---
layout: event
lang: tr
title: Hossein KhademSohi doktora tezini başarıyla savundu
permalink: /tr/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 26 Kas 2026
description: 'DENOS Lab doktora adayı Hossein KhademSohi, Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems başlıklı tezini 26 Kasım 2026’da Calgary Üniversitesi’nde başarıyla savundu.'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi, uzaktan katılan jüri üyelerinin yer aldığı perdeye yansıtılmış bir Zoom görüşmesinin önünde gülümsüyor, yanında Dr. Steve Drew ve laboratuvar üyeleri var
hero_caption: Ortada Hossein KhademSohi, doktora savunmasının ardından sağdan ikinci sıradaki Dr. Steve Drew, laboratuvar üyeleri ve Zoom üzerinden katılan sınav jürisiyle birlikte.
---
CALGARY. DENOS Lab doktora adayı [Hossein KhademSohi](/tr/team/hossein-khademsohi/), 26 Kasım Perşembe günü Calgary Üniversitesi Schulich Mühendislik Fakültesi Elektrik ve Yazılım Mühendisliği Bölümü’nde doktora tezini başarıyla savundu. Dr. Steve Drew ve Dr. Hadi Hemmati’nin eş danışmanlığında çalışan KhademSohi, DENOS Lab’in ikinci doktora mezunu oldu.

*Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems* başlıklı tezi, cihazların bellek, işlem gücü ve veri bakımından birbirinden farklı olduğu gerçeğinden yola çıkıyor. Tam boyutlu bir ağ küçük bir cihaz için fazla maliyetli olabilir, federe öğrenmede (FL) ise birlikte eğitim yapan istemcilerin gönderdiği güncellemeler ortak modele eşit ölçüde katkı sağlamaz. Bu katkıyı ölçmek yavaştır ve doğru yapılması zordur. Tez, katkının nasıl verimli biçimde ölçülebileceğini ve ardından kimin, hangi model üzerinde eğitim yapacağına ve güncellemesinin ne kadar ağırlık taşıyacağına bu ölçümün nasıl karar verebileceğini soruyor.

İlk çalışma tek bir cihaz üzerinde yürüyor. SelfXit, erken çıkışları sabit bir ön eğitimli modelin etiketsiz girdiler üzerindeki çıktılarından öğreniyor, çıkış tasarımlarını ise sinirsel mimari arama (NAS) seçiyor. Böylece bir girdi, tahmin yeterince güvenilir olur olmaz ağdan ayrılıyor. CIFAR-100 üzerinde ResNet-50 ile, doğrulukta iki puanın altında bir düşüş karşılığında %58 daha az işlem gerektiriyor ve devreye alındıktan sonra etiketli veriye ihtiyaç duymuyor. İkinci çalışma olan FedOwen, tek bir modeli eğiten çok sayıda istemciye yöneliyor. İstemci yüklemelerinin her kombinasyonunu Shapley değerleriyle puanlamanın maliyeti istemci sayısıyla birlikte üstel olarak artar. FedOwen bu nedenle kombinasyonları Owen örneklemesiyle örnekliyor, yinelenen puanları yeniden kullanıyor ve sonucu, katkı geçmişi ile nadiren seçilen istemcilerin keşfi arasında denge kuran bir çok kollu haydut algoritmasına aktarıyor. Yöntem, 30 veri kümesi ve bölümleme ayarının 28’inde en yüksek nihai doğruluğa ulaştı.

Üçüncü çalışma olan SNOWFL, hepsi aynı modeli eğitemeyen istemcileri ele alıyor. Her model boyutu kademesine ve o kademedeki her istemciye bir katkı payı atıyor, ardından bu payı katılımcıları seçmek ve model boyutlarını yeniden belirlemek için kullanıyor. Sınanan sekiz ayarın tümünde yedi karşılaştırma yönteminin hepsinden daha yüksek ortalama doğruluk elde etti. Dördüncü çalışma fikri gerçek bir yazılım görevine taşıyor. Burada şirketler, kodları gizli kalırken otomatik program onarımı için LoRA adaptörlerine birlikte ince ayar yapıyor. Her adaptörün ölçülen katkısına göre ağırlıklandırılması, Gemma-3-27B’nin SWE-bench-Live üzerinde 25 sorunu çözmesini sağladı. Karşılaştırma yöntemi 20 sorun çözmüştü, bu da %25’lik göreli bir kazanç demek.

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi ve Dr. Steve Drew, DENOS Lab’deki masaların arasında yan yana duruyor" caption="Hossein KhademSohi, danışmanı Dr. Steve Drew ile birlikte." class="event-figure--portrait" %}

Hossein’in daha geniş çalışmaları arasında Transactions on Machine Learning Research (TMLR) dergisinde yayımlanan SelfXit ve ACM MMSys’te sunulan, modelden bağımsız federe video süper çözünürlük yöntemi FedVSR yer alıyor. Bütün laboratuvar, doktora programı boyunca ortaya koyduklarıyla gurur duyuyor. Tebrikler, Dr. KhademSohi!
