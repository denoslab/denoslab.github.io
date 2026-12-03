---
layout: post
lang: ja
permalink: /ja/blog/denos-lab-badges/
title: "DENOS Lab のバッジ"
seo_title: "DENOS Lab のバッジ制度 | DENOS Lab"
date: 2026-09-13
display_date: "2026年9月13日"
author: Steve Drew
categories: [研究室生活]
mermaid: true
summary: "メンバー全員の名前の横に、小さな円形のバッジが並ぶようになりました。それぞれのバッジは、インターンシップから論文の採録まで、解放された実績を表しています。図は、バッジが通常どの順番で増えていくかを示しています。"
description: "DENOS Lab のウェブサイトに導入されたバッジ制度について、七つのバッジそれぞれの意味、色によるグループ分け、メンバーが通常バッジを獲得していく順番を紹介します。"
---
{% include badge-sprite.html %}
DENOS Lab のメンバーは全員、名前の横に小さな円形のバッジを並べています。一つ一つのバッジは、そのメンバーが解放した実績を表します。バッジはチームのグリッド、チームページ、そして各プロフィールの冒頭に表示され、カーソルを合わせると名前を確認できます。

## バッジ一覧

{% include badge-legend.html %}

## 色によるグループ

色は、バッジをその背後にある実績の種類で分類しています。スレート、ブルー、ネイビーは学位プログラムを、ゴールドの二つは研究成果を、グリーンとバイオレットは研究室と学術分野への貢献を表します。三つのグループすべてのバッジを持つメンバーは、授業の履修にとどまらない活動をしてきたことになります。

## 一般的な獲得の流れ

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["DENOS Lab に参加"])
    I["&lt;b&gt;インターンプログラム解放&lt;/b&gt;&lt;br/&gt;&lt;i&gt;インターンとして参加した&lt;/i&gt;"]
    M["&lt;b&gt;修士課程解放&lt;/b&gt;&lt;br/&gt;&lt;i&gt;修士課程に入学した&lt;/i&gt;"]
    P["&lt;b&gt;博士課程解放&lt;/b&gt;&lt;br/&gt;&lt;i&gt;博士課程に入学した&lt;/i&gt;"]
    SUB["&lt;b&gt;論文投稿解放&lt;/b&gt;&lt;br/&gt;&lt;i&gt;論文を学会や論文誌に投稿した&lt;/i&gt;"]
    ACC["&lt;b&gt;論文採録解放&lt;/b&gt;&lt;br/&gt;&lt;i&gt;論文が採録された&lt;/i&gt;"]
    TCH["&lt;b&gt;教育解放&lt;/b&gt;&lt;br/&gt;&lt;i&gt;授業を担当または補助した&lt;/i&gt;"]
    SRV["&lt;b&gt;学術貢献解放&lt;/b&gt;&lt;br/&gt;&lt;i&gt;学会や論文誌の査読や運営に携わった&lt;/i&gt;"]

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
<figcaption>バッジが通常増えていく順番。破線の矢印は、最初から学位プログラムの学生として参加したメンバーを表します。</figcaption>
</figure>

ほとんどのメンバーは、三つのプログラムバッジのいずれかから始まります。夏の期間に参加したメンバーはインターンから、学位取得のために来たメンバーは破線の矢印に沿ってその先から始まります。論文はプログラムの段階に縛られるものではなく、研究室には論文が採録されたインターンもいます。教育と学術貢献のバッジは、通常は博士課程の間に解放されます。

## 入学を示すバッジ

プログラムバッジの名前に「解放」とあるのは、修了ではなく入学を示すものだからです。博士課程学生は、登録したその日から「博士課程解放」のバッジを持ちます。学位の修了はまた別のことで、バッジはそれを追跡しません。

## バッジの付与

バッジは、サイト上のメンバーのファイルにある一つの項目です。

    badges: [intern, paper-accepted]

この一行で四つのバッジが表示されます。採録は投稿を前提とするため、投稿のバッジを記載する必要はありません。定義は一つのデータファイルにまとめられており、各バッジの名前、二つの色、アイコンが記録されています。新しいバッジを追加するには、そこに項目を一つ、スプライトにアイコンを一つ加えるだけです。

ほとんどのバッジは、サイトが既に持っている情報に基づいて付与されます。メンバーの役割からプログラムバッジが、プロフィールに掲載された論文から論文採録のバッジが決まります。

## 教育と学術貢献のバッジ

教育と学術貢献は、サイトが自動では判断できない二つのバッジです。誰が授業を担当したか、誰が学会や論文誌の査読をしたかは、どこにも記録されていないからです。これらはいずれも手作業で付与します。どちらかの経験がある研究室のメンバーは知らせてください。バッジを追加します。
