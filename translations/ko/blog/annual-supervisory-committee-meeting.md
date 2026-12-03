---
layout: post
lang: ko
permalink: /ko/blog/annual-supervisory-committee-meeting/
title: "연례 지도위원회 회의"
seo_title: "전기 및 소프트웨어 공학과 박사과정 학생의 연례 지도위원회 회의 | DENOS Lab"
date: 2026-10-18
display_date: "2026년 10월 18일"
author: Steve Drew
categories: [대학원 과정, 박사과정 이정표]
mermaid: true
summary: "전기 및 소프트웨어 공학과의 모든 박사과정 학생은 등록 연도마다 한 번 지도위원회 회의를 열고 회의 후 피드백 양식을 제출합니다. 보고 기간은 입학 학기에 따라 달라집니다. 아래 도표는 이 주기를 보여 줍니다."
description: "캘거리 대학교 전기 및 소프트웨어 공학과 박사과정 학생이 매년 반드시 열어야 하는 지도위원회 회의에 관해 입학 학기별 보고 기간, 학생의 책임, 회의 날짜가 연례 진도 보고서에 반영되는 방식을 정리합니다."
---
전기 및 소프트웨어 공학과의 모든 박사과정 학생은 등록 연도마다 한 번 지도위원회(SC) 회의를 엽니다. 학과 대학원 사무실은 2026년 9월 22일 공지를 통해 이 요건을 학생들에게 다시 안내하면서 피드백 양식과 작성 지침을 첨부했습니다. 같은 문서는 학과의 [프로그램 자료 페이지](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)에서도 확인할 수 있습니다. 이 글은 이 요건이 학생에게 무엇을 언제 요구하는지 정리합니다.

이 회의는 [예비 지도위원회 회의](/ko/blog/phd-candidacy-exam-process/)나 자격시험과는 다릅니다. 그 둘은 한 번만 치릅니다. 연례 회의는 학생이 등록되어 있는 동안 매년 반복되며, 자격시험을 통과한 뒤에도 논문 심사를 마칠 때까지 계속됩니다.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["등록 연도 시작&lt;br/&gt;입학 학기의 기념일"])
    S1["&lt;b&gt;1. 회의 일정 잡기&lt;/b&gt;&lt;br/&gt;지도교수와 함께&lt;br/&gt;보고 기간 안의 날짜를 정합니다"]
    S2["&lt;b&gt;2. 준비하기&lt;/b&gt;&lt;br/&gt;회의 전과 회의 중에&lt;br/&gt;위원회가 기대하는 바를 파악합니다"]
    S3["&lt;b&gt;3. 참석하고 기록하기&lt;/b&gt;&lt;br/&gt;각 위원의 모든 의견과 권고를&lt;br/&gt;빠짐없이 기록합니다"]
    S4["&lt;b&gt;4. 피드백 양식 작성&lt;/b&gt;&lt;br/&gt;위원회의 피드백을 양식에 기록하고,&lt;br/&gt;불분명한 점은 위원에게 개별 문의합니다"]
    S5["&lt;b&gt;5. 양식 제출&lt;/b&gt;&lt;br/&gt;모든 위원회 위원과&lt;br/&gt;학과 대학원 사무실에 보냅니다"]
    APR["&lt;b&gt;연례 진도 보고서&lt;/b&gt;&lt;br/&gt;FGS가 매년 5월 1일 학생 및 교수 포털에서 열며,&lt;br/&gt;여기에 회의 날짜를 입력합니다"]
    DONE(["보고 기간 종료"])

    START --> S1 --> S2 --> S3 --> S4 --> S5 --> DONE
    S5 -.->|날짜 보고| APR
    DONE -.->|다음 해| START

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class S1,S2,S3,S4,S5 milestone
    class APR support
    class START,DONE terminus
</pre>
<figcaption>전기 및 소프트웨어 공학과 박사과정 학생의 연례 지도위원회 회의 주기. 이 순환은 등록 연도마다 한 번 이루어집니다.</figcaption>
</figure>

## 회의는 언제 열어야 하는가

요건은 등록 연도마다 회의 한 번이며, 등록 연도는 학생이 처음 등록한 학기부터 계산합니다. 회의는 반드시 이 기간 안에 열려야 합니다.

| 최초 입학 학기 | 보고 기간 |
| --- | --- |
| 가을 학기 | 9월 1일부터 이듬해 8월 말까지 |
| 겨울 학기 | 1월 1일부터 12월 31일까지 |
| 봄 학기 | 5월 1일부터 이듬해 4월 30일까지 |
| 여름 학기 | 7월 1일부터 이듬해 6월 30일까지 |

가을 학기에 입학한 학생이 2026년 10월에 위원회 회의를 열었다면 2026~2027년도 요건을 충족한 것이며, 2027년 8월 말 이전에 다시 회의를 열어야 합니다. 바쁜 네다섯 명이 같은 회의실이나 화상 회의에 모여야 하므로 기간의 마지막 몇 주까지 미루는 것은 위험합니다. 기간 초반에 일정을 잡아 두면 마감일은 저절로 해결됩니다.

## 학생의 책임

학과는 지도교수의 도움을 받아 회의를 준비할 책임을 학생에게 둡니다. 사무실 공지에 담긴 항목은 다섯 가지로 정리됩니다.

### 1. 일정 잡기

학생은 지도교수와 함께 보고 기간이 끝나기 전에 회의를 마련합니다. 실제로는 위원들에게 후보 날짜를 제안하고, 모두에게 가능한 날짜를 찾고, 회의실이나 화상 회의를 예약하는 일을 뜻합니다.

### 2. 기대 사항 파악하기

학생은 회의 전과 회의 중에 위원회가 무엇을 기대하는지 분명히 알고 있어야 합니다. 무엇을 발표하고 얼마나 오래 이야기해야 하는지 지도교수에게 물어보십시오. 지난 회의 이후의 진척, 결과, 문제점, 다음 해 계획을 담은 짧은 슬라이드가 일반적인 형식입니다.

### 3. 참여하고 기록하기

학생은 발표하고, 질문에 답하고, 피드백을 기록합니다. 이 기록이 양식의 바탕이 되므로 전반적인 인상보다는 누가 무엇을 말했는지를 적어 두십시오.

### 4. 피드백 양식 작성하기

회의가 끝나면 학생은 사무실 공지에 첨부된 피드백 양식을 작성하여 각 위원의 의견과 권고를 기록합니다. 의견이 불분명하다면 양식을 확정하기 전에 해당 위원에게 개별적으로 확인할 수 있습니다.

### 5. 제출하기

완성된 양식은 지도위원회의 모든 위원에게 보내고, 학과 대학원 사무실에는 ese.gradstudies@ucalgary.ca로 보냅니다. 사무실은 이를 학생 기록에 보관합니다.

## 회의 날짜가 연례 진도 보고서에 반영되는 방식

대학원(FGS)은 매년 5월 1일 학생 및 교수 포털을 통해 연례 진도 보고서(APR)를 엽니다. 보고서는 해당 보고 연도에 열린 지도위원회 회의 날짜를 묻습니다. 따라서 APR 시기가 왔을 때 날짜를 입력할 수 있도록 회의를 미리 열고 양식을 제출해 두어야 합니다.

## 예비 회의도 같은 양식에 기록합니다

사무실 공지는 신입생을 위한 안내를 하나 덧붙입니다. 예비 지도위원회(PSC) 회의를 마친 뒤에는 그 날짜도 피드백 양식에 기록합니다. PSC 회의는 보통 박사과정 첫 10개월 안에 열리며, 학생과 위원회가 제안된 연구 분야에 관해 처음으로 논의하는 자리입니다. [ENEL Doctoral Candidacy Requirements](https://schulich.ucalgary.ca/sites/default/files/teams/11/ENEL_program-candidacy-requirements_July%204%2C%202024.pdf)의 C 항목이 이를 설명하며, 이 블로그의 [자격시험 글](/ko/blog/phd-candidacy-exam-process/)은 이를 일정표의 5~10개월 차에 배치합니다. 1년 차 학생에게는 PSC 회의가 보통 첫 번째 연례 회의를 겸합니다.

## DENOS Lab의 운영 방식

연구실 구성원은 등록 연도가 시작될 때마다 Steve에게 위원회 회의 이야기를 꺼내 날짜를 일찍 정하고, 피드백 양식 초안을 위원회에 보내기 전에 Steve에게 먼저 보내 검토를 받아야 합니다. 매년의 양식은 사본을 보관하십시오. 이렇게 모인 양식은 학위논문을 쓸 때 프로젝트가 어떻게 진행되어 왔는지 보여 주는 유용한 기록이 됩니다.

## 출처

이 글은 2026년 9월 22일 전기 및 소프트웨어 공학과 대학원 프로그램이 박사과정 학생에게 보낸 공지와 첨부된 필수 지도위원회 회의 피드백 양식 및 지침을 요약한 것입니다. 대학 학사 편람과 대학원 규정이 우선합니다. 여기에 나온 날짜에 의존하기 전에 학과의 최신 [프로그램 자료 페이지](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)를 확인하십시오.
