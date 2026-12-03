---
layout: event
lang: ko
title: "Hossein KhademSohi, 박사 학위논문 심사 통과"
permalink: /ko/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: "2026년 11월 26일"
description: "DENOS Lab 박사 후보생 Hossein KhademSohi가 2026년 11월 26일 캘거리 대학교에서 Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems를 주제로 한 박사 학위논문 심사를 성공적으로 통과했습니다."
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: "원격 심사위원들이 참여한 Zoom 화면이 투사된 앞에서 Steve Drew 박사, 연구실 구성원들과 나란히 미소 짓는 Hossein KhademSohi"
hero_caption: "박사 학위논문 심사를 마친 뒤 오른쪽에서 두 번째의 Steve Drew 박사, 연구실 구성원들, Zoom으로 참여한 심사위원들과 함께한 가운데의 Hossein KhademSohi."
---
캘거리. DENOS Lab 박사 후보생 [Hossein KhademSohi](/ko/team/hossein-khademsohi/)가 11월 26일 목요일 캘거리 대학교 슐릭 공과대학 전기 및 소프트웨어 공학과에서 박사 학위논문 심사를 성공적으로 통과했습니다. Steve Drew 박사와 Hadi Hemmati 박사의 공동 지도를 받은 그는 DENOS Lab의 두 번째 박사 졸업생이 됩니다.

그의 학위논문 *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems*는 기기마다 메모리, 연산 능력, 데이터가 다르다는 사실에서 출발합니다. 전체 네트워크는 작은 기기에 너무 큰 부담이 될 수 있으며, 연합 학습(FL)에서 함께 학습하는 클라이언트들이 보내는 업데이트는 공유 모델에 고르게 기여하지 않습니다. 그 기여를 측정하는 일은 느리고 정확히 하기 어려우며, 논문은 이를 어떻게 효율적으로 측정하고, 그 결과로 누가 학습에 참여하고 어떤 모델로 학습하며 각 업데이트가 얼마나 반영될지를 결정할 수 있는지 탐구합니다.

첫 번째 연구는 단일 기기를 다룹니다. SelfXit는 레이블이 없는 입력에 대한 고정된 사전 학습 모델의 출력으로부터 조기 종료를 학습하고, 신경망 구조 탐색(NAS)으로 종료 구조를 선택하여, 예측이 충분히 확실해지는 즉시 입력이 네트워크를 빠져나가도록 합니다. CIFAR-100 기반 ResNet-50에서 정확도 하락을 2%포인트 미만으로 유지하면서 연산량을 58% 줄였으며, 배포 이후에는 레이블 데이터가 전혀 필요하지 않습니다. 두 번째 연구인 FedOwen은 여러 클라이언트가 하나의 모델을 학습하는 상황으로 눈을 돌립니다. 클라이언트 업로드의 모든 조합을 Shapley 값으로 평가하려면 클라이언트 수에 따라 비용이 지수적으로 늘어나므로, FedOwen은 Owen 샘플링으로 조합을 표본 추출하고, 반복되는 점수를 재사용하며, 그 결과를 기여 이력과 드물게 선택된 클라이언트에 대한 탐색 사이의 균형을 잡는 다중 슬롯머신 알고리즘에 입력합니다. FedOwen은 30가지 데이터셋 및 분할 설정 중 28가지에서 가장 높은 최종 정확도를 달성했습니다.

세 번째 연구인 SNOWFL은 모든 클라이언트가 같은 모델을 학습할 수 없는 상황을 다룹니다. 모델 크기의 각 등급과 그 안의 각 클라이언트에 기여도를 부여한 뒤, 그 기여도를 바탕으로 참여자를 선정하고 모델 크기를 재배정하여, 시험한 여덟 가지 설정 모두에서 일곱 가지 기준 방법보다 높은 평균 정확도를 달성했습니다. 네 번째 연구는 이 아이디어를 실제 소프트웨어 과제로 확장하여, 여러 기업이 코드를 비공개로 유지한 채 자동 프로그램 수정을 위한 LoRA 어댑터를 공동으로 미세 조정하도록 합니다. 측정된 기여도에 따라 각 어댑터에 가중치를 부여하자 Gemma-3-27B는 SWE-bench-Live에서 기준 방법의 20건보다 많은 25건의 이슈를 해결해 25%의 상대적 향상을 보였습니다.

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="DENOS Lab의 책상 사이에 함께 선 Hossein KhademSohi와 Steve Drew 박사" caption="지도교수 Steve Drew 박사와 함께한 Hossein KhademSohi." class="event-figure--portrait" %}

Hossein의 그 밖의 연구로는 Transactions on Machine Learning Research(TMLR)에 게재된 SelfXit와 ACM MMSys에 발표된 모델 비의존형 연합 비디오 초해상도 기법 FedVSR이 있습니다. 연구실 구성원 모두가 그가 박사과정 동안 일궈 낸 성과를 자랑스럽게 여깁니다. KhademSohi 박사님, 축하드립니다!
