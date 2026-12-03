---
layout: post
lang: zh-hk
permalink: /zh-hk/blog/denos-lab-badges/
title: DENOS Lab 徽章
seo_title: DENOS Lab 徽章體系 | DENOS Lab
date: 2026-09-13
display_date: 2026年9月13日
author: Steve Drew
categories: [實驗室生活]
mermaid: true
summary: 現在每位成員的名字旁都有一排小圓章。每枚圓章代表一項已解鎖的成就，從實習到論文錄用。下圖展示了它們通常出現的先後順序。
description: DENOS Lab 網站上的徽章體系，介紹七枚徽章各自的含義、按顏色劃分的分組，以及成員通常獲得它們的先後順序。
---
{% include badge-sprite.html %}
每位 DENOS Lab 成員的名字旁都有一排小圓章，每一枚都是一項已解鎖成就的徽章。徽章會出現在團隊網格、團隊頁面以及每個個人網頁的頂部，把滑鼠懸停在徽章上即可看到它的名稱。

## 徽章一覽

{% include badge-legend.html %}

## 顏色分組

顏色按成就的類別為徽章歸類。石板灰、藍色和海軍藍代表各個學位項目，一對金色代表科研產出，綠色和紫色代表對實驗室和學術界的貢獻。同時擁有三組徽章的人，所做的早已不止課程學習。

## 常見的解鎖順序

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["加入 DENOS Lab"])
    I["&lt;b&gt;實習項目已解鎖&lt;/b&gt;&lt;br/&gt;&lt;i&gt;以實習生身份加入&lt;/i&gt;"]
    M["&lt;b&gt;碩士項目已解鎖&lt;/b&gt;&lt;br/&gt;&lt;i&gt;註冊碩士項目&lt;/i&gt;"]
    P["&lt;b&gt;博士項目已解鎖&lt;/b&gt;&lt;br/&gt;&lt;i&gt;註冊博士項目&lt;/i&gt;"]
    SUB["&lt;b&gt;論文投稿已解鎖&lt;/b&gt;&lt;br/&gt;&lt;i&gt;向會議或期刊投出一篇論文&lt;/i&gt;"]
    ACC["&lt;b&gt;論文錄用已解鎖&lt;/b&gt;&lt;br/&gt;&lt;i&gt;有一篇論文被錄用&lt;/i&gt;"]
    TCH["&lt;b&gt;教學已解鎖&lt;/b&gt;&lt;br/&gt;&lt;i&gt;講授或協助講授一門課程&lt;/i&gt;"]
    SRV["&lt;b&gt;學術服務已解鎖&lt;/b&gt;&lt;br/&gt;&lt;i&gt;為會議或期刊審稿或參與組織&lt;/i&gt;"]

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
<figcaption>徽章通常出現的先後順序。虛線箭頭代表直接以學位項目身份加入的成員。</figcaption>
</figure>

大多數成員從三枚項目徽章之一起步。暑期加入的成員從實習起步，為攻讀學位而來的成員則沿着虛線箭頭從更靠後的位置起步。論文不受項目階段的限制，實驗室裏就有論文已被錄用的實習生。教學和學術服務通常在博士階段解鎖。

## 註冊類徽章

項目徽章寫的是「項目已解鎖」，因為它們標記的是註冊入學。博士研究生從註冊那天起就擁有「博士項目已解鎖」徽章。完成學位是另一回事，徽章並不追蹤這一點。

## 徽章的授予

一枚徽章就是成員網站檔案中的一個條目。

    badges: [intern, paper-accepted]

這一行會渲染出四枚圓章。錄用意味着投稿，所以投稿徽章無需單獨列出。所有徽章的定義都放在同一個數據檔案中，記錄每枚徽章的名稱、兩種顏色和圖示。新增一枚徽章只需在其中添加一個條目，並在圖示集中添加一個圖示。

大多數徽章都依據網站上已有的資訊授予。成員的身份決定項目徽章，個人網頁上列出的論文決定論文錄用徽章。

## 教學與學術服務徽章

教學和學術服務是網站無法自行判斷的兩枚徽章，因為沒有任何地方記錄誰講過課、誰為會議或期刊審過稿。這兩枚徽章都由人工授予。做過其中任何一項的實驗室成員請告訴我們，我們會為你加上徽章。
