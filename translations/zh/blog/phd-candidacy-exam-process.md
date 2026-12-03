---
layout: post
lang: zh
permalink: /zh/blog/phd-candidacy-exam-process/
title: 博士资格考试流程
seo_title: 博士资格考试流程逐步详解 | DENOS Lab
date: 2026-09-09
display_date: 2026年9月9日
author: Steve Drew
categories: [研究生培养, 博士培养节点]
mermaid: true
summary: 系里以步骤与截止日期表格的形式公布博士资格考试的时间线，本文的流程图把它画成一条路径。每个截止日期都从首次注册起按月计算。
description: 卡尔加里大学 ENEL 研究生项目的博士资格考试流程，以流程图呈现每个节点及其从首次注册起按月计算的截止日期。
---
电气与软件工程系的每位博士研究生在成为博士候选人之前，都要完成同样的一系列节点。系里以步骤与截止日期表格的形式公布这些节点，下面的流程图则把同样的步骤画成一条路径。每个截止日期都从首次注册起按月计算。

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["首次注册&lt;br/&gt;第 0 个月"]) --> S1

    S1["&lt;b&gt;1. 组建指导委员会&lt;/b&gt;&lt;br/&gt;导师、另外两名委员，&lt;br/&gt;如有联合导师也一并加入&lt;br/&gt;&lt;i&gt;第 3 个月之前&lt;/i&gt;"]
    S2["&lt;b&gt;2. 初步指导委员会会议&lt;/b&gt;&lt;br/&gt;反馈表提交至系研究生办公室，&lt;br/&gt;委员会通过回复邮件确认&lt;br/&gt;&lt;i&gt;第 5 至 10 个月&lt;/i&gt;"]
    S3["&lt;b&gt;3. 完成课程学习&lt;/b&gt;&lt;br/&gt;硕士入学修 6 学分，本科入学修 18 学分，&lt;br/&gt;至少一半在本系修读&lt;br/&gt;&lt;i&gt;第 12 个月之前&lt;/i&gt;"]
    S4["&lt;b&gt;4. 组建资格考试委员会&lt;/b&gt;&lt;br/&gt;指导委员会、一名校内考官&lt;br/&gt;以及一名校内或校外考官&lt;br/&gt;&lt;i&gt;第 16 个月之前&lt;/i&gt;"]
    S5["&lt;b&gt;5. 提交书面开题报告&lt;/b&gt;&lt;br/&gt;导师发送至系研究生办公室，&lt;br/&gt;办公室连同评估表转发给 CEC&lt;br/&gt;&lt;i&gt;第 18 个月之前&lt;/i&gt;"]
    EVAL["每位 CEC 委员提交书面评估&lt;br/&gt;并就研究综述与研究计划&lt;br/&gt;给出通过或不通过的建议&lt;br/&gt;&lt;i&gt;收到开题报告后 1 个月内&lt;/i&gt;"]
    GATE{"书面开题报告&lt;br/&gt;是否通过？"}
    REDO["与指导委员会一起&lt;br/&gt;修改书面开题报告"]
    S6["&lt;b&gt;6. 确定专业领域考题&lt;/b&gt;&lt;br/&gt;口试考题表至少在口试前 3 个月&lt;br/&gt;提交至系研究生办公室&lt;br/&gt;&lt;i&gt;第 19 个月之前，可与第 5 步同时进行&lt;/i&gt;"]
    S7["&lt;b&gt;7. 专业领域与&lt;br/&gt;开题报告联合口试&lt;/b&gt;&lt;br/&gt;导师提前 3 周通知办公室，&lt;br/&gt;办公室预订会议室并安排中立主席&lt;br/&gt;&lt;i&gt;建议在第 22 个月之前&lt;/i&gt;"]
    S8["&lt;b&gt;8. 批准成为候选人&lt;/b&gt;&lt;br/&gt;系研究生办公室向研究生院提交&lt;br/&gt;候选人资格推荐书"]
    DONE(["博士候选人"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|通过| S7
    GATE -->|不通过| REDO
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
<figcaption>ENEL 研究生项目的博士资格考试时间线，每个截止日期都从首次注册起按月计算。</figcaption>
</figure>

## 流程图的结构

中间一列是必须遵循的先后顺序，专业领域考题从侧面分出。资格考试委员会一经组建就可以确定考题，考题表也常常与书面开题报告一并发出。只有书面开题报告通过之后，才能安排口试。

## 各个步骤

### 1. 指导委员会，第 3 个月之前

学生与导师在首次注册后三个月内组建指导委员会。委员会由导师和另外两名委员组成，如有联合导师也一并加入。委员会为学生和导师提供支持。研究生院关于指导委员会的最佳实践以及大学校历 G.J.5 节对这一角色作了规定。

### 2. 初步指导委员会会议，第 5 至 10 个月

导师填写指导委员会反馈表并提交至系研究生办公室。学生将会议表格发送给办公室，同时抄送委员会。每位委员通过回复邮件确认表格内容，也可以附上自己的意见。这一步对应系里文件的 C 节和 C1 节，内容涵盖初步指导委员会会议以及电气与软件工程系所有博士研究生必须参加的指导委员会会议。

### 3. 课程学习，第 12 个月之前

持硕士学位入学的学生需在该学位之外修读 6 个研究生学分，相当于一门全年课程。持学士学位入学的学生需修读 18 个学分，相当于三门全年课程。至少一半课程须来自本系的项目。建议学生与导师一起选课。在硕士阶段已修过 Engineering 601 和 Engineering 603 的学生无需重修。

### 4. 资格考试委员会，第 16 个月之前

资格考试委员会（CEC）在指导委员会的基础上增加两名考官。第一名为校内考官，第二名可以是校内或校外考官。第二名考官可以来自本系，但其研究方向必须在论文所属领域之外。

### 5. 书面开题报告，第 18 个月之前

导师将书面开题报告发送至系研究生办公室，办公室再连同评估表转发给 CEC 各位委员。每位委员通过邮件将书面评估发给主席和办公室，并分别就研究综述部分和研究计划部分给出通过或不通过的建议。委员自收到开题报告之日起有一个月的评审时间。

### 6. 专业领域考题，第 19 个月之前

CEC 在 ESE Field of Studies Oral Exam Topics 表上确定专业领域（FoS）考题。该表可在系里的[项目资源页面](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)获取，须在预计口试日期前至少三个月送达系研究生办公室。学生和委员会可以随时填写。考题通常在委员会了解拟定的论文课题之后确定，考题表也常常与书面开题报告一并发出。

### 7. 专业领域与开题报告联合口试，建议在第 22 个月之前

书面开题报告通过后，由导师安排口试。导师需在拟定日期前至少三周通知系研究生办公室，以便办公室安排各项事务并找到一位中立主席。导师将日期、时间和 CEC 成员名单发送给办公室，办公室负责预订会议室，准备由学生、导师和研究生项目主任签字的口试通知表，并准备资格口试报告。

### 8. 批准成为候选人

系研究生办公室准备候选人资格推荐书并提交至研究生院，学生随即成为博士候选人。

## 时间压力

CEC 的评审最长需要一个月，专业领域考题表须在口试前三个月提交。书面开题报告定在第 18 个月、口试定在第 22 个月，实际比看上去紧得多。请在第 18 个月之前很早就开始撰写开题报告。

## 资料来源

本时间线适用于电气与软件工程系的 ENEL 研究生项目，一切以大学校历和研究生院的规定为准。在依据本文中的任何日期行事之前，请先查看系里最新的[项目资源页面](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)。
