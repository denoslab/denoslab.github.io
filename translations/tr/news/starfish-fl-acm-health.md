---
layout: event
lang: tr
title: Ajan tabanlı federe analitik üzerine Starfish-FL makalesi ACM Transactions on Computing for Healthcare’de yayımlandı
seo_title: Starfish-FL, ACM Transactions on Computing for Healthcare’de yayımlandı
permalink: /tr/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: 25 Ağu 2026
description: DENOS Lab’in Starfish-FL, Harnessing Agentic Federated Analytics başlıklı makalesi ACM Transactions on Computing for Healthcare’de yayımlandı, açık kaynaklı çerçeve ise GitHub’da erişime açık.
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: Starfish-FL logosu, Python ve R ile ajan tabanlı federe öğrenme
hero_link: none
---
DENOS Lab’in [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) başlıklı makalesi ACM Transactions on Computing for Healthcare’de yayımlandı. Yazarlar [Yunkai Bao](/tr/team/yunkai-bao/), [Zainab Saad](/tr/team/zainab-saad/), [Farhan Abbas](/tr/team/farhan-abbas/), Kaue Duarte, Tolulope Sajobi, Bijoy Menon, Jiayu Zhou ve [Dr. Steve Drew](/tr/team/steve-drew/). Ekip, Calgary Üniversitesi’nin Elektrik ve Yazılım Mühendisliği Bölümü, Klinik Sinirbilimler Bölümü ve Toplum Sağlığı Bilimleri Bölümü ile Michigan Üniversitesi Enformasyon Fakültesi’ni bir araya getiriyor. Çerçeve, Apache 2.0 lisansıyla [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl) adresinde açık kaynak olarak sunuluyor ve laboratuvarın güvenli ve işlem yapılabilir sağlık verisi paylaşımına yönelik STARFISH projesinin federe öğrenme ve analiz bileşenini oluşturuyor.

Federe öğrenme (FL), hastanelerin ve araştırma kurumlarının hasta kayıtlarını bir havuzda toplamadan birlikte model kurmasına olanak tanır, ancak federe bir analizi yönetmek, izlemek ve yorumlamak, buna en çok ihtiyaç duyan biyoistatistikçiler ve klinisyenler için erişilmez kalmıştır. Starfish-FL bu boşluğu, kurumlar arası sağlık analitiği için tek bir güvenlik değişmezi çevresinde kurulmuş çok katmanlı bir ajan çatısıyla kapatıyor. Büyük dil modeli yalnızca danışman konumundadır ve sonuç doğuran eylemleri kendi başına tetikleyemez. Ajanlar üç katmanda çalışır. Bir Autonomous Experiment Agent komut satırı araçlarıyla uçtan uca deneyleri yönetir, bir Embedded Router Agent uyarlamalı birleştirmeyi, erken durdurmayı ve arıza önceliklendirmesini üstlenir, Controller Agent Hooks ise her merkezi işleten kişiler için merkez bazında özetler, aykırı değer işaretleri ve yakınsama sinyalleri üretir.

SafeStop, SafeAggregate ve SafeTriage adlı üç hibrit güvenlik politikası, her merkez dışlama, erken durdurma ve kurtarma eylemini deterministik ön koşulların arkasına alır. Böylece korumaların kendisi doğru olduğu sürece dil modelinin bir hatası güvensiz bir durum geçişine yol açamaz. Ajan özelliklerinin tümü isteğe bağlıdır ve kapatıldıklarında sistem sorunsuz biçimde standart federe öğrenmeye döner. Altta ise platform hem Python hem de R ile yazılmış 21 görev uygulamasıyla geliyor. Lojistik regresyon ve Cox orantılı hazard modelinden Kaplan-Meier eğrilerine, Poisson ve negatif binom modellerine, sansürlü regresyona ve çoklu atamaya uzanan bu uygulamaların her biri yerleşik istatistiksel tanılama araçları içeriyor, böylece araştırmacılar zaten kullandıkları dilde çalışabiliyor.

Değerlendirme, dört LLM sağlayıcısı üzerinde yinelenen çalıştırmalara dayalı güven aralıklarıyla yürütüldü. Görev seçimi barındırılan modellerle yaklaşık yüzde 97 doğruluğa ulaştı, çevrimiçi SafeStop politikası doğrulukta hiçbir kayıp olmadan eğitim turlarının yüzde 50 ile 70’ini tasarruf ettirdi ve güvenlik politikası doğrulaması, bilerek eklenen arızalar altında yüzde 100 güvenli eylem oranı gösterdi. Bu da güvenliği koruyanın dil modeli değil deterministik korumalar olduğunu doğruluyor.

Kod, belgeler ve bütün sistemi yerelde denemek için Docker tabanlı bir çalışma ortamı [GitHub](https://github.com/denoslab/starfish-fl) üzerinde, eksiksiz API başvuru belgeleri ise [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/) adresinde yer alıyor. Yunkai, Zainab, Farhan ve ortak çalıştığımız herkesi tebrik ederiz.
