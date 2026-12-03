---
layout: event
lang: ko
title: "에이전트 기반 연합 분석에 관한 Starfish-FL 논문, ACM Transactions on Computing for Healthcare에 게재"
seo_title: "Starfish-FL, ACM Transactions on Computing for Healthcare에 게재"
permalink: /ko/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: "2026년 8월 25일"
description: "DENOS Lab의 논문 Starfish-FL, Harnessing Agentic Federated Analytics가 ACM Transactions on Computing for Healthcare에 게재되었으며, 오픈소스 프레임워크는 GitHub에서 이용할 수 있습니다."
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: "Python과 R 기반 에이전트 연합 학습 프레임워크 Starfish-FL 로고"
hero_link: none
---
DENOS Lab의 논문 [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774)가 ACM Transactions on Computing for Healthcare에 게재되었습니다. 저자는 [Yunkai Bao](/ko/team/yunkai-bao/), [Zainab Saad](/ko/team/zainab-saad/), [Farhan Abbas](/ko/team/farhan-abbas/), Kaue Duarte, Tolulope Sajobi, Bijoy Menon, Jiayu Zhou, [Steve Drew 박사](/ko/team/steve-drew/)로, 캘거리 대학교 전기 및 소프트웨어 공학과, 임상신경과학과, 지역사회보건학과와 미시간 대학교 정보대학에 걸쳐 있습니다. 이 프레임워크는 Apache 2.0 라이선스로 [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl)에 오픈소스로 공개되어 있으며, 안전하고 거래 가능한 보건 데이터 공유를 위한 연구실의 STARFISH 프로젝트에서 연합 학습 및 분석을 담당하는 구성 요소입니다.

연합 학습(FL)은 병원과 연구 기관이 환자 기록을 한데 모으지 않고도 함께 모델을 구축할 수 있게 해 주지만, 연합 분석을 조율하고 모니터링하고 해석하는 일은 이를 가장 필요로 하는 생물통계학자와 임상의에게 여전히 어려운 과제였습니다. Starfish-FL은 기관 간 의료 분석을 위한 다계층 에이전트 하네스로 이 간극을 메우며, 하나의 안전 불변 조건을 중심으로 설계되었습니다. 대규모 언어 모델은 조언만 할 뿐 중대한 결과를 낳는 작업을 독자적으로 실행할 수 없습니다. 에이전트는 세 계층에서 작동합니다. 자율 실험 에이전트는 명령줄 도구를 통해 실험 전 과정을 조율하고, 내장 라우터 에이전트는 적응형 집계, 조기 종료, 장애 분류를 담당하며, 컨트롤러 에이전트 훅은 각 기관의 운영자를 위해 기관별 요약, 이상치 표시, 수렴 신호를 생성합니다.

SafeStop, SafeAggregate, SafeTriage라는 세 가지 하이브리드 안전 정책은 모든 기관 제외, 조기 종료, 복구 작업을 결정론적 전제 조건으로 통제하므로, 이 안전장치 자체가 올바르기만 하면 언어 모델의 오류가 안전하지 않은 상태 전이를 일으킬 수 없습니다. 모든 에이전트 기능은 사용자가 선택해 켜는 방식이며, 끄면 표준 연합 학습으로 자연스럽게 돌아갑니다. 그 기반에서 플랫폼은 로지스틱 회귀와 Cox 비례위험 모형부터 Kaplan-Meier 곡선, 포아송 및 음이항 모형, 중도절단 회귀, 다중 대체에 이르기까지 Python과 R 모두로 구현된 21가지 작업을 제공하며, 각 작업에는 통계 진단 기능이 내장되어 있어 연구자들이 이미 사용하는 언어로 작업할 수 있습니다.

평가는 네 곳의 LLM 제공업체에 걸쳐 반복 실행 신뢰 구간과 함께 진행되었습니다. 호스팅 모델을 사용했을 때 작업 선택 정확도는 약 97%에 이르렀고, 온라인 SafeStop 정책은 정확도 손실 없이 학습 라운드의 50~70%를 절약했으며, 안전 정책 검증에서는 장애를 주입한 상황에서도 안전 작업 비율 100%를 기록해, 안전을 지키는 것이 언어 모델이 아니라 결정론적 안전장치임을 확인했습니다.

코드, 문서, 그리고 전체 시스템을 로컬에서 시험해 볼 수 있는 Docker 기반 워크벤치는 [GitHub](https://github.com/denoslab/starfish-fl)에서, 전체 API 참조 문서는 [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/)에서 확인할 수 있습니다. Yunkai, Zainab, Farhan, 그리고 협력 연구자 여러분께 축하를 전합니다.
