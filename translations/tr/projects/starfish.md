---
layout: project
lang: tr
permalink: /tr/projects/starfish/
title: "Güvenli, işlem yapılabilir ve ajan tabanlı sağlık verisi paylaşımı"
card_description: "STARFISH, sağlık verilerinin küresel ölçekte paylaşımı için güvenli ve birlikte çalışabilir bir çerçevedir. Bireylerin verileri üzerindeki denetimini korur ve mevzuata uygun araştırmayı mümkün kılar."
description: "STARFISH, DENOS Lab’in güvenli, birlikte çalışabilir ve bireyin denetiminde sağlık verisi paylaşımı için geliştirdiği bir çerçevedir. Federe öğrenme bileşeni Starfish-FL açık kaynaklıdır ve ACM Transactions on Computing for Healthcare dergisinde yayımlanmıştır."
lead: "Sağlık verilerinin küresel ölçekte paylaşımı için, bireylerin verileri üzerindeki denetimini koruyan ve mevzuata uygun araştırmayı mümkün kılan güvenli ve birlikte çalışabilir bir çerçeve."
links:
  - label: "GitHub’da Starfish-FL"
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: "Makaleyi oku"
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: "API başvuru belgeleri"
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte, Tolulope Sajobi ve Bijoy Menon, Klinik Nörobilimler Bölümü ve Toplum Sağlığı Bilimleri Bölümü, Calgary Üniversitesi."
  - "Jiayu Zhou, Bilgi Bilimleri Fakültesi, Michigan Üniversitesi."
---

Sağlık verisi, taşınmasının en zor olduğu yerde en değerlidir. STARFISH bunu hukuki değil tasarımsal bir sorun olarak ele alır ve hastanelerle araştırma kurumlarının birlikte analiz yürütebildiği bir çerçeve kurar. Bu çerçevede her kayıt toplandığı yerde kalır, kaydın ait olduğu kişi de verisinin nasıl kullanılacağı üzerindeki denetimini korur.

Starfish-FL bu çerçevenin federe öğrenme ve analiz bileşenidir, Apache 2.0 lisansıyla açık kaynaklıdır ve ACM Transactions on Computing for Healthcare dergisinde yayımlanmıştır. Federe öğrenme (FL) kurumların hasta kayıtlarını bir havuzda toplamadan model eğitmesine zaten olanak tanıyor, ancak federe bir analizi düzenlemek, izlemek ve yorumlamak buna en çok ihtiyaç duyan biyoistatistikçiler ve klinisyenler için erişilmez kalmıştı. Starfish-FL bu açığı, tek bir güvenlik değişmezi etrafında kurulmuş çok katmanlı bir ajan altyapısıyla kapatır. Büyük dil modeli yalnızca danışman rolündedir ve sonuç doğuracak hiçbir eylemi tek başına başlatamaz. Otonom Deney Ajanı komut satırı araçlarıyla uçtan uca deneyler yürütür, Gömülü Yönlendirici Ajan uyarlanabilir birleştirmeyi, erken durdurmayı ve arıza triyajını üstlenir, Denetleyici Ajan Kancaları ise her merkezi işleten kişiler için merkez bazında özetler, aykırı değer uyarıları ve yakınsama sinyalleri üretir.

SafeStop, SafeAggregate ve SafeTriage adlı üç hibrit güvenlik politikası, her merkez dışlama, erken durdurma ve kurtarma eylemini deterministik ön koşullara bağlar. Böylece dil modelinin bir hatası sistemi güvensiz bir duruma sokamaz. Her ajan özelliği isteğe bağlı olarak etkinleştirilir ve kapatıldığında sistem standart federe öğrenmeye geri döner. Platform, Python ve R dillerinde 21 görev uygulaması sunar. Bunlar lojistik regresyon ve Cox orantılı hazard modelinden Kaplan-Meier eğrilerine, Poisson ve negatif binom modellerine, sansürlü regresyona ve çoklu atamaya uzanır ve her biri yerleşik istatistiksel tanılamalarla gelir, böylece araştırmacılar zaten kullandıkları dilde çalışmayı sürdürebilir.

Aynı yaklaşım gerçek klinik çalışma verilerine de uygulanmış, çok merkezli AcT inme çalışmasının non-inferiorite sonuçları hasta kayıtları bir havuzda toplanmadan federe analizle yeniden üretilmiştir.
