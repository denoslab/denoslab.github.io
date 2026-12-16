---
layout: event
lang: ko
title: "Jialin Yang, 애틀랜타 NeurIPS 2026에서 D-RPC 발표"
seo_title: "Jialin Yang, 애틀랜타 NeurIPS 2026에서 Structural Rationale Distillation 발표"
permalink: /ko/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: "2026년 12월 9일"
description: "DENOS Lab 박사과정 학생 Jialin Yang이 애틀랜타에서 열린 NeurIPS 2026에서 공동 제1저자인 미시간 대학교의 Jiankun Wang과 함께 Structural Rationale Distillation via Reasoning Space Compression을 발표했습니다."
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "NeurIPS 명찰을 목에 걸고 D-RPC 포스터 옆에 서 있는 Jialin Yang, 뒤로 파이프라인 도식과 결과 표가 보인다"
hero_caption: "D-RPC 포스터 옆의 Jialin Yang."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">arXiv에서 D-RPC 프리프린트 읽기</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">NeurIPS 2026 프로그램에서 논문 보기</a>
</p>

애틀랜타. DENOS Lab 박사과정 학생 [Jialin Yang](/ko/team/jialin-yang/)이 이달 애틀랜타에서 열린 NeurIPS 2026에서 연구실의 논문 [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139)을 발표했습니다. Conference on Neural Information Processing Systems, 즉 NeurIPS는 인공지능 연구 분야에서 경쟁이 가장 치열한 학회 중 하나입니다. Yang은 공동 제1저자인 미시간 대학교의 Jiankun Wang과 함께 포스터 앞에 서서, 교사 모델이 비슷한 문제를 매번 같은 방식으로 설명할 때 소형 언어 모델이 더 잘 추론하도록 학습하는 과정을 방문자들에게 설명했습니다.

[9월에 본회의에 채택된](/ko/news/2026-neurips-d-rpc/) 이 논문은 대규모 언어 모델(LLM)을 소형 모델로 증류하는 방식을 다룹니다. 작은 학생 모델은 보통 대형 교사 모델이 작성한 수천 개의 풀이 과정으로 학습하는데, 교사 모델이 비슷한 두 문제를 같은 방식으로 푸는 경우는 드뭅니다. 연구팀의 방법인 추론 경로 압축을 통한 증류, 즉 D-RPC는 학생 모델을 학습시키기 전에 교사 모델의 추론 구조를 재사용 가능한 추론 경로로 이루어진 압축된 경로 은행으로 압축합니다. 새로운 문제마다 교사 모델이 알맞은 경로를 검색해 그 경로를 따르므로, 비슷한 문제는 비슷한 설명을 얻고 학생 모델은 재사용할 수 있는 전략을 배웁니다.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="NeurIPS 포스터 전시장의 A410 게시판에 붙은 연구 포스터 Structural Rationale Distillation via Reasoning Space Compression의 양옆에 서 있는 Jialin Yang과 Jiankun Wang" caption="애틀랜타 NeurIPS 2026에서 포스터와 함께한 왼쪽의 박사과정 학생 Jialin Yang과 공동 제1저자인 미시간 대학교의 Jiankun Wang." %}

포스터에는 핵심 결과가 담겼습니다. Meta의 Llama 3.1 8B Instruct를 학생 모델로 썼을 때 D-RPC는 수학과 상식 추론 벤치마크 다섯 개에서 평균 73.75%를 기록해 표준 사고 사슬 증류의 70.16%를 웃돌았습니다. 훨씬 작은 Qwen 3 1.7B에서는 경시대회 수준의 MATH 벤치마크 정확도를 49.21%에서 59.72%로 끌어올렸습니다. 논문의 PAC-Bayes 분석이 예측한 대로 중간 크기의 은행이 가장 좋은 성능을 보였습니다.

Yang은 연구실장 [Steve Drew 박사](/ko/team/steve-drew/)의 지도와 Henry Leung 박사의 공동 지도를 받고 있으며, 두 사람 모두 이 논문의 공저자입니다. 나머지 저자는 미시간 대학교의 Jiayu Zhou 박사와 11월에 연구실에서 [박사 학위논문 심사를 통과한](/ko/news/2026-jiajun-wu-phd-defense/) [Jiajun "Gerry" Wu 박사](/ko/team/jiajun-wu/)입니다. Yang은 학회를 마친 뒤 쓴 글에서 두 지도교수의 "끊임없는 지원과 격려, 그리고 가르침"에, Zhou 박사가 "이 연구 내내 보여 준 통찰력 있는 지도"에, 그리고 Wang과 Wu의 기여와 협력에 감사를 전했습니다.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="A410 게시판의 D-RPC 포스터 앞에서 미소 지으며 엄지를 들어 보이는 Jiankun Wang" caption="포스터 앞에 선 공동 제1저자, 미시간 대학교의 Jiankun Wang." %}

Yang은 "전 세계에서 온 연구자들과 교류하고, 아이디어를 나누고, AI의 최신 발전을 배울 수 있었던 보람찬 경험이었습니다"라고 썼습니다. 그는 포스터를 찾아와 의견을 나눠 준 모든 분께도 감사를 전하며, 이 연구를 이어 가고 새로운 협력 기회를 모색하기를 기대한다고 밝혔습니다.

D-RPC는 대형 모델의 추론을 소형 모델로 압축하는 Yang의 연구 프로그램의 최신 성과이며, 분산 학습, 에이전트 시뮬레이션 및 추론에 관한 연구실의 폭넓은 연구에 속합니다. 추론을 잘하는 소형 모델은 평범한 하드웨어에서, 데이터가 있는 곳 가까이에서 구동될 수 있으며, 이는 연구실의 많은 연구가 이루어지는 의료와 같이 개인정보에 민감한 환경에서 특히 중요합니다. Jialin과 모든 공저자께 축하를 전합니다!
