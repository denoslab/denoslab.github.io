---
layout: post
lang: ko
permalink: /ko/blog/phd-thesis-defense-checklist/
title: "박사 학위논문 심사 체크리스트"
seo_title: "학위논문 구술시험 전후에 해야 할 일 | DENOS Lab"
date: 2026-09-10
display_date: "2026년 9월 10일"
author: Steve Drew
categories: [대학원 과정, 박사과정 이정표]
mermaid: true
summary: "학위논문 구술시험 전후로 해야 할 일들이 있습니다. 그중 일부는 날짜에 민감합니다. 아래 도표는 각 항목을 시험 날짜를 기준으로 배치합니다."
description: "캘거리 대학교 ENEL 대학원 프로그램의 박사과정 학생이 학위논문 구술시험 전후에 해야 할 일을 시험 날짜를 기준으로 정리합니다."
---
학위논문 구술시험에는 시험 전후로 해야 할 일들이 따릅니다. 그중 일부는 날짜에 민감합니다. 이미 마친 항목은 건너뛰십시오. 아래 도표는 각 항목을 시험 날짜를 기준으로 배치합니다.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["시험 날짜 확정"])
    N1["&lt;b&gt;즉시&lt;/b&gt;&lt;br/&gt;Student Centre에서 졸업 신청&lt;br/&gt;대학원생 정보 시트를 사무실에 제출"]
    N2["&lt;b&gt;시험일 이전&lt;/b&gt;&lt;br/&gt;두 번째 연구 세미나 발표 완료&lt;br/&gt;학위논문 지침에 맞춰 논문 점검"]
    N3["&lt;b&gt;3주 전&lt;/b&gt;&lt;br/&gt;모든 심사위원에게 논문을 이메일로 발송&lt;br/&gt;학과 대학원 사무실을 참조로 추가"]
    N4["&lt;b&gt;하루 전&lt;/b&gt;&lt;br/&gt;모든 심사위원에게 슬라이드를 이메일로 발송"]
    HY["대면·원격 혼합 시험&lt;br/&gt;&lt;i&gt;발표 시작 전에 원격 연결 설정&lt;/i&gt;"]
    EXAM(["&lt;b&gt;구술시험&lt;/b&gt;&lt;br/&gt;15분 발표"])
    A1["&lt;b&gt;수정&lt;/b&gt;&lt;br/&gt;FGS 학위논문 제출 안내 확인&lt;br/&gt;위원회가 요청한 수정 반영"]
    A2["&lt;b&gt;서명&lt;/b&gt;&lt;br/&gt;심사위원회의 학위논문 승인서&lt;br/&gt;지도교수의 완료 통지서&lt;br/&gt;해당 시 학위논문 공개 유보 양식"]
    A3["&lt;b&gt;사무실 승인&lt;/b&gt;&lt;br/&gt;서명된 문서를 학과 대학원 사무실에 제출&lt;br/&gt;사무실이 GPD 서명을 받아 반환"]
    A4["&lt;b&gt;학위논문 제출&lt;/b&gt;&lt;br/&gt;FGS 안내에 따라 제출"]
    A5["&lt;b&gt;책상과 열쇠&lt;/b&gt;&lt;br/&gt;자리를 정리하고 열쇠 반납 준비"]
    DONE(["기록 정리 완료"])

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
<figcaption>학위논문 구술시험에 따르는 일들을 마감 시점 순으로 정리한 도표.</figcaption>
</figure>

## 시험 전에 할 일

### 졸업 신청

Student Centre를 통해 즉시 졸업을 신청하십시오. 포털이 항상 열려 있는 것은 아닙니다. Student Centre를 계속 확인하다가 다시 열리면 바로 신청하십시오.

### 대학원생 정보 시트

대학원생 정보 시트를 작성하여 즉시 학과 대학원 사무실에 보내십시오.

### 연구 세미나

아직 두 번째 연구 세미나 발표를 하지 않았다면 시험일 전에 마치십시오. 세미나 지침에 따라 일정을 잡으십시오.

### 논문 형식

학위논문 지침에 맞춰 논문을 점검하십시오.

### 논문 배포

시험일 3주 전에 모든 심사위원에게 논문을 이메일로 보내십시오. 학과 대학원 사무실을 참조로 넣으십시오.

### 발표 슬라이드

시험 하루 전에 모든 심사위원에게 슬라이드를 이메일로 보내십시오.

### 시험 당일

발표는 15분입니다. 대면과 원격이 혼합된 시험이라면 원격으로 참석하는 심사위원과의 연결을 설정할 수 있도록 충분히 일찍 도착하십시오.

## 시험 후에 할 일

### 제출 양식

대학원(FGS)의 학위논문 제출 안내를 검토하십시오. 안내에는 직접 준비하거나 지도교수에게 받아야 할 양식이 나와 있습니다.

### 서명 문서

위원회가 요청한 수정을 반영하십시오. 그런 다음 지도교수에게 연락하여 서명 일정을 잡으십시오. 심사위원회는 학위논문 승인서에 서명합니다. 지도교수는 완료 통지서를 작성하고 서명합니다. 경우에 따라 학위논문 공개 유보 양식이 필요합니다. 그 양식에서 선택한 항목에 해당하는 증빙 문서를 첨부하십시오.

### 사무실 승인

서명된 문서를 학과 대학원 사무실에 보내십시오. 사무실은 대학원 프로그램 책임자의 서명을 받아 문서를 돌려줍니다.

### 학위논문 제출

FGS 안내에 따라 학위논문 제출을 마치십시오.

### 책상과 열쇠

FGS에 학위논문을 제출한 뒤에는 배정된 책상이나 연구 공간을 정리하십시오. 학과 사무실에 연락하여 열쇠 반납과 기록 정리를 진행하십시오.

## 출처

이 체크리스트는 전기 및 소프트웨어 공학과의 ENEL 대학원 프로그램을 다룹니다. 학위논문 제출은 대학원 규정을 따릅니다. 여기에 나온 단계에 의존하기 전에 학과의 최신 [프로그램 자료 페이지](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources)와 최신 FGS 안내를 확인하십시오.
