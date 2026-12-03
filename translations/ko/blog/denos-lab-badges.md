---
layout: post
lang: ko
permalink: /ko/blog/denos-lab-badges/
title: "DENOS Lab 배지"
seo_title: "DENOS Lab 배지 체계 | DENOS Lab"
date: 2026-09-13
display_date: "2026년 9월 13일"
author: Steve Drew
categories: [연구실 생활]
mermaid: true
summary: "이제 모든 구성원의 이름 옆에는 작은 원형 배지가 한 줄로 놓입니다. 각 배지는 인턴십부터 논문 채택까지 해금된 성취를 나타냅니다. 아래 도표는 배지를 보통 받게 되는 순서를 보여 줍니다."
description: "DENOS Lab 웹사이트의 배지 체계를 소개하며, 일곱 가지 배지 각각의 의미, 색상에 따른 분류, 구성원이 배지를 받게 되는 일반적인 순서를 설명합니다."
---
{% include badge-sprite.html %}
DENOS Lab의 모든 구성원은 이름 옆에 작은 원형 배지를 한 줄로 달고 있습니다. 각 배지는 구성원이 해금한 성취를 나타냅니다. 배지는 팀 그리드, 팀 페이지, 그리고 모든 프로필 상단에 표시됩니다. 배지 위에 마우스를 올리면 이름을 볼 수 있습니다.

## 배지 목록

{% include badge-legend.html %}

## 색상 그룹

색상은 배지 뒤에 있는 성취의 종류에 따라 배지를 분류합니다. 슬레이트, 파랑, 남색은 학위 과정을 나타냅니다. 한 쌍의 금색은 연구 성과를 나타냅니다. 초록과 보라는 연구실과 학계에 대한 기여를 나타냅니다. 세 그룹의 배지를 모두 가진 사람은 수업 이상의 일을 해낸 사람입니다.

## 일반적인 진행 순서

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["DENOS Lab 합류"])
    I["&lt;b&gt;인턴 프로그램 해금&lt;/b&gt;&lt;br/&gt;&lt;i&gt;인턴십으로 합류&lt;/i&gt;"]
    M["&lt;b&gt;석사 프로그램 해금&lt;/b&gt;&lt;br/&gt;&lt;i&gt;석사과정에 등록&lt;/i&gt;"]
    P["&lt;b&gt;박사 프로그램 해금&lt;/b&gt;&lt;br/&gt;&lt;i&gt;박사과정에 등록&lt;/i&gt;"]
    SUB["&lt;b&gt;논문 투고 해금&lt;/b&gt;&lt;br/&gt;&lt;i&gt;학회나 학술지에 논문을 투고&lt;/i&gt;"]
    ACC["&lt;b&gt;논문 채택 해금&lt;/b&gt;&lt;br/&gt;&lt;i&gt;논문이 채택됨&lt;/i&gt;"]
    TCH["&lt;b&gt;강의 해금&lt;/b&gt;&lt;br/&gt;&lt;i&gt;강의를 맡거나 보조&lt;/i&gt;"]
    SRV["&lt;b&gt;학술 봉사 해금&lt;/b&gt;&lt;br/&gt;&lt;i&gt;학회나 학술지의 심사 또는 운영에 참여&lt;/i&gt;"]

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
<figcaption>배지를 보통 받게 되는 순서. 점선 화살표는 처음부터 학위 과정으로 합류하는 구성원을 나타냅니다.</figcaption>
</figure>

대부분의 구성원은 세 가지 프로그램 배지 중 하나에서 시작합니다. 여름 동안 합류하는 사람은 인턴에서 시작합니다. 학위를 위해 오는 사람은 점선 화살표를 따라 더 아래에서 시작합니다. 논문은 프로그램 단계에 제한되지 않으며, 연구실에는 논문이 채택된 인턴도 있습니다. 강의와 학술 봉사 배지는 보통 박사과정 중에 받게 됩니다.

## 등록 배지

프로그램 배지에 "프로그램 해금"이라고 적혀 있는 것은 이 배지가 등록을 나타내기 때문입니다. 박사과정 학생은 등록한 날부터 "박사 프로그램 해금" 배지를 갖습니다. 학위를 마치는 것은 별개의 일이며 배지는 이를 추적하지 않습니다.

## 배지 수여

배지는 웹사이트에 있는 구성원 파일의 항목 하나입니다.

    badges: [intern, paper-accepted]

이 한 줄은 원형 배지 네 개를 표시합니다. 채택은 투고를 전제로 하므로 투고 배지는 따로 적을 필요가 없습니다. 배지 정의는 하나의 데이터 파일에 모여 있습니다. 이 파일에는 각 배지의 이름, 두 가지 색상, 아이콘이 담겨 있습니다. 새 배지를 추가하려면 그 파일에 항목 하나를, 스프라이트에 아이콘 하나를 넣으면 됩니다.

대부분의 배지는 웹사이트가 이미 가진 정보에 따라 수여됩니다. 구성원의 역할이 프로그램 배지를 결정합니다. 프로필에 실린 논문이 논문 채택 배지를 결정합니다.

## 강의 및 학술 봉사 배지 수여

강의와 학술 봉사는 웹사이트가 스스로 판단할 수 없는 두 가지 배지입니다. 누가 강의를 했는지, 누가 학회나 학술지의 심사를 맡았는지는 어디에도 기록되지 않습니다. 두 배지는 각각 직접 수여합니다. 둘 중 하나라도 해 본 연구실 구성원은 알려 주시면 배지를 추가해 드리겠습니다.
