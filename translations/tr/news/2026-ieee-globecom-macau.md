---
layout: event
lang: tr
title: DENOS Lab, FL-MAESTRO’yu Makao’daki IEEE GLOBECOM 2026’da sundu
seo_title: FL-MAESTRO, Makao’daki IEEE GLOBECOM 2026’da | DENOS Lab
permalink: /tr/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 10 Ara 2026
description: Dr. Steve Drew, Dr. Jiajun Wu’nun yürüttüğü ve kaynak kısıtlı federe öğrenme için çok ajanlı bir LLM orkestratörü olan FL-MAESTRO’yu Makao’daki IEEE GLOBECOM 2026’da sundu.
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "Dr. Steve Drew, IEEE GLOBECOM 2026 etkileşimli oturumunun 14 numaralı istasyonunda özçekim yapıyor, arkasındaki büyük ekranda FL-MAESTRO posteri, önündeki dizüstü bilgisayarda ise bildiri açık duruyor"
hero_caption: "Dr. Steve Drew, Makao’daki IEEE GLOBECOM 2026’nın etkileşimli oturumunda FL-MAESTRO istasyonunda."
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">FL-MAESTRO bildirisini arXiv’de okuyun</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">Kodu GitHub’dan alın</a>
</p>

MAKAO. Laboratuvar direktörü [Dr. Steve Drew](/tr/team/steve-drew/), DENOS Lab’in [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518) başlıklı bildirisini 7-11 Aralık tarihlerinde Makao’da düzenlenen IEEE GLOBECOM 2026’da, yani IEEE Global Communications Conference’ta sundu. Sunumunu 10 Aralık Perşembe günü etkileşimli bir oturumda yaptı. Poster 14 numaralı istasyondaki büyük ekranda gösterildi, ayrıntıları merak eden ziyaretçiler için bildiri de bir dizüstü bilgisayarda açık tutuldu.

Bildiriyi, kasım ayında laboratuvarda [doktora tezini savunan](/tr/news/2026-jiajun-wu-phd-defense/) [Dr. Jiajun “Gerry” Wu](/tr/team/jiajun-wu/) yürüttü. Ortak yazarları, hepsi Calgary Üniversitesi Elektrik ve Yazılım Mühendisliği Bölümü’nden olan yüksek lisans öğrencisi [Zirui Wang](/tr/team/zirui-wang/), Dr. Qiang Ye ve Drew ile Michigan Üniversitesi Enformasyon Okulu’ndan Dr. Jiayu Zhou.

Federe öğrenme (FL), ortak bir modeli telefonlar, araçlar, dronlar ve sensörler üzerinde, bu cihazların verisini yerinden oynatmadan eğitir. Gerçek bir uç ağında bu cihazlar ve bağlantıları sürekli devreye girip çıkar, bu yüzden sunucu her turda üç soruyu aynı anda yanıtlamak zorundadır. İletişim topolojisini seçmesi, her istemcinin ne kadar iş yapacağına karar vermesi ve istemcilerden gelen güncellemeleri birleştirecek kuralı belirlemesi gerekir. Klasik yöntemler bu üç karardan ikisini sabitler ve yalnızca birini uyarlar. Bunun bedeli boşa harcanan tur enerjisi olarak ortaya çıkar. Pili neredeyse bitmiş bir istemci tura kabul edilir, eğitim ve gönderim sırasında pilini tüketir ve güncellemesi hiç kullanılmadan turdan düşer. Bildirideki deneylerde standart temel yöntemler tur enerjilerinin yüzde 30’undan fazlasını bu şekilde kaybediyor.

FL-MAESTRO bu üç kararı birlikte veriyor. Uzmanlaşmış üç büyük dil modeli (LLM) ajanının her biri kararlardan birini analiz ediyor, bir koordinatör bu analizleri tek bir kararda birleştiriyor ve LLM içermeyen bir uygulanabilirlik denetimi, tur çalışmadan önce kararı doğruluyor. Orkestratör, sunucunun başarısız olacağı öngörülen istemciler listesini okuduğu için, güncellemeleri hiçbir zaman birleştirilmeyecek istemcileri turun dışında tutuyor. Ayrıca her istemcinin durumunu düz metin halinde bir profil olarak okuyor, böylece aynı orkestratör, her biri için ayrı bir enerji modeli gerekmeden yeni cihaz türlerine de genişleyebiliyor.

Non-IID bir CIFAR-10 kıyaslamasında FL-MAESTRO, enerjiyi gözeten en güçlü temel yöntemin doğruluğunu yakalarken boşa harcanan tur enerjisini üçte birin üzerinden sıfıra yakın bir düzeye indiriyor. Bulut modeli GPT-4.1-mini yerine bir NVIDIA DGX Spark üzerinde yerel olarak çalışan açık ağırlıklı Qwen3.5-35b kullanıldığında da sonuçlar geçerliliğini koruyor. Dolayısıyla orkestratör bir bulut hizmetine bağımlı değil ve bu, verinin kurum içinde kalması gereken her yerde önem taşıyor. Yazarlar, üç rastgele tohum boyunca görülen doğruluk üstünlüğünü istatistiksel olarak anlamlı değil, yönü tutarlı bir sonuç olarak bildiriyor ve daha büyük kurulumları gelecekteki çalışmalara bırakıyor. Kod [GitHub’da açık](https://github.com/denoslab/FL-MAESTRO).

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="Açık bir balo salonu kapısı ve yanında, 10 Aralık Perşembe günü yapılacak IEEE Internet of Things Journal Yayın Kurulu Toplantısı’nı duyuran IEEE Global Communications Conference 2026 tabelası" caption="IEEE GLOBECOM 2026’da IEEE Internet of Things Journal Yayın Kurulu Toplantısı’nın yapıldığı salon." %}

Yolculuk editörlük hizmetini de kapsadı. Drew, IEEE Internet of Things Journal’da yardımcı editör olarak görev yapıyor ve derginin aynı gün öğleden sonra konferansta düzenlenen Yayın Kurulu Toplantısı’na katıldı.

FL-MAESTRO, laboratuvarın dağıtık öğrenme, ajan tabanlı simülasyon ve akıl yürütme üzerine araştırmalarının iki kolunu bir araya getiriyor. LLM ajanlarını federe öğrenmenin orkestrasyonuna uyguluyor, böylece pille çalışan uç cihazlardaki eğitim, enerjisini gerçekten işe yarayan güncellemelere harcıyor. Gerry’yi ve tüm ortak yazarları tebrik ederiz!
