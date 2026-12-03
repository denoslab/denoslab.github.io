---
layout: post
lang: tr
permalink: /tr/blog/annual-supervisory-committee-meeting/
title: "Yıllık tez izleme komitesi toplantısı"
seo_title: "ESE doktora öğrencileri için yıllık tez izleme komitesi toplantısı | DENOS Lab"
date: 2026-10-18
display_date: "18 Ekim 2026"
author: Steve Drew
categories: [Lisansüstü eğitim, Doktora aşamaları]
mermaid: true
summary: "Her ESE doktora öğrencisi, kayıt yılı başına bir tez izleme komitesi toplantısı yapar ve ardından bir geri bildirim formu teslim eder. Raporlama dönemi, öğrenime başlanan döneme bağlıdır. Şema bu döngüyü çiziyor."
description: "Calgary Üniversitesi Elektrik ve Yazılım Mühendisliği Bölümü’ndeki doktora öğrencileri için zorunlu yıllık tez izleme komitesi toplantısı, başlangıç dönemine göre raporlama dönemleri, öğrencinin sorumlulukları ve tarihin Yıllık İlerleme Raporu’na nasıl yansıdığı."
---
Elektrik ve Yazılım Mühendisliği Bölümü’ndeki her doktora öğrencisi, her kayıt yılında bir kez tez izleme komitesi (SC) toplantısı yapar. ESE Lisansüstü Ofisi, geri bildirim formunun ve yönergelerinin ekli olduğu 22 Eylül 2026 tarihli bir yazıyla bu gerekliliği öğrencilere hatırlattı. Aynı belgeler bölümün [program kaynakları sayfasında](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) da yer alıyor. Bu yazı, gerekliliğin öğrenciden ne istediğini ve ne zaman istediğini anlatıyor.

Bu toplantı ne [tez izleme komitesinin ön toplantısıdır](/tr/blog/phd-candidacy-exam-process/) ne de yeterlik sınavıdır. O iki aşama yalnızca bir kez gerçekleşir. Yıllık toplantı ise yeterlikten sonra da dâhil olmak üzere tez savunmasına kadar her kayıt yılında yinelenir.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Kayıt yılı, başlangıç döneminizin&lt;br/&gt;yıl dönümünde başlar"])
    S1["&lt;b&gt;1. Toplantıyı planlayın&lt;/b&gt;&lt;br/&gt;Danışmanınızla raporlama döneminizin&lt;br/&gt;içinde kalan bir tarih belirleyin"]
    S2["&lt;b&gt;2. Hazırlanın&lt;/b&gt;&lt;br/&gt;Komitenin toplantıdan önce ve toplantı sırasında&lt;br/&gt;ne beklediğini öğrenin"]
    S3["&lt;b&gt;3. Katılın ve not alın&lt;/b&gt;&lt;br/&gt;Her üyenin her yorumunu&lt;br/&gt;ve her tavsiyesini kaydedin"]
    S4["&lt;b&gt;4. Geri bildirim formunu doldurun&lt;/b&gt;&lt;br/&gt;Komitenin geri bildirimini şablona işleyin,&lt;br/&gt;anlaşılmayan bir nokta varsa ilgili üyeye sorun"]
    S5["&lt;b&gt;5. Formu teslim edin&lt;/b&gt;&lt;br/&gt;Formu her komite üyesine&lt;br/&gt;ve ESE Lisansüstü Ofisi’ne gönderin"]
    APR["&lt;b&gt;Yıllık İlerleme Raporu&lt;/b&gt;&lt;br/&gt;FGS tarafından 1 Mayıs’ta öğrenci ve öğretim üyesi portallarında açılır,&lt;br/&gt;toplantı tarihi buraya girilir"]
    DONE(["Raporlama döneminin sonu"])

    START --> S1 --> S2 --> S3 --> S4 --> S5 --> DONE
    S5 -.->|tarih buraya girilir| APR
    DONE -.->|sonraki yıl| START

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class S1,S2,S3,S4,S5 milestone
    class APR support
    class START,DONE terminus
</pre>
<figcaption>ESE doktora öğrencileri için yıllık tez izleme komitesi toplantısının döngüsü. Döngü her kayıt yılında bir kez yinelenir.</figcaption>
</figure>

## Toplantı ne zaman yapılmalı

Gereklilik, kayıt yılı başına bir toplantıdır ve yıl, öğrencinin ilk kaydolduğu dönemden itibaren sayılır. Toplantının bu dönem içinde yapılması gerekir.

| Başlangıç dönemi | Raporlama dönemi |
| --- | --- |
| Güz | 1 Eylül’den Ağustos sonuna kadar |
| Kış | 1 Ocak’tan 31 Aralık’a kadar |
| İlkbahar | 1 Mayıs’tan 30 Nisan’a kadar |
| Yaz | 1 Temmuz’dan 30 Haziran’a kadar |

Güz döneminde başlamış ve komitesiyle Ekim 2026’da toplanmış bir öğrenci 2026-2027 yılının gerekliliğini yerine getirmiştir ve Ağustos 2027 sonuna kadar bir toplantı daha yapmalıdır. Dönemin son haftalarını beklemek risklidir, çünkü çok yoğun dört beş kişinin aynı salonda ya da aynı görüşmede buluşması gerekir. Dönemin başında tarih ayırtırsanız son tarih hiçbir sorun çıkarmaz.

## Öğrencinin sorumlulukları

Bölüm, toplantının sorumluluğunu danışmanının desteğiyle öğrenciye verir. Ofisin yazısındaki liste beş maddede özetlenebilir.

### 1. Toplantıyı planlayın

Öğrenci, toplantıyı raporlama dönemi bitmeden düzenlemek için danışmanıyla birlikte çalışır. Uygulamada bu, komite üyelerine tarih önermek, herkese uyan bir tarih bulmak ve salonu ya da görüşmeyi ayarlamak demektir.

### 2. Ne beklendiğini bilin

Öğrenci, komitenin toplantıdan önce ve toplantı sırasında ne beklediğini iyi anlamalıdır. Neyi ne kadar sürede sunmanız gerektiğini danışmanınıza sorun. Alışılmış biçim, son toplantıdan bu yana kaydedilen ilerlemeyi, sonuçları, güçlükleri ve gelecek yılın planını kapsayan kısa bir sunumdur.

### 3. Katılın ve not alın

Öğrenci sunum yapar, soruları yanıtlar ve geri bildirimi not eder. Bu notlar formun ham maddesidir, bu yüzden genel bir izlenim yerine kimin ne dediğini kaydedin.

### 4. Geri bildirim formunu doldurun

Toplantıdan sonra öğrenci, ofisin yazısına ekli geri bildirim formunu doldurur ve her üyenin yorumlarını ve tavsiyelerini buraya işler. Bir yorum anlaşılır değilse öğrenci formu son hâline getirmeden önce ilgili üyeyle bire bir görüşebilir.

### 5. Formu teslim edin

Doldurulan form her tez izleme komitesi üyesine ve ese.gradstudies@ucalgary.ca adresinden ESE Lisansüstü Ofisi’ne gönderilir. Ofis formu öğrencinin dosyasında saklar.

## Tarih Yıllık İlerleme Raporu’na nasıl ulaşır

Lisansüstü Çalışmalar Fakültesi (FGS), Yıllık İlerleme Raporu’nu (APR) her yıl 1 Mayıs’ta öğrenci ve öğretim üyesi portallarında açar. Rapor, raporlama yılı içinde yapılan tez izleme komitesi toplantısının tarihini sorar. Dolayısıyla tarihin APR zamanı girilebilmesi için toplantının yapılmış ve formunun teslim edilmiş olması gerekir.

## Ön toplantı da aynı formda yer alır

Ofisin yazısı yeni öğrenciler için bir not daha ekliyor. Tez izleme komitesi ön toplantısının (PSC) tarihi de bu toplantı yapıldıktan sonra geri bildirim formuna yazılır. PSC toplantısı normalde doktoranın ilk on ayı içinde yapılır ve öğrenci ile komite arasında önerilen araştırma alanı üzerine ilk görüşmedir. [ENEL Doctoral Candidacy Requirements](https://schulich.ucalgary.ca/sites/default/files/teams/11/ENEL_program-candidacy-requirements_July%204%2C%202024.pdf) belgesinin C maddesi bu toplantıyı tanımlar, bu blogdaki [yeterlik yazısı](/tr/blog/phd-candidacy-exam-process/) ise onu takvimin 5. ile 10. ayları arasına yerleştirir. Birinci yıl öğrencisi için PSC toplantısı genellikle ilk yıllık toplantının yerini tutar.

## DENOS Lab’de uygulama

Laboratuvar üyeleri her kayıt yılının başında komite toplantısını Steve ile konuşmalı ve erkenden bir tarih belirlemeli, ardından geri bildirim formunun taslağını komiteye gitmeden önce gözden geçirmesi için ona göndermelidir. Her yılın formunun bir kopyasını saklayın. Bu formların bütünü, tez yazma zamanı geldiğinde projenin nasıl geliştiğine dair değerli bir kayıt olur.

## Kaynak

Bu yazı, ESE lisansüstü programının doktora öğrencilerine gönderdiği 22 Eylül 2026 tarihli yazıyı, zorunlu tez izleme komitesi toplantısının geri bildirim formunu ve ona ekli yönergeleri özetler. Bağlayıcı olan, Üniversite Kataloğu ve Lisansüstü Çalışmalar Fakültesi’nin yönetmelikleridir. Burada belirtilen bir tarihe güvenmeden önce bölümün [program kaynakları sayfasının](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) güncel sürümüne bakın.
