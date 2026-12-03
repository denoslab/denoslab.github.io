---
layout: post
lang: ko
permalink: /ko/blog/phd-candidacy-exam-process/
title: "박사 자격시험 절차"
seo_title: "박사 자격시험 절차 단계별 안내 | DENOS Lab"
date: 2026-09-09
display_date: "2026년 9월 9일"
author: Steve Drew
categories: [대학원 과정, 박사과정 이정표]
mermaid: true
summary: "학과는 박사 자격시험 일정을 단계와 마감일로 이루어진 표로 공개합니다. 이 도표는 그 내용을 하나의 경로로 그립니다. 모든 마감일은 최초 등록 시점부터 개월 수로 계산합니다."
description: "캘거리 대학교 ENEL 대학원 프로그램의 박사 자격시험 절차를 흐름도로 정리하고, 각 단계와 최초 등록 시점부터 개월 수로 계산한 마감일을 안내합니다."
---
전기 및 소프트웨어 공학과의 모든 박사과정 학생은 박사 후보생이 되기 전에 같은 단계들을 거칩니다. 학과는 이를 단계와 마감일로 이루어진 표로 공개합니다. 아래 도표는 같은 단계를 하나의 경로로 그린 것입니다. 모든 마감일은 최초 등록 시점부터 개월 수로 계산합니다.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["최초 등록&lt;br/&gt;0개월 차"]) --> S1

    S1["&lt;b&gt;1. 지도위원회 구성&lt;/b&gt;&lt;br/&gt;지도교수, 공동 지도교수가 있으면 포함,&lt;br/&gt;그리고 추가 위원 두 명&lt;br/&gt;&lt;i&gt;3개월 차까지&lt;/i&gt;"]
    S2["&lt;b&gt;2. 예비 지도위원회 회의&lt;/b&gt;&lt;br/&gt;피드백 양식을 학과 대학원 사무실에 제출,&lt;br/&gt;위원회는 회신 이메일로 승인&lt;br/&gt;&lt;i&gt;5~10개월 차&lt;/i&gt;"]
    S3["&lt;b&gt;3. 교과목 이수 완료&lt;/b&gt;&lt;br/&gt;석사 학위 후 6학점 또는 학사 학위 후 18학점,&lt;br/&gt;최소 절반은 학과 내에서 이수&lt;br/&gt;&lt;i&gt;12개월 차까지&lt;/i&gt;"]
    S4["&lt;b&gt;4. 자격시험위원회 구성&lt;/b&gt;&lt;br/&gt;지도위원회, 내부 심사위원 한 명,&lt;br/&gt;내부 또는 외부 심사위원 한 명&lt;br/&gt;&lt;i&gt;16개월 차까지&lt;/i&gt;"]
    S5["&lt;b&gt;5. 논문 계획서 서면 제출&lt;/b&gt;&lt;br/&gt;지도교수가 학과 대학원 사무실에 보내면,&lt;br/&gt;사무실이 평가 양식과 함께 CEC에 회람&lt;br/&gt;&lt;i&gt;18개월 차까지&lt;/i&gt;"]
    EVAL["각 CEC 위원이 서면 평가를 제출하고&lt;br/&gt;연구 검토와 연구 계획에 대해&lt;br/&gt;통과 또는 불합격을 권고&lt;br/&gt;&lt;i&gt;계획서 수령 후 1개월 이내&lt;/i&gt;"]
    GATE{"서면 계획서&lt;br/&gt;통과?"}
    REDO["지도위원회와 함께&lt;br/&gt;서면 계획서 수정"]
    S6["&lt;b&gt;6. 전공 분야 주제 배정&lt;/b&gt;&lt;br/&gt;구술시험 최소 3개월 전에 구술시험 주제 양식을&lt;br/&gt;학과 대학원 사무실에 제출&lt;br/&gt;&lt;i&gt;19개월 차까지, 5단계와 병행 가능&lt;/i&gt;"]
    S7["&lt;b&gt;7. 전공 분야 및&lt;br/&gt;논문 계획서 통합 구술시험&lt;/b&gt;&lt;br/&gt;지도교수가 3주 전에 사무실에 알리면,&lt;br/&gt;사무실이 시험장과 중립 의장을 섭외&lt;br/&gt;&lt;i&gt;22개월 차까지 권장&lt;/i&gt;"]
    S8["&lt;b&gt;8. 후보 자격 승인&lt;/b&gt;&lt;br/&gt;학과 대학원 사무실이 후보 자격 추천서를&lt;br/&gt;대학원에 송부"]
    DONE(["박사 후보생"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|통과| S7
    GATE -->|불합격| REDO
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
<figcaption>ENEL 대학원 프로그램의 박사 자격시험 일정. 모든 마감일은 최초 등록 시점부터 개월 수로 계산합니다.</figcaption>
</figure>

## 도표의 구조

가운데 세로줄은 반드시 지켜야 하는 순서입니다. 전공 분야 주제는 옆으로 갈라져 나갑니다. 자격시험위원회는 구성되는 즉시 주제를 배정할 수 있습니다. 주제 양식은 서면 계획서와 함께 나가는 경우가 많습니다. 구술시험은 서면 계획서가 통과되기 전에는 일정을 잡을 수 없습니다.

## 단계별 안내

### 1. 지도위원회, 3개월 차까지

학생과 지도교수는 최초 등록 후 3개월 이내에 지도위원회를 구성합니다. 위원회는 지도교수, 공동 지도교수가 있는 경우 공동 지도교수, 그리고 위원 두 명으로 이루어집니다. 위원회는 학생과 지도교수 모두를 지원합니다. 대학원의 지도위원회 모범 운영 지침과 대학 학사 편람 G.J.5절이 이 역할을 규정합니다.

### 2. 예비 지도위원회 회의, 5~10개월 차

지도교수는 지도위원회 피드백 양식을 작성하여 학과 대학원 사무실에 제출합니다. 학생은 회의 양식을 사무실에 보내면서 위원회를 참조로 넣습니다. 각 위원은 회신 이메일로 양식을 승인합니다. 위원은 자신의 의견을 덧붙일 수 있습니다. 이 단계에 관한 학과 문서는 C절과 C1절입니다. 이 두 절은 예비 지도위원회 회의와 전기 및 소프트웨어 공학과 모든 박사과정 학생의 필수 지도위원회 회의를 다룹니다.

### 3. 교과목 이수, 12개월 차까지

석사 학위를 가지고 입학한 학생은 그 학위 이후 대학원 수준의 6학점을 이수합니다. 이는 한 과목 전체에 해당하는 분량입니다. 학사 학위를 가지고 입학한 학생은 18학점, 즉 세 과목 전체에 해당하는 분량을 이수합니다. 과목의 최소 절반은 학과 프로그램에서 이수합니다. 학생은 지도교수와 상의하여 과목을 선택하는 것이 좋습니다. 석사과정 중에 Engineering 601과 Engineering 603을 이수한 학생은 다시 수강하지 않습니다.

### 4. 자격시험위원회, 16개월 차까지

자격시험위원회(CEC)는 지도위원회에 심사위원 두 명을 더해 구성합니다. 첫 번째 심사위원은 내부 위원입니다. 두 번째 심사위원은 내부 또는 외부 위원입니다. 두 번째 심사위원은 학과 내부 인사여도 됩니다. 다만 논문 주제 분야 밖에서 연구하는 사람이어야 합니다.

### 5. 서면 논문 계획서, 18개월 차까지

지도교수는 서면 논문 계획서를 학과 대학원 사무실에 보냅니다. 사무실은 이를 평가 양식과 함께 CEC 위원들에게 전달합니다. 각 위원은 서면 평가를 의장과 사무실에 이메일로 보냅니다. 또한 각 위원은 연구 검토 부분과 연구 계획 부분에 대해 각각 통과 또는 불합격을 권고합니다. 위원들에게는 계획서를 받은 날부터 한 달이 주어집니다.

### 6. 전공 분야 주제, 19개월 차까지

CEC는 학과의 전공 분야 구술시험 주제 양식에 전공 분야(FoS) 주제를 배정합니다. 양식은 학과의 [프로그램 자료 페이지](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)에 있습니다. 양식은 예정된 구술시험일보다 최소 3개월 전에 학과 대학원 사무실에 도착해야 합니다. 학생과 위원회는 언제든 양식을 작성할 수 있습니다. 주제는 보통 위원회가 제안된 논문을 이해한 뒤에 배정됩니다. 양식은 서면 계획서와 함께 나가는 경우가 많습니다.

### 7. 전공 분야 및 논문 계획서 통합 구술시험, 22개월 차까지 권장

지도교수는 서면 계획서가 통과되면 시험 일정을 잡습니다. 지도교수는 제안 날짜보다 최소 3주 전에 학과 대학원 사무실에 알립니다. 이 기간 동안 사무실은 실무를 준비하고 중립 의장을 섭외합니다. 지도교수는 날짜, 시간, CEC 구성을 사무실에 보냅니다. 사무실은 시험장을 예약합니다. 사무실은 학생, 지도교수, 대학원 프로그램 책임자가 서명할 구술시험 공지 양식을 준비합니다. 사무실은 후보 자격 구술시험 보고서도 준비합니다.

### 8. 후보 자격 승인

학과 대학원 사무실은 후보 자격 추천서를 작성하여 대학원에 보냅니다. 이로써 학생은 박사 후보생이 됩니다.

## 일정 압박

CEC 평가에는 최대 한 달이 걸립니다. 전공 분야 양식은 구술시험 3개월 전까지 제출해야 합니다. 서면 계획서의 18개월 차와 구술시험의 22개월 차는 보기보다 빠듯합니다. 계획서 초안은 18개월 차보다 훨씬 앞서 쓰기 시작하십시오.

## 출처

이 일정은 전기 및 소프트웨어 공학과의 ENEL 대학원 프로그램을 다룹니다. 대학 학사 편람과 대학원 규정이 우선합니다. 여기에 나온 날짜에 의존하기 전에 학과의 최신 [프로그램 자료 페이지](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)를 확인하십시오.
