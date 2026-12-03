---
layout: post
lang: zh
permalink: /zh/blog/phd-thesis-defense-checklist/
title: 博士论文答辩清单
seo_title: 论文口试前后的各项任务 | DENOS Lab
date: 2026-09-10
display_date: 2026年9月10日
author: Steve Drew
categories: [研究生培养, 博士培养节点]
mermaid: true
summary: 论文口试前后都有一系列任务，其中一些对时间要求严格。下图把每项任务对应到口试日期上。
description: 卡尔加里大学 ENEL 研究生项目的博士研究生在论文口试前后需要完成的各项任务，并逐一对应到口试日期。
---
论文口试的前后都有一系列任务，其中一些对时间要求严格。已经完成的任务可以跳过。下面的流程图把每项任务对应到口试日期上。

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["口试日期确定"])
    N1["&lt;b&gt;立即办理&lt;/b&gt;&lt;br/&gt;在 Student Centre 申请毕业&lt;br/&gt;将研究生信息表发送给办公室"]
    N2["&lt;b&gt;口试日期之前&lt;/b&gt;&lt;br/&gt;完成第二次研究研讨报告&lt;br/&gt;对照论文格式指南检查论文"]
    N3["&lt;b&gt;提前 3 周&lt;/b&gt;&lt;br/&gt;将论文通过邮件发给每位考官&lt;br/&gt;并抄送系研究生办公室"]
    N4["&lt;b&gt;提前 1 天&lt;/b&gt;&lt;br/&gt;将幻灯片通过邮件发给每位考官"]
    HY["线上线下混合口试&lt;br/&gt;&lt;i&gt;在报告开始前调试好远程连接&lt;/i&gt;"]
    EXAM(["&lt;b&gt;口试&lt;/b&gt;&lt;br/&gt;15 分钟报告"])
    A1["&lt;b&gt;修改&lt;/b&gt;&lt;br/&gt;阅读 FGS 论文提交说明&lt;br/&gt;按委员会要求修改论文"]
    A2["&lt;b&gt;签字&lt;/b&gt;&lt;br/&gt;答辩委员会签署论文批准书&lt;br/&gt;导师签署完成通知书&lt;br/&gt;如适用，填写论文延迟公开表"]
    A3["&lt;b&gt;办公室审批&lt;/b&gt;&lt;br/&gt;签好的文件交至系研究生办公室&lt;br/&gt;由其取得 GPD 签字后返还"]
    A4["&lt;b&gt;提交论文&lt;/b&gt;&lt;br/&gt;按照 FGS 的说明操作"]
    A5["&lt;b&gt;工位与钥匙&lt;/b&gt;&lt;br/&gt;清理工位并安排归还钥匙"]
    DONE(["档案清结"])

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
<figcaption>论文口试相关的各项任务，按截止时间排列。</figcaption>
</figure>

## 口试之前的任务

### 申请毕业

请立即通过 Student Centre 申请毕业。该系统并非一直开放，请留意 Student Centre，一旦重新开放就尽快申请。

### 研究生信息表

请填写 Graduate Student Info Sheet，并立即发送至系研究生办公室。

### 研究研讨报告

如果还未完成第二次研究研讨报告，请在口试日期之前完成，并按照研讨报告的相关指南安排时间。

### 论文格式

请对照论文格式指南检查你的论文。

### 分发论文

请在口试日期前三周将论文通过邮件发给每位考官，并抄送系研究生办公室。

### 报告幻灯片

请在口试前一天将幻灯片通过邮件发给每位考官。

### 口试当天

报告时长为 15 分钟。如果是线上线下混合口试，请提前到场，与远程参加的考官调试好连接。

## 口试之后的任务

### 提交所需表格

请阅读 FGS 的论文提交说明，其中列出了需要准备或向导师索取的各项表格。

### 签字文件

先按委员会的要求完成修改，再联系导师安排签字。答辩委员会签署论文批准书，导师填写并签署完成通知书。部分情况下还需要填写论文延迟公开表，并为你在表上选择的选项附上相应的证明材料。

### 办公室审批

将签好的文件发送至系研究生办公室，办公室会取得研究生项目主任的签字，再将文件返还给你。

### 提交论文

按照 FGS 的说明完成论文提交。

### 工位与钥匙

向 FGS 提交论文之后，请清理分配给你的工位或办公室。联系系办公室，安排归还钥匙并办理档案清结。

## 资料来源

本清单适用于电气与软件工程系的 ENEL 研究生项目，论文提交以研究生院的规定为准。在依据本文中的任何步骤行事之前，请先查看系里最新的[项目资源页面](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)以及 FGS 的最新说明。
