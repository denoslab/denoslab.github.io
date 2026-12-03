---
layout: post
lang: zh-hk
permalink: /zh-hk/blog/phd-thesis-defense-checklist/
title: 博士論文答辯清單
seo_title: 論文口試前後的各項任務 | DENOS Lab
date: 2026-09-10
display_date: 2026年9月10日
author: Steve Drew
categories: [研究生培養, 博士培養節點]
mermaid: true
summary: 論文口試前後都有一系列任務，其中一些對時間要求嚴格。下圖把每項任務對應到口試日期上。
description: 卡加利大學 ENEL 研究生項目的博士研究生在論文口試前後需要完成的各項任務，並逐一對應到口試日期。
---
論文口試的前後都有一系列任務，其中一些對時間要求嚴格。已經完成的任務可以跳過。下面的流程圖把每項任務對應到口試日期上。

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["口試日期確定"])
    N1["&lt;b&gt;立即辦理&lt;/b&gt;&lt;br/&gt;在 Student Centre 申請畢業&lt;br/&gt;將研究生資料表發送給辦公室"]
    N2["&lt;b&gt;口試日期之前&lt;/b&gt;&lt;br/&gt;完成第二次研究研討報告&lt;br/&gt;對照論文格式指南檢查論文"]
    N3["&lt;b&gt;提前 3 週&lt;/b&gt;&lt;br/&gt;將論文通過電郵發給每位考官&lt;br/&gt;並抄送系研究生辦公室"]
    N4["&lt;b&gt;提前 1 天&lt;/b&gt;&lt;br/&gt;將投影片通過電郵發給每位考官"]
    HY["網上線下混合口試&lt;br/&gt;&lt;i&gt;在報告開始前測試好遠程連接&lt;/i&gt;"]
    EXAM(["&lt;b&gt;口試&lt;/b&gt;&lt;br/&gt;15 分鐘報告"])
    A1["&lt;b&gt;修改&lt;/b&gt;&lt;br/&gt;閱讀 FGS 論文提交說明&lt;br/&gt;按委員會要求修改論文"]
    A2["&lt;b&gt;簽字&lt;/b&gt;&lt;br/&gt;答辯委員會簽署論文批准書&lt;br/&gt;導師簽署完成通知書&lt;br/&gt;如適用，填寫論文延遲公開表"]
    A3["&lt;b&gt;辦公室審批&lt;/b&gt;&lt;br/&gt;簽好的文件交至系研究生辦公室&lt;br/&gt;由其取得 GPD 簽字後返還"]
    A4["&lt;b&gt;提交論文&lt;/b&gt;&lt;br/&gt;按照 FGS 的說明操作"]
    A5["&lt;b&gt;工作間與鑰匙&lt;/b&gt;&lt;br/&gt;清理工作間並安排歸還鑰匙"]
    DONE(["檔案清結"])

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
<figcaption>論文口試相關的各項任務，按截止時間排列。</figcaption>
</figure>

## 口試之前的任務

### 申請畢業

請立即通過 Student Centre 申請畢業。該系統並非一直開放，請留意 Student Centre，一旦重新開放就儘快申請。

### 研究生資料表

請填寫 Graduate Student Info Sheet，並立即發送至系研究生辦公室。

### 研究研討報告

如果還未完成第二次研究研討報告，請在口試日期之前完成，並按照研討報告的相關指南安排時間。

### 論文格式

請對照論文格式指南檢查你的論文。

### 分發論文

請在口試日期前三週將論文通過電郵發給每位考官，並抄送系研究生辦公室。

### 報告投影片

請在口試前一天將投影片通過電郵發給每位考官。

### 口試當天

報告時長為 15 分鐘。如果是網上線下混合口試，請提前到場，與遠程參加的考官測試好連接。

## 口試之後的任務

### 提交所需表格

請閱讀 FGS 的論文提交說明，其中列出了需要準備或向導師索取的各項表格。

### 簽字文件

先按委員會的要求完成修改，再聯絡導師安排簽字。答辯委員會簽署論文批准書，導師填寫並簽署完成通知書。部分情況下還需要填寫論文延遲公開表，並為你在表上選擇的選項附上相應的證明材料。

### 辦公室審批

將簽好的文件發送至系研究生辦公室，辦公室會取得研究生項目主任的簽字，再將文件返還給你。

### 提交論文

按照 FGS 的說明完成論文提交。

### 工作間與鑰匙

向 FGS 提交論文之後，請清理分配給你的工作間或辦公室。聯絡系辦公室，安排歸還鑰匙並辦理檔案清結。

## 資料來源

本清單適用於電氣與軟件工程系的 ENEL 研究生項目，論文提交以研究生院的規定為準。在依據本文中的任何步驟行事之前，請先查看系裏最新的[項目資源頁面](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)以及 FGS 的最新說明。
