---
layout: project
lang: ko
permalink: /ko/projects/starfish/
title: "안전하고 거래 가능한 에이전트 기반 건강 데이터 공유"
card_description: "STARFISH는 개인이 자신의 데이터를 통제하면서도 규정을 준수하는 연구를 가능하게 하는, 안전하고 상호 운용 가능한 글로벌 건강 데이터 공유 프레임워크입니다."
description: "STARFISH는 DENOS Lab이 개발한 안전하고 상호 운용 가능하며 개인이 통제하는 건강 데이터 공유 프레임워크입니다. 연합 학습 구성 요소인 Starfish-FL은 오픈소스로 공개되었으며 ACM Transactions on Computing for Healthcare에 게재되었습니다."
lead: "개인이 자신의 데이터를 통제하면서도 규정을 준수하는 연구를 가능하게 하는, 안전하고 상호 운용 가능한 글로벌 건강 데이터 공유 프레임워크입니다."
links:
  - label: "GitHub의 Starfish-FL"
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: "논문 읽기"
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: "API 레퍼런스"
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte, Tolulope Sajobi, Bijoy Menon, 캘거리 대학교 임상신경과학과 및 지역사회보건학과."
  - "Jiayu Zhou, 미시간 대학교 정보대학."
---

건강 데이터는 옮기기 가장 어려운 곳에서 가장 큰 가치를 지닙니다. STARFISH는 이를 법적 문제가 아니라 설계 문제로 보고, 병원과 연구 기관이 함께 분석을 수행하면서도 각 기록은 수집된 곳에 그대로 남고 기록의 주인인 개인이 그 사용 방식을 계속 통제할 수 있는 프레임워크를 구축합니다.

Starfish-FL은 연합 학습과 분석을 담당하는 구성 요소로, Apache 2.0 라이선스의 오픈소스이며 ACM Transactions on Computing for Healthcare에 게재되었습니다. 연합 학습(FL)은 이미 기관들이 환자 기록을 한곳에 모으지 않고도 모델을 학습할 수 있게 해 주지만, 연합 분석을 조율하고 모니터링하고 해석하는 일은 이를 가장 필요로 하는 생물통계학자와 임상의에게 여전히 손이 닿지 않는 영역이었습니다. Starfish-FL은 하나의 안전 불변 조건을 중심으로 구축된 다계층 에이전트 하네스로 이 간극을 메웁니다. 대규모 언어 모델은 조언만 제공하며 중대한 결과를 낳는 조치를 독자적으로 실행할 수 없습니다. 자율 실험 에이전트는 명령줄 도구를 통해 실험을 처음부터 끝까지 실행하고, 내장 라우터 에이전트는 적응형 집계, 조기 종료, 장애 분류를 처리하며, 컨트롤러 에이전트 훅은 각 사이트 운영자를 위해 사이트별 요약, 이상치 표시, 수렴 신호를 생성합니다.

SafeStop, SafeAggregate, SafeTriage라는 세 가지 하이브리드 안전 정책은 모든 사이트 제외, 조기 종료, 복구 조치를 결정론적 전제 조건으로 통제하므로, 언어 모델의 실수가 시스템을 안전하지 않은 상태로 몰아갈 수 없습니다. 모든 에이전트 기능은 사용자가 직접 켜야 작동하며, 끄면 표준 연합 학습으로 돌아갑니다. 플랫폼은 Python과 R 양쪽으로 21가지 작업 구현을 제공하며, 로지스틱 회귀와 Cox 비례위험 모형부터 Kaplan-Meier 곡선, 포아송 및 음이항 모형, 중도절단 회귀, 다중 대체까지 아우릅니다. 각 작업에는 통계 진단 기능이 내장되어 있어 연구자들은 이미 사용하는 언어를 그대로 쓸 수 있습니다.

같은 접근 방식이 실제 임상시험 데이터에도 적용되어, 환자 기록을 한곳에 모으지 않고 연합 분석만으로 AcT 다기관 뇌졸중 임상시험의 비열등성 결과를 재현했습니다.
