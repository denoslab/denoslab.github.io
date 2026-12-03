---
layout: post
lang: zh-hk
permalink: /zh-hk/blog/phd-candidacy-exam-process/
title: 博士資格考試流程
seo_title: 博士資格考試流程逐步詳解 | DENOS Lab
date: 2026-09-09
display_date: 2026年9月9日
author: Steve Drew
categories: [研究生培養, 博士培養節點]
mermaid: true
summary: 系裏以步驟與截止日期表格的形式公佈博士資格考試的時間線，本文的流程圖把它畫成一條路徑。每個截止日期都從首次註冊起按月計算。
description: 卡加利大學 ENEL 研究生項目的博士資格考試流程，以流程圖呈現每個節點及其從首次註冊起按月計算的截止日期。
---
電氣與軟件工程系的每位博士研究生在成為博士候選人之前，都要完成同樣的一系列節點。系裏以步驟與截止日期表格的形式公佈這些節點，下面的流程圖則把同樣的步驟畫成一條路徑。每個截止日期都從首次註冊起按月計算。

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["首次註冊&lt;br/&gt;第 0 個月"]) --> S1

    S1["&lt;b&gt;1. 組建指導委員會&lt;/b&gt;&lt;br/&gt;導師、另外兩名委員，&lt;br/&gt;如有聯合導師也一併加入&lt;br/&gt;&lt;i&gt;第 3 個月之前&lt;/i&gt;"]
    S2["&lt;b&gt;2. 初步指導委員會會議&lt;/b&gt;&lt;br/&gt;反饋表提交至系研究生辦公室，&lt;br/&gt;委員會通過回覆電郵確認&lt;br/&gt;&lt;i&gt;第 5 至 10 個月&lt;/i&gt;"]
    S3["&lt;b&gt;3. 完成課程學習&lt;/b&gt;&lt;br/&gt;碩士入學修 6 學分，本科入學修 18 學分，&lt;br/&gt;至少一半在本系修讀&lt;br/&gt;&lt;i&gt;第 12 個月之前&lt;/i&gt;"]
    S4["&lt;b&gt;4. 組建資格考試委員會&lt;/b&gt;&lt;br/&gt;指導委員會、一名校內考官&lt;br/&gt;以及一名校內或校外考官&lt;br/&gt;&lt;i&gt;第 16 個月之前&lt;/i&gt;"]
    S5["&lt;b&gt;5. 提交書面開題報告&lt;/b&gt;&lt;br/&gt;導師發送至系研究生辦公室，&lt;br/&gt;辦公室連同評估表轉發給 CEC&lt;br/&gt;&lt;i&gt;第 18 個月之前&lt;/i&gt;"]
    EVAL["每位 CEC 委員提交書面評估&lt;br/&gt;並就研究綜述與研究計劃&lt;br/&gt;給出通過或不通過的建議&lt;br/&gt;&lt;i&gt;收到開題報告後 1 個月內&lt;/i&gt;"]
    GATE{"書面開題報告&lt;br/&gt;是否通過？"}
    REDO["與指導委員會一起&lt;br/&gt;修改書面開題報告"]
    S6["&lt;b&gt;6. 確定專業領域考題&lt;/b&gt;&lt;br/&gt;口試考題表至少在口試前 3 個月&lt;br/&gt;提交至系研究生辦公室&lt;br/&gt;&lt;i&gt;第 19 個月之前，可與第 5 步同時進行&lt;/i&gt;"]
    S7["&lt;b&gt;7. 專業領域與&lt;br/&gt;開題報告聯合口試&lt;/b&gt;&lt;br/&gt;導師提前 3 週通知辦公室，&lt;br/&gt;辦公室預訂會議室並安排中立主席&lt;br/&gt;&lt;i&gt;建議在第 22 個月之前&lt;/i&gt;"]
    S8["&lt;b&gt;8. 批准成為候選人&lt;/b&gt;&lt;br/&gt;系研究生辦公室向研究生院提交&lt;br/&gt;候選人資格推薦書"]
    DONE(["博士候選人"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|通過| S7
    GATE -->|不通過| REDO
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
<figcaption>ENEL 研究生項目的博士資格考試時間線，每個截止日期都從首次註冊起按月計算。</figcaption>
</figure>

## 流程圖的結構

中間一列是必須遵循的先後順序，專業領域考題從側面分出。資格考試委員會一經組建就可以確定考題，考題表也常常與書面開題報告一併發出。只有書面開題報告通過之後，才能安排口試。

## 各個步驟

### 1. 指導委員會，第 3 個月之前

學生與導師在首次註冊後三個月內組建指導委員會。委員會由導師和另外兩名委員組成，如有聯合導師也一併加入。委員會為學生和導師提供支持。研究生院關於指導委員會的最佳實踐以及大學校曆 G.J.5 節對這一角色作了規定。

### 2. 初步指導委員會會議，第 5 至 10 個月

導師填寫指導委員會反饋表並提交至系研究生辦公室。學生將會議表格發送給辦公室，同時抄送委員會。每位委員通過回覆電郵確認表格內容，也可以附上自己的意見。這一步對應系裏文件的 C 節和 C1 節，內容涵蓋初步指導委員會會議以及電氣與軟件工程系所有博士研究生必須參加的指導委員會會議。

### 3. 課程學習，第 12 個月之前

持碩士學位入學的學生需在該學位之外修讀 6 個研究生學分，相當於一門全年課程。持學士學位入學的學生需修讀 18 個學分，相當於三門全年課程。至少一半課程須來自本系的項目。建議學生與導師一起選課。在碩士階段已修過 Engineering 601 和 Engineering 603 的學生無需重修。

### 4. 資格考試委員會，第 16 個月之前

資格考試委員會（CEC）在指導委員會的基礎上增加兩名考官。第一名為校內考官，第二名可以是校內或校外考官。第二名考官可以來自本系，但其研究方向必須在論文所屬領域之外。

### 5. 書面開題報告，第 18 個月之前

導師將書面開題報告發送至系研究生辦公室，辦公室再連同評估表轉發給 CEC 各位委員。每位委員通過電郵將書面評估發給主席和辦公室，並分別就研究綜述部分和研究計劃部分給出通過或不通過的建議。委員自收到開題報告之日起有一個月的評審時間。

### 6. 專業領域考題，第 19 個月之前

CEC 在 ESE Field of Studies Oral Exam Topics 表上確定專業領域（FoS）考題。該表可在系裏的[項目資源頁面](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)獲取，須在預計口試日期前至少三個月送達系研究生辦公室。學生和委員會可以隨時填寫。考題通常在委員會了解擬定的論文課題之後確定，考題表也常常與書面開題報告一併發出。

### 7. 專業領域與開題報告聯合口試，建議在第 22 個月之前

書面開題報告通過後，由導師安排口試。導師需在擬定日期前至少三週通知系研究生辦公室，以便辦公室安排各項事務並找到一位中立主席。導師將日期、時間和 CEC 成員名單發送給辦公室，辦公室負責預訂會議室，準備由學生、導師和研究生項目主任簽字的口試通知表，並準備資格口試報告。

### 8. 批准成為候選人

系研究生辦公室準備候選人資格推薦書並提交至研究生院，學生隨即成為博士候選人。

## 時間壓力

CEC 的評審最長需要一個月，專業領域考題表須在口試前三個月提交。書面開題報告定在第 18 個月、口試定在第 22 個月，實際比看上去緊得多。請在第 18 個月之前很早就開始撰寫開題報告。

## 資料來源

本時間線適用於電氣與軟件工程系的 ENEL 研究生項目，一切以大學校曆和研究生院的規定為準。在依據本文中的任何日期行事之前，請先查看系裏最新的[項目資源頁面](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)。
