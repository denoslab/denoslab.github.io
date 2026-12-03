---
layout: post
lang: ar
permalink: /ar/blog/denos-lab-badges/
title: "شارات DENOS Lab"
seo_title: "نظام الشارات في DENOS Lab | DENOS Lab"
date: 2026-09-13
display_date: "13 سبتمبر 2026"
author: Steve Drew
categories: ["الحياة في المختبر"]
mermaid: true
summary: "يحمل كل عضو الآن صفًا من الأقراص الصغيرة بجانب اسمه، ويشير كل قرص إلى إنجاز تم فتحه، من التدريب إلى قبول ورقة بحثية. ويبيّن المخطط الترتيب الذي تصل به عادةً."
description: "نظام الشارات على موقع DENOS Lab، ومعنى كل شارة من الشارات السبع، وكيفية تجميعها حسب اللون، والترتيب الذي يحصل به الأعضاء عليها عادةً."
---
{% include badge-sprite.html %}
يحمل كل عضو في DENOS Lab صفًا من الأقراص الصغيرة بجانب اسمه، وكل قرص شارة لإنجاز فتحه العضو. تظهر الشارات في شبكة الفريق وفي صفحة الفريق وفي أعلى كل صفحة شخصية. مرّر المؤشر فوق أي شارة لقراءة اسمها.

## الشارات

{% include badge-legend.html %}

## مجموعات الألوان

يصنّف اللون الشارة بحسب نوع الإنجاز الذي تمثله. فالرمادي الأردوازي والأزرق والكحلي تمثل البرامج الدراسية، والزوج الذهبي يمثل الإنتاج البحثي، والأخضر والبنفسجي يمثلان الإسهام في المختبر وفي المجال العلمي. ومن يحمل شارات من المجموعات الثلاث كلها قد أنجز أكثر من مجرد الدراسة المنهجية.

## التسلسل المعتاد

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["الانضمام إلى DENOS Lab"])
    I["&lt;b&gt;تم فتح برنامج التدريب&lt;/b&gt;&lt;br/&gt;&lt;i&gt;انضم إلى المختبر متدرّبًا&lt;/i&gt;"]
    M["&lt;b&gt;تم فتح برنامج الماجستير&lt;/b&gt;&lt;br/&gt;&lt;i&gt;التحق ببرنامج الماجستير&lt;/i&gt;"]
    P["&lt;b&gt;تم فتح برنامج الدكتوراه&lt;/b&gt;&lt;br/&gt;&lt;i&gt;التحق ببرنامج الدكتوراه&lt;/i&gt;"]
    SUB["&lt;b&gt;تم فتح تقديم الأوراق&lt;/b&gt;&lt;br/&gt;&lt;i&gt;قدّم ورقة بحثية إلى مؤتمر أو مجلة&lt;/i&gt;"]
    ACC["&lt;b&gt;تم فتح قبول الأوراق&lt;/b&gt;&lt;br/&gt;&lt;i&gt;قُبلت له ورقة بحثية&lt;/i&gt;"]
    TCH["&lt;b&gt;تم فتح التدريس&lt;/b&gt;&lt;br/&gt;&lt;i&gt;درّس مقررًا أو ساعد في تدريسه&lt;/i&gt;"]
    SRV["&lt;b&gt;تم فتح الخدمة الأكاديمية&lt;/b&gt;&lt;br/&gt;&lt;i&gt;حكّم أبحاثًا لمؤتمر أو مجلة أو أسهم في تنظيمه&lt;/i&gt;"]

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
<figcaption>الترتيب الذي تصل به الشارات عادةً. وتخص الأسهم المتقطعة الأعضاء الذين ينضمون مباشرة إلى برنامج للحصول على درجة علمية.</figcaption>
</figure>

يبدأ معظم الأعضاء من إحدى شارات البرامج الثلاث. فمن ينضم لفصل صيفي يبدأ من شارة «تم فتح برنامج التدريب»، ومن يأتي للحصول على درجة علمية يبدأ من موضع أبعد على امتداد سهم متقطع. ولا تقتصر الأوراق البحثية على مستوى برنامج بعينه، ففي المختبر متدرّبون قُبلت لهم أوراق بحثية. أما التدريس والخدمة الأكاديمية فيأتيان عادةً خلال مرحلة الدكتوراه.

## شارات الالتحاق

تحمل شارات البرامج عبارة «تم فتح البرنامج» لأنها تشير إلى الالتحاق. فطالب الدكتوراه يحمل شارة «تم فتح برنامج الدكتوراه» منذ يوم تسجيله. أما إتمام الدرجة فأمر منفصل لا تتتبعه الشارة.

## منح الشارات

الشارة مدخل واحد في ملف العضو على الموقع.

    badges: [intern, paper-accepted]

يُنتج هذا السطر أربعة أقراص. فالقبول يستلزم التقديم، ولذلك لا حاجة إلى إدراج شارة «تم فتح تقديم الأوراق» أبدًا. وتوجد التعريفات في ملف بيانات واحد يحفظ اسم كل شارة ولونيها وأيقونتها. وتحتاج الشارة الجديدة إلى مدخل واحد هناك وأيقونة واحدة في مجموعة الأيقونات.

تُمنح معظم الشارات استنادًا إلى معلومات يحتفظ بها الموقع أصلًا. فدور العضو يحدد شارة البرنامج، والأوراق المدرجة في صفحته الشخصية تحدد شارة «تم فتح قبول الأوراق».

## منح شارتي التدريس والخدمة الأكاديمية

التدريس والخدمة الأكاديمية هما الشارتان اللتان لا يستطيع الموقع استنتاجهما بنفسه، إذ لا يسجّل أحد من درّس مقررًا أو حكّم أوراقًا لمؤتمر أو مجلة. ولذلك تُمنح كل منهما يدويًا. وعلى أعضاء المختبر الذين قاموا بأي منهما أن يخبرونا بذلك لتُضاف الشارة.
