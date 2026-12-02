---
layout: event
lang: ko
title: "Jiajun Wu, 박사 학위논문 심사 통과"
permalink: /ko/news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: "2026년 11월 23일"
description: "DENOS Lab 박사 후보생 Jiajun Wu가 2026년 11월 23일 캘거리 대학교에서 Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment를 주제로 한 박사 학위논문 심사를 성공적으로 통과했습니다."
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: "Steve Drew 박사와 심사위원들 곁에서 엄지를 치켜든 Jiajun Wu, 뒤로는 Zoom으로 참여한 원격 심사위원들이 투사되어 있다"
hero_caption: "박사 학위논문 심사를 마친 뒤 가운데의 Steve Drew 박사, 현장 및 Zoom으로 참여한 심사위원들과 함께한 오른쪽에서 두 번째의 Jiajun Wu."
---
캘거리. DENOS Lab 박사 후보생 [Jiajun Wu](/ko/team/jiajun-wu/)가 11월 23일 월요일 캘거리 대학교 슐릭 공과대학 전기 및 소프트웨어 공학과에서 박사 학위논문 심사를 성공적으로 통과했습니다. 그는 DENOS Lab의 첫 번째 박사 졸업생이 됩니다.

그의 학위논문 *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment*는 현실적인 문제에서 출발합니다. 연합 학습(FL)은 사물인터넷(IoT) 기기들이 데이터를 기기에 그대로 둔 채 하나의 공유 모델을 학습할 수 있게 해 주지만, 이러한 기기 중 상당수는 배터리로 작동하며 배터리, 프로세서, 무선 링크의 일부만을 학습에 쓸 수 있습니다. 논문은 이 예산을 최우선 제약으로 다루며, 학습 라운드부터 최종적으로 모델을 서비스하는 기기에 이르기까지 모델의 전 생애를 따라갑니다.

첫 번째 부분은 정확도를 희생하지 않으면서 에너지 제약 아래 학습을 오래 지속하는 방법을 다룹니다. FedLE는 모델 유사도에 따라 기기를 한 번 그룹화하고 각 그룹에서 배터리가 더 많이 남은 기기를 우선 선택해 네트워크가 더 많은 라운드 동안 유지되도록 하며, 이를 확장한 저널 논문 FedBCS는 각 기기를 모델의 마지막 층으로 프로파일링하고 정확도와 수명 사이의 균형을 조절하는 설정을 추가합니다. 두 번째 부분은 예산이 적은 기기들이 영구히 이탈하여 전역 모델이 남아 있는 예산이 많은 기기 쪽으로 편향되는 문제를 다룹니다. Slack은 모든 데이터 그룹이 매 라운드에 일정한 몫을 유지하도록 서버가 선택할 기기를 결정하고, FedSlack은 클러스터별로 편향을 보정하여 이미 떠난 기기도 계속 반영되도록 함으로써 FedAvg의 수렴 속도를 유지하면서 시험한 모든 FedAvg 구성에서 가장 높은 평균 정확도를 달성했습니다.

세 번째 부분은 학습 이후의 모델을 따라갑니다. FL-MAESTRO는 대규모 언어 모델 에이전트를 활용해 매 라운드의 토폴로지, 클라이언트 자원, 집계 방식을 실행 중에 계획하며, 같은 정확도에서 낭비되는 라운드 에너지를 기준 방법의 일부 수준으로 줄입니다. Quantize with Care는 배포를 위해 압축된 모델을 다시 감사하며, LegitOnEdge 벤치마크는 언어 모델 에이전트를 그것을 구동하는 보드와 함께 평가하여 같은 모델이 워크스테이션에서는 성공하고 임베디드 기기에서는 무너질 수 있음을 보여 줍니다.

이 연구들은 ACM Computing Surveys, IEEE ICC, IEEE GLOBECOM, IEEE AIoT, NeurIPS SLM-Agents 워크숍에 제1저자 논문으로 게재되었으며, 추가 저널 논문들이 심사 중입니다.

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Drew 박사 연구실의 책장 앞에 함께 선 Jiajun Wu와 Steve Drew 박사" caption="지도교수 Steve Drew 박사와 함께한 Jiajun Wu." class="event-figure--portrait" %}

Jiajun의 연구는 학위논문을 넘어 임상 의사결정 지원 분야로까지 이어지며, 그는 응급실을 위한 연구실의 환자 차트 요약 및 소형 언어 모델 벤치마킹 연구를 이끌고 있습니다. 연구실 구성원 모두가 그가 박사과정 동안 일궈 낸 성과를 자랑스럽게 여깁니다. Wu 박사님, 축하드립니다!
