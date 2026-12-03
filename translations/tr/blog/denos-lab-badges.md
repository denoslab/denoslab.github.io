---
layout: post
lang: tr
permalink: /tr/blog/denos-lab-badges/
title: "DENOS Lab rozetleri"
seo_title: "DENOS Lab rozet sistemi | DENOS Lab"
date: 2026-09-13
display_date: "13 Eylül 2026"
author: Steve Drew
categories: [Laboratuvar yaşamı]
mermaid: true
summary: "Artık her üyenin adının yanında bir dizi küçük disk yer alıyor. Her disk, stajdan kabul edilmiş bir makaleye kadar kilidi açılmış bir aşamayı gösteriyor. Şema, rozetlerin genellikle hangi sırayla geldiğini gösteriyor."
description: "DENOS Lab sitesindeki rozet sistemi, yedi rozetin her birinin anlamı, renklere göre nasıl gruplandıkları ve üyelerin bunları genellikle hangi sırayla kazandığı."
---
{% include badge-sprite.html %}
DENOS Lab’in her üyesinin adının yanında bir dizi küçük disk yer alır. Her disk, üyenin kilidini açtığı bir aşamayı gösteren bir rozettir. Rozetler ana sayfadaki ekip bölümünde, ekip sayfasında ve her profilin en üstünde görünür. Adını okumak için birinin üzerine gelin.

## Rozetler

{% include badge-legend.html %}

## Renk grupları

Renk, bir rozeti temsil ettiği başarının türüne göre sınıflandırır. Arduvaz grisi, mavi ve lacivert eğitim programlarını gösterir. Altın rengi ikili araştırma çıktısını gösterir. Yeşil ve mor, laboratuvara ve alana yapılan katkıyı gösterir. Üç grubun hepsinden rozeti olan biri ders almaktan çok daha fazlasını yapmış demektir.

## Olağan ilerleyiş

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["DENOS Lab’e katılım"])
    I["&lt;b&gt;Staj Programı Kilidi Açıldı&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Laboratuvara stajla katıldı&lt;/i&gt;"]
    M["&lt;b&gt;Yüksek Lisans Programı Kilidi Açıldı&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Yüksek lisans programına kaydoldu&lt;/i&gt;"]
    P["&lt;b&gt;Doktora Programı Kilidi Açıldı&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Doktora programına kaydoldu&lt;/i&gt;"]
    SUB["&lt;b&gt;Makale Gönderimi Kilidi Açıldı&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Bir konferansa veya dergiye makale gönderdi&lt;/i&gt;"]
    ACC["&lt;b&gt;Makale Kabulü Kilidi Açıldı&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Bir makalesi kabul edildi&lt;/i&gt;"]
    TCH["&lt;b&gt;Öğretim Kilidi Açıldı&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Bir ders verdi veya derste asistanlık yaptı&lt;/i&gt;"]
    SRV["&lt;b&gt;Akademik Hizmet Kilidi Açıldı&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Hakemlik yaptı veya bir konferansın düzenlenmesine katkı verdi&lt;/i&gt;"]

    START --> I
    START -.-> M
    START -.-> P
    I --> M
    M --> P
    I --> SUB
    M --> SUB
    P --> SUB
    SUB --> ACC
    P --> TCH
    P --> SRV

    classDef program fill:#eef2f8,stroke:#24538f,stroke-width:1.5px,color:#122c58
    classDef research fill:#fdf6da,stroke:#a8820a,stroke-width:1.5px,color:#4f3d07
    classDef teaching fill:#edf8f1,stroke:#2b7d52,stroke-width:1.5px,color:#1d5638
    classDef service fill:#f3eefb,stroke:#5c3f9e,stroke-width:1.5px,color:#3c2a68
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class I,M,P program
    class SUB,ACC research
    class TCH teaching
    class SRV service
    class START terminus
</pre>
<figcaption>Rozetlerin genellikle geldiği sıra. Kesikli oklar, doğrudan bir eğitim programına başlayan üyeler içindir.</figcaption>
</figure>

Üyelerin çoğu üç program rozetinden biriyle başlar. Bir yazlığına gelen kişi stajla başlar. Bir derece için gelen kişi kesikli oku izleyerek daha aşağıdan başlar. Makaleler belirli bir program düzeyine özgü değildir, laboratuvarda makalesi kabul edilmiş stajyerler de vardır. Öğretim ve akademik hizmet genellikle doktora sırasında gelir.

## Kayıt rozetleri

Program rozetlerinde “Program Kilidi Açıldı” yazar, çünkü bunlar programa kaydı gösterir. Bir doktora öğrencisi, kaydolduğu günden itibaren Doktora Programı Kilidi Açıldı rozetini taşır. Mezuniyet bambaşka bir konudur ve rozet bunu hesaba katmaz.

## Rozetlerin verilmesi

Bir rozet, üyenin sitedeki kaydında yer alan bir girdiye karşılık gelir.

    badges: [intern, paper-accepted]

Bu satır dört disk gösterir. Kabul gönderimi de içerir, bu yüzden gönderim rozetinin ayrıca yazılması hiç gerekmez. Tanımlar tek bir veri dosyasında durur. Bu dosya her etiketi, iki rengini ve simgesini içerir. Yeni bir rozet için bu dosyaya bir girdi ve simge kümesine bir simge eklemek yeterlidir.

Rozetlerin çoğu sitenin zaten sahip olduğu bilgilerden doğar. Bir üyenin rolü program rozetini belirler. Profilde listelenen yayınlar makale kabulü rozetini belirler.

## Öğretim ve akademik hizmet rozetlerinin verilmesi

Öğretim ve akademik hizmet, sitenin kendi başına çıkaramadığı iki rozettir. Kimin ders verdiğini ya da bir konferans veya dergi için hakemlik yaptığını kimse kayıt altına almıyor. Bu yüzden her biri elle verilir. Bunlardan birini yapmış olan laboratuvar üyeleri haber verirse rozet eklenir.
