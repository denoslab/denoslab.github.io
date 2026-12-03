---
layout: post
lang: tr
permalink: /tr/blog/phd-thesis-defense-checklist/
title: "Doktora tez savunması kontrol listesi"
seo_title: "Sözlü tez sınavından önce ve sonra yapılacaklar | DENOS Lab"
date: 2026-09-10
display_date: "10 Eylül 2026"
author: Steve Drew
categories: [Lisansüstü eğitim, Doktora aşamaları]
mermaid: true
summary: "Sözlü tez sınavına bağlı, sınav tarihinden önce ve sonra yapılacak işler. Bazıları tarihe bağlıdır. Şema her birini sınav tarihine göre konumlandırır."
description: "Calgary Üniversitesi ENEL lisansüstü programındaki bir doktora öğrencisinin sözlü tez sınavından önce ve sonra yapması gerekenler, her iş sınav tarihine göre konumlandırılmış olarak."
---
Sözlü tez sınavınız, tarihten önce ve sonra tamamlanması gereken işlerle birlikte gelir. Bazıları tarihe bağlıdır. Daha önce tamamladıklarınızı atlayın. Aşağıdaki şema her işi sınav tarihine göre konumlandırır.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Sınav tarihi kesinleşti"])
    N1["&lt;b&gt;Hemen&lt;/b&gt;&lt;br/&gt;Student Centre üzerinden mezuniyet başvurusu yapın&lt;br/&gt;Öğrenci bilgi formunu ofise gönderin"]
    N2["&lt;b&gt;Sınav tarihinden önce&lt;/b&gt;&lt;br/&gt;İkinci araştırma seminerini verin&lt;br/&gt;Tezi tez yönergelerine göre denetleyin"]
    N3["&lt;b&gt;3 hafta önce&lt;/b&gt;&lt;br/&gt;Tezi her jüri üyesine e-postayla gönderin&lt;br/&gt;ESE Lisansüstü Ofisi’ni bilgiye ekleyin"]
    N4["&lt;b&gt;1 gün önce&lt;/b&gt;&lt;br/&gt;Slaytları her jüri üyesine e-postayla gönderin"]
    HY["Hibrit sınav&lt;br/&gt;&lt;i&gt;Sunum başlamadan önce uzaktan bağlantıyı kurun&lt;/i&gt;"]
    EXAM(["&lt;b&gt;Sözlü sınav&lt;/b&gt;&lt;br/&gt;15 dakikalık sunum"])
    A1["&lt;b&gt;Düzeltmeler&lt;/b&gt;&lt;br/&gt;FGS tez teslim yönergelerini okuyun&lt;br/&gt;Jürinin istediği düzeltmeleri yapın"]
    A2["&lt;b&gt;İmzalar&lt;/b&gt;&lt;br/&gt;Sınav jürisinin tez onayı&lt;br/&gt;Danışmanın tamamlama bildirimi&lt;br/&gt;Gerekiyorsa tez erişim erteleme formu"]
    A3["&lt;b&gt;Ofis onayı&lt;/b&gt;&lt;br/&gt;İmzalı belgeler ESE Lisansüstü Ofisi’ne gider&lt;br/&gt;Ofis program direktörünün imzasını alır ve belgeleri geri gönderir"]
    A4["&lt;b&gt;Tez teslimi&lt;/b&gt;&lt;br/&gt;FGS yönergelerini izleyin"]
    A5["&lt;b&gt;Masa ve anahtarlar&lt;/b&gt;&lt;br/&gt;Çalışma alanınızı boşaltın ve anahtarlarınızın iadesini ayarlayın"]
    DONE(["Dosya kapandı"])

    START --> N1 --> N2 --> N3 --> N4 --> EXAM
    HY -.-> EXAM
    EXAM --> A1 --> A2 --> A3 --> A4 --> A5 --> DONE

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class N1,N2,N3,N4,A1,A2,A3,A4,A5 milestone
    class HY support
    class START,EXAM,DONE terminus
</pre>
<figcaption>Sözlü tez sınavına bağlı işler, yapılmaları gereken zamana göre sıralanmış olarak.</figcaption>
</figure>

## Sınavdan önce yapılacaklar

### Mezuniyet başvurusu

Mezuniyet başvurunuzu Student Centre üzerinden hemen yapın. Portal her zaman açık değildir. Student Centre’ı takip edin ve yeniden açılır açılmaz başvurun.

### Lisansüstü öğrenci bilgi formu

Lisansüstü öğrenci bilgi formunu doldurun ve gecikmeden ESE Lisansüstü Ofisi’ne gönderin.

### Araştırma semineri

Henüz vermediyseniz ikinci araştırma seminerinizi sınav tarihinden önce verin. Semineri seminer yönergelerine uygun olarak planlayın.

### Tezin biçimlendirilmesi

Tezinizi tez yönergelerine göre denetleyin.

### Tezin dağıtımı

Tezinizi sınav tarihinden üç hafta önce her jüri üyesine e-postayla gönderin. ESE Lisansüstü Ofisi’ni bilgiye ekleyin.

### Sunum slaytları

Slaytlarınızı sınavdan bir gün önce her jüri üyesine e-postayla gönderin.

### Sınav günü

Sunum 15 dakika sürer. Hibrit bir sınavda, uzaktan katılan jüri üyeleriyle bağlantıyı kurmak için yeterince erken gelin.

## Sınavdan sonra yapılacaklar

### Teslim formları

Lisansüstü Çalışmalar Fakültesi’nin (FGS) tez teslim yönergelerini okuyun. Yönergeler, hazırlamanız ya da danışmanınızdan almanız gereken formları sıralar.

### İmzalı belgeler

Jürinin istediği düzeltmeleri yapın. Ardından imzaları ayarlamak için danışmanınızla iletişime geçin. Sınav jürisi tez onayını imzalar. Danışmanınız tamamlama bildirimini doldurur ve imzalar. Bazı durumlarda tez erişim erteleme formu da gerekir. Bu formda seçtiğiniz seçeneğe karşılık gelen destekleyici belgeyi ekleyin.

### Ofis onayı

İmzalı belgeleri ESE Lisansüstü Ofisi’ne gönderin. Ofis, lisansüstü program direktörünün imzasını alır ve belgeleri size geri gönderir.

### Tez teslimi

Tezinizi teslim etmek için FGS yönergelerini izleyin.

### Masa ve anahtarlar

Tezinizi FGS’ye teslim ettikten sonra size ayrılan masayı ya da çalışma alanını boşaltın. Anahtarlarınızın iadesini ve dosyanızın kapatılmasını ayarlamak için bölüm sekreterliğiyle iletişime geçin.

## Kaynak

Bu kontrol listesi, Elektrik ve Yazılım Mühendisliği Bölümü’nün ENEL lisansüstü programı için geçerlidir. Tez teslimi Lisansüstü Çalışmalar Fakültesi’nin kurallarına tabidir. Burada belirtilen bir adıma güvenmeden önce bölümün [program kaynakları sayfasına](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) ve FGS yönergelerinin güncel sürümüne bakın.
