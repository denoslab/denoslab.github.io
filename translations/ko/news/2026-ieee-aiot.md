---
layout: event
lang: ko
title: "DENOS Lab 논문 3편, 고베 IEEE AIoT 2026에 채택"
seo_title: "DENOS Lab 논문 3편, 일본 고베 IEEE AIoT 2026에서 발표"
permalink: /ko/news/2026-ieee-aiot/
date: 2026-10-16
display_date: "2026년 10월 16일"
description: "DENOS Lab 논문 3편이 일본 고베에서 열리는 2026 IEEE Annual Congress on Artificial Intelligence of Things에 채택되었습니다. Yunkai Bao는 연결 장애 상황에서의 탈중앙화 궤적 예측을, Jiajun Wu는 연합 언러닝을 위한 안전한 양자화 경계를, Farhan Abbas는 엣지 연합 지속 학습에서 LLM을 활용한 파국적 망각 모니터링을 각각 주도했습니다."
hero: /images/news/20261016-ieee-aiot/kobe-harbour.jpg
hero_alt: "불을 밝힌 대관람차, 고베 포트 타워, 모자이크 쇼핑몰, 그리고 수면에 비친 도시 스카이라인이 어우러진 고베 항구의 야경"
hero_caption: "IEEE AIoT 2026이 12월 14일부터 16일까지 고베 포트피아 호텔에서 열리는 일본 고베. 이미지 출처는 학회 웹사이트입니다."
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.ieee-aiot.org/2026/" target="_blank" rel="noopener">IEEE AIoT 2026 웹사이트</a>
</p>

캘거리. DENOS Lab의 논문 3편이 12월 14일부터 16일까지 일본 고베에서 열리는 2026 IEEE Annual Congress on Artificial Intelligence of Things(IEEE AIoT)에 채택되었습니다. IEEE가 기술 공동 후원하는 이 학회는 머신러닝과 센서, 차량, 엣지 기기 네트워크가 만나는 지점을 연구하는 학자들이 모이는 자리이며, DENOS Lab의 세 논문은 서로 다른 각도에서 같은 현실적 질문을 던집니다. 학습 시스템이 구동되는 기기가 작고, 연결이 간헐적이며, 소리 없이 고장 나고 있을 때 시스템은 어떻게 계속 작동할 수 있을까요?

첫 번째 논문 *Decentralized Maneuver-Prototype Gossip for Trajectory Prediction under Intermittent Connectivity and Faulty Nodes*는 박사과정 학생 [Yunkai Bao](/ko/team/yunkai-bao/)가 주도하고 Xin Wang 박사와 연구실장 [Steve Drew 박사](/ko/team/steve-drew/)가 함께했으며, ECFIoT 트랙에 채택되었습니다. 주변 차량이나 로봇이 다음에 어디로 움직일지 예측하는 일은 에이전트들이 서로에게서 배울 수 있을 때 훨씬 쉬워지지만, 일반적인 해법은 모든 노드가 보고하는 중앙 서버를 두는 것입니다. Bao의 연구는 그 대신 노드들이 정보를 한 홉씩 퍼뜨리는 P2P 프로토콜인 가십을 통해 주행 기동의 압축된 프로토타입을 이웃과 직접 교환하도록 하고, 링크가 끊겼다 이어졌다 하고 일부 노드가 잘못된 정보를 보내는 상황에서도 이 교환이 얼마나 견고하게 유지되는지 분석합니다. 이는 기기가 실제로 얼마나 자주 연결 가능한지를 고려하는 연합 학습에 관한 Bao의 연구를 이어 가는 것입니다.

{% include figure.html src="/images/news/20261016-ieee-aiot/ieee-iot-logos.png" alt="IEEE 로고와 IEEE Internet of Things 로고가 나란히 놓인 모습" caption="IEEE AIoT 2026은 IEEE가 기술 공동 후원하며 IEEE Internet of Things의 기치 아래 열립니다." link="none" %}

두 번째 논문 *Quantize with Care: Mapping the Safe-Deployment Boundary for Federated Unlearning on AIoT*는 박사 후보생 [Jiajun "Gerry" Wu](/ko/team/jiajun-wu/)가 주도하고 Xiaoguang Niu, Henry Leung 박사, Drew 박사가 함께했으며, STPAioT 트랙에 채택되었습니다. 연합 언러닝은 여러 기기에서 학습된 모델이 특정 참여자의 기여를 잊도록 하는 기술로, 개인정보 보호 규정이 점점 더 이를 요구하고 있습니다. 양자화는 모델을 작은 기기에 탑재할 수 있도록 크기를 줄이는 기술입니다. Wu의 논문은 언러닝의 신뢰성이 무너지기 전까지 모델을 어디까지 양자화할 수 있는지 묻고, 두 기술을 함께 안전하게 배포할 수 있는 경계를 규명합니다.

세 번째 논문 *LLM Monitoring for Catastrophic Forgetting in Edge Federated Continual Learning*은 2026년 여름 인턴으로 연구실에 합류한 [Farhan Abbas](/ko/team/farhan-abbas/)가 주도하고 Wu와 Drew 박사가 함께했으며, AAI 트랙에 채택되었습니다. 엣지에서 새로운 데이터 스트림으로부터 계속 학습하는 모델은 이미 알고 있던 지식을 덮어쓰는 경향이 있는데, 이러한 실패를 파국적 망각이라고 부릅니다. 연합 환경에서는 누구도 전체 데이터를 보유하지 않기 때문에 이러한 손실을 알아차리기가 어렵습니다. 이 논문은 대규모 언어 모델에 감시자 역할을 맡겨 학습 과정에서 망각이 진행되고 있다는 징후를 포착하도록 합니다.

세 논문은 함께 연구실의 [연합 학습 연구](/ko/projects/federated-learning-edge-orchestration/)와 분산 학습, 에이전트 시뮬레이션 및 추론이라는 더 넓은 연구 프로그램을 확장합니다. 각 논문은 불안정한 연결, 제한된 메모리, 변화하는 데이터 같은 실제 기기의 제약을 없는 것으로 가정할 불편함이 아니라 해결해야 할 문제로 다룹니다. 연구팀은 12월 고베에서 이 연구들을 발표할 예정입니다.
