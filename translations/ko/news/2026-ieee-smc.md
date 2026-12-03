---
layout: event
lang: ko
title: "Ruili Xu의 에이전트 기반 산불 대피 시뮬레이션 연구, IEEE SMC 2026에서 발표"
permalink: /ko/news/2026-ieee-smc/
date: 2026-10-07
display_date: "2026년 10월 7일"
description: "Steve Drew 박사가 워싱턴주 벨뷰에서 열린 2026 IEEE International Conference on Systems, Man, and Cybernetics에서 DENOS Lab 입학 예정 학생 Ruili Xu의 초록 논문을 발표했습니다. 이 연구는 연구실의 산불 대피 시뮬레이터를 LLM 에이전트 소셜 시뮬레이션 프레임워크인 OASIS와 연결하여 공식 경보, 이웃의 행동, 추천 알고리즘이 주민의 대피 시점에 어떤 영향을 미치는지 분석합니다."
hero: /images/news/20261007-ieee-smc/steve-drew-smc-banner.jpg
hero_alt: "IEEE International Conference on Systems, Man, and Cybernetics, Human-Centric Intelligence Shaping the Digital Future, October 4 to 7, 2026, Bellevue, WA, USA라고 적힌 IEEE SMC 2026 배너 앞에 선 Steve Drew 박사"
hero_caption: "워싱턴주 벨뷰의 IEEE SMC 2026 현장에서 10월 7일 초록 논문을 발표한 Steve Drew 박사."
---
워싱턴주 벨뷰. DENOS Lab 연구실장 [Steve Drew 박사](/ko/team/steve-drew/)는 이달 시애틀 지역을 방문해 10월 4일부터 7일까지 Hyatt Regency Bellevue에서 "Human-Centric Intelligence: Shaping the Digital Future"를 주제로 열린 [2026 IEEE International Conference on Systems, Man, and Cybernetics](https://www.ieeesmc2026.org/)(SMC)에 참석했습니다. 학회 마지막 날 오후 그는 DENOS Lab 입학 예정 학생 [Ruili Xu](/ko/team/ruili-xu/)가 완성하고 Drew 박사가 공저자로 참여한 초록 논문 *Simulating Socially Mediated Wildfire Evacuation Decisions with LLM Agents*를 발표했습니다.

이 발표는 10월 7일 수요일 WeB12 세션의 첫 순서였으며, 학회의 Social simulations, Artificial Social Intelligence, Generative AI 주제에 속했습니다. 연구의 출발점은 한 가구가 산불을 피해 대피할지 여부가 불길 자체만으로 결정되지 않는다는 사실입니다. 공식 경보, 이웃의 행동, 소셜 미디어에 올라오는 내용이 모두 결정을 어느 한쪽으로 이끕니다. 기존 대피 시뮬레이터는 교통, 경로 선택, 출발 시점을 잘 다루지만 주민의 대피 여부는 대개 고정된 규칙으로 정하며, 고정된 규칙으로는 분 단위로 바뀌고 다른 사람을 거쳐 전해지는 정보에 사람들이 어떻게 반응하는지를 따라갈 수 없습니다.

{% include figure.html src="/images/news/20261007-ieee-smc/smc-conference-banners.jpg" alt="학회장에 세워진 두 개의 배너. 하나는 AICA 2026 Competition, 다른 하나는 기조연설자 Mengchu Zhou, Danielle Belgrave, Hiroshi Ishiguro를 소개하는 IEEE SMC 2026 배너" caption="Hyatt Regency Bellevue의 학회 배너. SMC 2026 기조연설은 Mengchu Zhou, Danielle Belgrave, Hiroshi Ishiguro가 맡았습니다." class="event-figure--portrait" %}

이 연구는 연구실이 자체 개발한 산불 대피 시뮬레이터 [AgentEvac](/ko/projects/agent-evac/)을 대규모 소셜 미디어 플랫폼 시뮬레이션을 위한 오픈 LLM 에이전트 프레임워크인 OASIS와 연결합니다. 각 주민은 공식 발표를 읽고, 이웃의 행동을 지켜보고, 플랫폼 추천 알고리즘이 골라 준 게시물을 받아 본 뒤 대피 여부와 시점을 결정하는 LLM 에이전트가 됩니다. 이 조합을 통해 연구팀은 교통 엔지니어가 아닌 주민의 관점에서 대피를 연구할 수 있습니다.

2023년 산불 당시 대피가 이루어진 노바스코샤주 교외 지역 Tantallon과 Halifax를 모델로 한 시나리오의 단일 실행 예비 결과는 연구팀이 애초에 찾으려 하지 않았던 사실을 보여 줍니다. 시뮬레이션상의 대피 시점은 플랫폼이 사용한 추천 정책 못지않게 기반 언어 모델의 선택에 따라 크게 달라졌습니다. LLM 에이전트로 비상 소통 전략을 검증하려는 이들에게 이는 새겨 둘 만한 경고입니다. 어떤 정책에 대한 결론이 부분적으로는 에이전트를 구동하는 모델에 대한 결론일 수 있기 때문입니다.

이 초록 논문은 Xu가 DENOS Lab에서 보낸 여름에서 비롯되었으며, Xu가 대학원생으로 연구실에 합류하면서 연구도 계속 이어집니다. 이 연구는 분산 학습, 에이전트 시뮬레이션 및 추론에 관한 연구실의 연구를 확장하며, AgentEvac은 이미 보호 행동 결정 모델(PADM)을 따르는 LLM 기반 가구를 SUMO 교통 시뮬레이션과 결합하고 있습니다. 그 위에 사회적 계층을 더하면 더 어려운 질문이 제기됩니다. 재난 중에 한 공동체가 스스로 공유하는 정보가 그 공동체의 대피 속도를 어떻게 바꾸는가 하는 질문입니다.
