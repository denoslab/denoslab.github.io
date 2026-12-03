---
layout: post
lang: ja
permalink: /ja/blog/phd-thesis-defense-checklist/
title: "博士論文審査のチェックリスト"
seo_title: "学位論文口頭試験の前後に行うこと | DENOS Lab"
date: 2026-09-10
display_date: "2026年9月10日"
author: Steve Drew
categories: [大学院教育, 博士課程の節目]
mermaid: true
summary: "学位論文の口頭試験には、試験日の前後に行うべき作業があります。その中には期限が厳しいものもあります。図では、それぞれの作業を試験日との関係で示しています。"
description: "カルガリー大学 ENEL 大学院プログラムの博士課程学生が、学位論文の口頭試験の前後に行うべき作業を、試験日との関係とともに一つずつ示します。"
---
学位論文の口頭試験には、試験日の前後に行うべき作業があり、その中には期限が厳しいものもあります。既に済ませた作業は飛ばしてかまいません。下の図では、それぞれの作業を試験日との関係で示しています。

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["試験日の確定"])
    N1["&lt;b&gt;すぐに&lt;/b&gt;&lt;br/&gt;Student Centre で卒業を申請する&lt;br/&gt;大学院生情報シートを事務室に送る"]
    N2["&lt;b&gt;試験日の前に&lt;/b&gt;&lt;br/&gt;2 回目の研究セミナー発表を済ませる&lt;br/&gt;論文を学位論文ガイドラインと照合する"]
    N3["&lt;b&gt;3 週間前&lt;/b&gt;&lt;br/&gt;論文を各審査員にメールで送る&lt;br/&gt;学科の大学院事務室を CC に入れる"]
    N4["&lt;b&gt;1 日前&lt;/b&gt;&lt;br/&gt;スライドを各審査員にメールで送る"]
    HY["ハイブリッド形式の試験&lt;br/&gt;&lt;i&gt;発表開始前にリモート接続を準備する&lt;/i&gt;"]
    EXAM(["&lt;b&gt;口頭試験&lt;/b&gt;&lt;br/&gt;15 分間の発表"])
    A1["&lt;b&gt;修正&lt;/b&gt;&lt;br/&gt;FGS の学位論文提出手順を確認する&lt;br/&gt;委員会から求められた修正を行う"]
    A2["&lt;b&gt;署名&lt;/b&gt;&lt;br/&gt;審査委員会による学位論文承認書&lt;br/&gt;指導教員による修了通知書&lt;br/&gt;該当する場合は学位論文公開保留フォーム"]
    A3["&lt;b&gt;事務室の承認&lt;/b&gt;&lt;br/&gt;署名済みの書類を学科の大学院事務室へ&lt;br/&gt;GPD の署名を得て返却される"]
    A4["&lt;b&gt;学位論文の提出&lt;/b&gt;&lt;br/&gt;FGS の手順に従う"]
    A5["&lt;b&gt;机と鍵&lt;/b&gt;&lt;br/&gt;席を片付け、鍵の返却を手配する"]
    DONE(["手続きの完了"])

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
<figcaption>学位論文の口頭試験に関わる作業を、期限の順に並べたものです。</figcaption>
</figure>

## 試験前に行うこと

### 卒業の申請

Student Centre からすぐに卒業を申請してください。申請窓口は常に開いているわけではありません。Student Centre をこまめに確認し、再び開いたらすぐに申請してください。

### 大学院生情報シート

Graduate Student Info Sheet に記入し、すぐに学科の大学院事務室に送ってください。

### 研究セミナー

2 回目の研究セミナー発表がまだの場合は、試験日までに済ませてください。日程はセミナーのガイドラインに従って組んでください。

### 学位論文の書式

学位論文を学位論文ガイドラインと照らし合わせて確認してください。

### 学位論文の送付

試験日の 3 週間前に、学位論文を各審査員にメールで送ってください。学科の大学院事務室も CC に入れてください。

### 発表スライド

試験の前日に、スライドを各審査員にメールで送ってください。

### 試験当日

発表は 15 分間です。ハイブリッド形式の試験の場合は、リモートで参加する審査員との接続を準備できるよう、早めに到着してください。

## 試験後に行うこと

### 提出用のフォーム

FGS の学位論文提出手順を確認してください。そこには、自分で準備するフォームや指導教員から受け取るフォームが記載されています。

### 署名済みの書類

委員会から求められた修正を行い、その後指導教員に連絡して署名の手配をしてください。審査委員会は学位論文承認書に署名し、指導教員は修了通知書に記入して署名します。場合によっては学位論文公開保留フォームが必要になります。そのフォームで選んだ選択肢に応じた裏付け書類を添付してください。

### 事務室の承認

署名済みの書類を学科の大学院事務室に送ってください。事務室が大学院プログラム長の署名を得て、書類を返却します。

### 学位論文の提出

FGS の手順に従って学位論文の提出を完了してください。

### 机と鍵

FGS に学位論文を提出した後は、割り当てられた机やオフィスを片付けてください。学科事務室に連絡し、鍵の返却と記録の整理を手配してください。

## 出典

このチェックリストは、電気・ソフトウェア工学科の ENEL 大学院プログラムを対象としています。学位論文の提出には大学院研究科の規則が適用されます。ここに記載された手順に基づいて行動する前に、学科の最新の[プログラム資料ページ](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)と FGS の最新の手順を確認してください。
