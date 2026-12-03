---
layout: post
lang: tr
permalink: /tr/blog/phd-candidacy-exam-process/
title: "Doktora yeterlik sınavı süreci"
seo_title: "Adım adım doktora yeterlik sınavı süreci | DENOS Lab"
date: 2026-09-09
display_date: "9 Eylül 2026"
author: Steve Drew
categories: [Lisansüstü eğitim, Doktora aşamaları]
mermaid: true
summary: "Bölüm, doktora yeterlik takvimini adımlar ve son tarihlerden oluşan bir tablo olarak yayımlıyor. Bu şema onu tek bir yol olarak çiziyor. Her son tarih, ilk kayıttan itibaren ay olarak sayılıyor."
description: "Calgary Üniversitesi ENEL lisansüstü programındaki doktora yeterlik süreci, her aşama ve ilk kayıttan itibaren ay olarak son tarihiyle birlikte bir akış şeması olarak sunuluyor."
---
Elektrik ve Yazılım Mühendisliği Bölümü’ndeki her doktora öğrencisi, doktora adayı olmadan önce aynı aşamalardan geçer. Bölüm bunları adımlar ve son tarihlerden oluşan bir tablo olarak yayımlar. Aşağıdaki şema aynı adımları tek bir yol olarak çizer. Her son tarih, ilk kayıttan itibaren ay olarak sayılır.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["İlk kayıt&lt;br/&gt;0. ay"]) --> S1

    S1["&lt;b&gt;1. Tez izleme komitesinin kurulması&lt;/b&gt;&lt;br/&gt;Danışman, varsa eş danışman&lt;br/&gt;ve iki ek üye&lt;br/&gt;&lt;i&gt;En geç 3. ayda&lt;/i&gt;"]
    S2["&lt;b&gt;2. Tez izleme komitesinin ön toplantısı&lt;/b&gt;&lt;br/&gt;Geri bildirim formu ESE Lisansüstü Ofisi’ne gider,&lt;br/&gt;komite e-postayı yanıtlayarak onaylar&lt;br/&gt;&lt;i&gt;5. ile 10. aylar arası&lt;/i&gt;"]
    S3["&lt;b&gt;3. Derslerin tamamlanması&lt;/b&gt;&lt;br/&gt;Yüksek lisans sonrası 6 birim, lisans sonrası 18 birim,&lt;br/&gt;en az yarısı bölümden alınmış olarak&lt;br/&gt;&lt;i&gt;En geç 12. ayda&lt;/i&gt;"]
    S4["&lt;b&gt;4. Yeterlik sınav komitesinin kurulması&lt;/b&gt;&lt;br/&gt;Tez izleme komitesi, bir iç sınav üyesi&lt;br/&gt;ve bir iç veya dış sınav üyesi&lt;br/&gt;&lt;i&gt;En geç 16. ayda&lt;/i&gt;"]
    S5["&lt;b&gt;5. Yazılı tez önerisinin teslimi&lt;/b&gt;&lt;br/&gt;Danışman öneriyi ESE Lisansüstü Ofisi’ne gönderir,&lt;br/&gt;ofis değerlendirme formuyla birlikte CEC’ye iletir&lt;br/&gt;&lt;i&gt;En geç 18. ayda&lt;/i&gt;"]
    EVAL["Her CEC üyesi, araştırma taraması ve araştırma önerisi için&lt;br/&gt;geçti veya kaldı tavsiyesi içeren&lt;br/&gt;yazılı bir değerlendirme sunar&lt;br/&gt;&lt;i&gt;Önerinin alınmasını izleyen bir ay içinde&lt;/i&gt;"]
    GATE{"Yazılı öneri&lt;br/&gt;geçti mi?"}
    REDO["Yazılı öneriyi tez izleme komitesiyle&lt;br/&gt;birlikte gözden geçirin"]
    S6["&lt;b&gt;6. Çalışma alanı konularının belirlenmesi&lt;/b&gt;&lt;br/&gt;Sözlü sınav konuları formu, sözlü sınavdan en az 3 ay önce&lt;br/&gt;ESE Lisansüstü Ofisi’ne ulaşır&lt;br/&gt;&lt;i&gt;En geç 19. ayda, 5. adımla eşzamanlı yürüyebilir&lt;/i&gt;"]
    S7["&lt;b&gt;7. Çalışma alanı ve tez önerisi&lt;br/&gt;birleşik sözlü sınavı&lt;/b&gt;&lt;br/&gt;Danışman ofise 3 hafta önceden haber verir,&lt;br/&gt;ofis salonu ve tarafsız bir başkanı ayarlar&lt;br/&gt;&lt;i&gt;En geç 22. ayda yapılması önerilir&lt;/i&gt;"]
    S8["&lt;b&gt;8. Yeterliğin onaylanması&lt;/b&gt;&lt;br/&gt;ESE Lisansüstü Ofisi, adaylığa kabul tavsiyesini&lt;br/&gt;Lisansüstü Çalışmalar Fakültesi’ne iletir"]
    DONE(["Doktora adayı"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|Geçti| S7
    GATE -->|Kaldı| REDO
    REDO --> S5
    S6 --> S7 --> S8 --> DONE

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef gate fill:#fdf6da,stroke:#c79a06,stroke-width:1.5px,color:#1b2330
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class S1,S2,S3,S4,S5,S6,S7,S8 milestone
    class EVAL,REDO support
    class GATE gate
    class START,DONE terminus
</pre>
<figcaption>ENEL lisansüstü programının doktora yeterlik takvimi, her son tarih ilk kayıttan itibaren ay olarak sayılmıştır.</figcaption>
</figure>

## Şemanın yapısı

Orta sütun zorunlu sırayı gösterir. Çalışma alanı konuları yana doğru ayrılır. Yeterlik sınav komitesi, kurulur kurulmaz bu konuları belirleyebilir. Form çoğu zaman yazılı öneriyle birlikte gönderilir. Sözlü sınav ancak yazılı öneri geçtikten sonra planlanabilir.

## Adımlar

### 1. Tez izleme komitesi, en geç 3. ayda

Öğrenci ve danışmanı, ilk kaydı izleyen üç ay içinde bir tez izleme komitesi belirler. Komite danışmandan, varsa eş danışmandan ve iki ek üyeden oluşur. Hem öğrenciyi hem de danışmanı destekler. Bu rolü, Lisansüstü Çalışmalar Fakültesi’nin tez izleme komitelerine yönelik iyi uygulamaları ve Üniversite Kataloğu’nun G.J.5 bölümü tanımlar.

### 2. Tez izleme komitesinin ön toplantısı, 5. ile 10. aylar arası

Danışman, tez izleme komitesi geri bildirim formunu doldurur ve ESE Lisansüstü Ofisi’ne sunar. Öğrenci toplantı formlarını komiteyi bilgiye ekleyerek ofise gönderir. Her üye formu e-postayı yanıtlayarak onaylar. Üyeler kendi yorumlarını da ekleyebilir. Bölümün bu adıma ilişkin belgeleri C ve C1 bölümlerinde yer alır. Bu bölümler tez izleme komitesinin ön toplantısını ve tüm ESE doktora öğrencileri için zorunlu olan tez izleme komitesi toplantısını ele alır.

### 3. Dersler, en geç 12. ayda

Yüksek lisans derecesiyle kabul edilen öğrenciler bu derecenin üzerine 6 birim lisansüstü ders alır, bu da bir tam dersin eşdeğeridir. Lisans derecesiyle kabul edilen öğrenciler 18 birim, yani üç tam ders eşdeğeri alır. Derslerin en az yarısı bölümün programından gelir. Öğrencilerin derslerini danışmanlarıyla birlikte seçmeleri önerilir. Yüksek lisansı sırasında Engineering 601 ve Engineering 603 derslerini almış olanların bunları yeniden alması gerekmez.

### 4. Yeterlik sınav komitesi, en geç 16. ayda

Yeterlik sınav komitesi (CEC), tez izleme komitesine iki sınav üyesi ekler. Birincisi iç üyedir. İkincisi iç veya dış üyedir. İkinci sınav üyesi bölümden gelebilir. Ancak tezin alanı dışında çalışıyor olması gerekir.

### 5. Yazılı tez önerisi, en geç 18. ayda

Danışman, yazılı tez önerisini ESE Lisansüstü Ofisi’ne gönderir. Ofis öneriyi değerlendirme formuyla birlikte CEC üyelerine iletir. Her üye, başkana ve ofise e-postayla yazılı bir değerlendirme gönderir. Her üye ayrıca araştırma taraması bölümü ve araştırma önerisi bölümü için geçti veya kaldı tavsiyesinde bulunur. Üyelerin, öneriyi aldıkları günden itibaren bir ay süresi vardır.

### 6. Çalışma alanı konuları, en geç 19. ayda

CEC, çalışma alanı (FoS) konularını ESE’nin çalışma alanı sözlü sınav konuları formuyla belirler. Form, bölümün [program kaynakları sayfasında](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) yer alır. Formun, planlanan sözlü sınav tarihinden en az üç ay önce ESE Lisansüstü Ofisi’ne ulaşması gerekir. Öğrenci ve komitesi formu istedikleri zaman doldurabilir. Konular normalde komite önerilen tezi kavradıktan sonra belirlenir. Form çoğu zaman yazılı öneriyle birlikte gönderilir.

### 7. Çalışma alanı ve tez önerisi birleşik sözlü sınavı, en geç 22. ayda yapılması önerilir

Danışman, yazılı öneri geçtikten sonra sınavı planlar. Önerilen tarihten en az üç hafta önce ESE Lisansüstü Ofisi’ne haber verir. Bu süre, ofise lojistiği düzenlemek ve tarafsız bir başkan bulmak için zaman tanır. Danışman ofise tarihi, saati ve CEC’nin bileşimini bildirir. Ofis bir salon ayırtır. Öğrencinin, danışmanın ve lisansüstü program direktörünün imzaladığı sözlü sınav bildirimini hazırlar. Ofis, yeterlik sözlü sınavı raporunu da hazırlar.

### 8. Yeterliğin onaylanması

ESE Lisansüstü Ofisi adaylığa kabul tavsiyesini hazırlar ve Lisansüstü Çalışmalar Fakültesi’ne gönderir. Öğrenci böylece doktora adayı olur.

## Takvim baskısı

CEC değerlendirmeleri bir aya kadar sürebilir. Çalışma alanı formunun sözlü sınavdan üç ay önce teslim edilmesi gerekir. Bu nedenle yazılı öneri için 18. ay ve sözlü sınav için 22. ay göründüğünden daha sıkışıktır. Öneriyi yazmaya 18. aydan çok önce başlayın.

## Kaynak

Bu takvim, Elektrik ve Yazılım Mühendisliği Bölümü’nün ENEL lisansüstü programı için geçerlidir. Bağlayıcı olan, Üniversite Kataloğu ve Lisansüstü Çalışmalar Fakültesi’nin yönetmelikleridir. Burada belirtilen bir tarihe güvenmeden önce bölümün [program kaynakları sayfasının](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) güncel sürümüne bakın.
