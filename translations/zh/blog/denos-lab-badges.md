---
layout: post
lang: zh
permalink: /zh/blog/denos-lab-badges/
title: DENOS Lab 徽章
seo_title: DENOS Lab 徽章体系 | DENOS Lab
date: 2026-09-13
display_date: 2026年9月13日
author: Steve Drew
categories: [实验室生活]
mermaid: true
summary: 现在每位成员的名字旁都有一排小圆章。每枚圆章代表一项已解锁的成就，从实习到论文录用。下图展示了它们通常出现的先后顺序。
description: DENOS Lab 网站上的徽章体系，介绍七枚徽章各自的含义、按颜色划分的分组，以及成员通常获得它们的先后顺序。
---
{% include badge-sprite.html %}
每位 DENOS Lab 成员的名字旁都有一排小圆章，每一枚都是一项已解锁成就的徽章。徽章会出现在团队网格、团队页面以及每份个人主页的顶部，把鼠标悬停在徽章上即可看到它的名称。

## 徽章一览

{% include badge-legend.html %}

## 颜色分组

颜色按成就的类别为徽章归类。石板灰、蓝色和藏青代表各个学位项目，一对金色代表科研产出，绿色和紫色代表对实验室和学术界的贡献。同时拥有三组徽章的人，所做的早已不止课程学习。

## 常见的解锁顺序

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["加入 DENOS Lab"])
    I["&lt;b&gt;实习项目已解锁&lt;/b&gt;&lt;br/&gt;&lt;i&gt;以实习生身份加入&lt;/i&gt;"]
    M["&lt;b&gt;硕士项目已解锁&lt;/b&gt;&lt;br/&gt;&lt;i&gt;注册硕士项目&lt;/i&gt;"]
    P["&lt;b&gt;博士项目已解锁&lt;/b&gt;&lt;br/&gt;&lt;i&gt;注册博士项目&lt;/i&gt;"]
    SUB["&lt;b&gt;论文投稿已解锁&lt;/b&gt;&lt;br/&gt;&lt;i&gt;向会议或期刊投出一篇论文&lt;/i&gt;"]
    ACC["&lt;b&gt;论文录用已解锁&lt;/b&gt;&lt;br/&gt;&lt;i&gt;有一篇论文被录用&lt;/i&gt;"]
    TCH["&lt;b&gt;教学已解锁&lt;/b&gt;&lt;br/&gt;&lt;i&gt;讲授或协助讲授一门课程&lt;/i&gt;"]
    SRV["&lt;b&gt;学术服务已解锁&lt;/b&gt;&lt;br/&gt;&lt;i&gt;为会议或期刊审稿或参与组织&lt;/i&gt;"]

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
<figcaption>徽章通常出现的先后顺序。虚线箭头代表直接以学位项目身份加入的成员。</figcaption>
</figure>

大多数成员从三枚项目徽章之一起步。暑期加入的成员从实习起步，为攻读学位而来的成员则沿着虚线箭头从更靠后的位置起步。论文不受项目阶段的限制，实验室里就有论文已被录用的实习生。教学和学术服务通常在博士阶段解锁。

## 注册类徽章

项目徽章写的是“项目已解锁”，因为它们标记的是注册入学。博士研究生从注册那天起就拥有“博士项目已解锁”徽章。完成学位是另一回事，徽章并不追踪这一点。

## 徽章的授予

一枚徽章就是成员网站档案中的一个条目。

    badges: [intern, paper-accepted]

这一行会渲染出四枚圆章。录用意味着投稿，所以投稿徽章无需单独列出。所有徽章的定义都放在同一个数据文件中，记录每枚徽章的名称、两种颜色和图标。新增一枚徽章只需在其中添加一个条目，并在图标集中添加一个图标。

大多数徽章都依据网站上已有的信息授予。成员的身份决定项目徽章，个人主页上列出的论文决定论文录用徽章。

## 教学与学术服务徽章

教学和学术服务是网站无法自行判断的两枚徽章，因为没有任何地方记录谁讲过课、谁为会议或期刊审过稿。这两枚徽章都由人工授予。做过其中任何一项的实验室成员请告诉我们，我们会为你加上徽章。
