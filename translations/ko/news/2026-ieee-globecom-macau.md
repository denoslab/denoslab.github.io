---
layout: event
lang: ko
title: "DENOS Lab, 마카오 IEEE GLOBECOM 2026에서 FL-MAESTRO 발표"
seo_title: "마카오 IEEE GLOBECOM 2026에서 발표한 FL-MAESTRO | DENOS Lab"
permalink: /ko/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: "2026년 12월 10일"
description: "Steve Drew 박사가 마카오에서 열린 IEEE GLOBECOM 2026에서 Jiajun Wu 박사가 주도한, 자원이 제한된 연합 학습을 위한 다중 에이전트 LLM 오케스트레이터 FL-MAESTRO를 발표했습니다."
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "IEEE GLOBECOM 2026 인터랙티브 세션의 14번 스테이션에서 셀카를 찍는 Steve Drew 박사, 뒤편 대형 화면에는 FL-MAESTRO 포스터가 떠 있고 노트북에는 논문이 열려 있다"
hero_caption: "마카오에서 열린 IEEE GLOBECOM 2026 인터랙티브 세션의 FL-MAESTRO 스테이션에 선 Steve Drew 박사."
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">arXiv에서 FL-MAESTRO 논문 읽기</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">GitHub에서 코드 받기</a>
</p>

마카오. 연구실장 [Steve Drew 박사](/ko/team/steve-drew/)가 12월 7일부터 11일까지 마카오에서 열린 IEEE GLOBECOM 2026, 즉 IEEE Global Communications Conference에서 DENOS Lab의 논문 [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518)을 발표했습니다. 발표는 12월 10일 목요일 인터랙티브 세션에서 이루어졌으며, 14번 스테이션의 대형 화면에 포스터를 띄우고 자세한 내용을 궁금해하는 방문자를 위해 노트북에 논문을 열어 두었습니다.

이 논문은 11월에 연구실에서 [박사 학위논문 심사를 통과한](/ko/news/2026-jiajun-wu-phd-defense/) [Jiajun "Gerry" Wu 박사](/ko/team/jiajun-wu/)가 주도했습니다. 공저자는 석사과정 학생 [Zirui Wang](/ko/team/zirui-wang/), Qiang Ye 박사, 그리고 Drew 박사로 모두 캘거리 대학교 전기 및 소프트웨어 공학과 소속이며, 여기에 미시간 대학교 정보대학의 Jiayu Zhou 박사가 함께했습니다.

연합 학습(FL)은 휴대전화, 차량, 드론, 센서의 데이터를 옮기지 않고도 이들 기기에 걸쳐 하나의 공유 모델을 학습시킵니다. 실제 엣지 네트워크에서는 기기와 링크가 수시로 끊겼다 이어지므로, 서버는 매 라운드마다 세 가지 문제를 한꺼번에 결정해야 합니다. 통신 토폴로지를 고르고, 각 클라이언트가 얼마나 많은 작업을 할지 정하고, 클라이언트의 업데이트를 결합하는 규칙을 선택해야 합니다. 기존 방법은 셋 중 둘을 고정하고 하나만 조정합니다. 그 대가는 낭비되는 라운드 에너지로 나타납니다. 배터리가 거의 바닥난 클라이언트가 라운드에 참여해 학습과 업로드로 배터리를 다 쓰고는, 업데이트가 쓰이기도 전에 이탈하는 것입니다. 논문의 실험에서 표준 기준 방법은 이런 식으로 라운드 에너지의 30퍼센트 이상을 잃습니다.

FL-MAESTRO는 세 가지 결정을 함께 내립니다. 세 개의 전문 대규모 언어 모델(LLM) 에이전트가 각각 하나의 결정을 분석하고, 코디네이터가 이들의 분석을 하나의 결정으로 종합하며, LLM을 쓰지 않는 실행 가능성 검사가 라운드 실행 전에 그 결정을 확인합니다. 오케스트레이터는 서버의 예측 실패 목록을 읽기 때문에, 업데이트가 결코 집계되지 못할 클라이언트를 미리 제외합니다. 또한 각 클라이언트의 상태를 평이한 텍스트 프로필로 읽으므로, 기기 종류마다 별도의 에너지 모델을 두지 않고도 같은 오케스트레이터를 새로운 종류의 기기로 확장할 수 있습니다.

non-IID CIFAR-10 벤치마크에서 FL-MAESTRO는 에너지를 고려하는 가장 강력한 기준 방법과 같은 수준의 정확도를 내면서, 낭비되는 라운드 에너지를 3분의 1 이상에서 거의 0으로 줄였습니다. 클라우드 모델 GPT-4.1-mini를 NVIDIA DGX Spark에서 로컬로 구동하는 오픈 웨이트 모델 Qwen3.5-35b로 바꿔도 결과는 유지되므로, 오케스트레이터는 클라우드 서비스에 의존하지 않으며 이는 데이터가 현장을 벗어나서는 안 되는 곳에서 중요합니다. 저자들은 세 개의 난수 시드에 걸친 정확도 우위가 통계적으로 유의하다기보다 방향이 일관된 수준이라고 밝혔으며, 더 큰 규모의 배포는 향후 과제로 남겼습니다. 코드는 [GitHub에 공개](https://github.com/denoslab/FL-MAESTRO)되어 있습니다.

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="12월 10일 목요일의 IEEE Internet of Things Journal 편집위원회 회의를 안내하는 IEEE Global Communications Conference 2026 표지판 옆으로 열려 있는 연회장 문" caption="IEEE GLOBECOM 2026에서 IEEE Internet of Things Journal 편집위원회 회의가 열린 회의실." %}

이번 출장에는 편집 봉사 활동도 포함되었습니다. Drew 박사는 IEEE Internet of Things Journal의 부편집장으로, 같은 날 오후 학회 현장에서 열린 이 저널의 편집위원회 회의에 참석했습니다.

FL-MAESTRO는 분산 학습, 에이전트 시뮬레이션 및 추론에 관한 연구실 연구의 두 갈래를 하나로 잇습니다. 연합 학습의 오케스트레이션 자체에 LLM 에이전트를 적용하여, 배터리로 구동되는 엣지 기기에서의 학습이 실제로 쓰이는 업데이트에 에너지를 쓰도록 합니다. Gerry와 모든 공저자께 축하를 전합니다!
