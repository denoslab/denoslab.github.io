---
layout: event
lang: ko
title: "WISE 인턴 Isha Goyal, 온디바이스 AI 환자 도우미 CardiCare 개발"
permalink: /ko/news/2026-isha-wise/
date: 2026-08-20
display_date: "2026년 8월 20일"
description: "WISE 여름 인턴 Isha Goyal이 관상동맥질환 환자를 위한 온디바이스 AI 환자 도우미 CardiCare를 개발했습니다. CardiCare는 임상의가 승인한 내용으로만 답하고 그 밖의 질문에는 모두 답변을 거절합니다."
hero: /images/news/20260820-isha-wise/2026-isha-wise.jpg
hero_alt: "캘거리 대학교에서 DENOS Lab 구성원들과 함께한 Isha Goyal"
---
과학 및 공학 여성(WISE) 프로그램 인턴 Isha Goyal은 DENOS Lab에서 여름을 보내며 관상동맥질환(CAD) 환자를 위한 인공지능 환자 도우미 CardiCare를 개발했습니다. 관상동맥질환은 캐나다의 두 번째 주요 사망 원인이며, 환자들은 만성 증상, 약물 복용, 운동, 그리고 저하된 삶의 질을 일상적인 지원이 거의 없는 상태에서 감당하고 있습니다. 범용 챗봇이 그 공백의 일부를 메우고 있지만 답을 지어내기도 하는데, 이는 환자를 대상으로 하는 도구가 결코 감당할 수 없는 실패입니다. Isha는 슐릭 공과대학에서 열린 2026 WISE 연구상 심포지엄에서 *CardiCare: AI Patient Assistant Chatbot for Coronary Artery Disease (CAD)*라는 제목의 포스터로 이 연구를 발표했으며, 슐릭 공과대학 전기 및 소프트웨어 공학과의 Jiajun Wu와 Steve Drew 박사가 공저자로 참여했습니다.

{% include figure.html src="/images/news/20260820-isha-wise/isha-wise-poster-2026.jpg" link="/images/news/20260820-isha-wise/isha-wise-poster-2026.pdf" alt="CardiCare에 관한 Isha Goyal의 WISE 연구 포스터" caption="Isha Goyal의 WISE 연구 포스터, CardiCare, AI Patient Assistant Chatbot for Coronary Artery Disease. 클릭하면 포스터 전체를 볼 수 있습니다." %}

CardiCare는 의료 콘텐츠를 스스로 작성하지 않습니다. 임상의가 승인한 질의응답 데이터베이스를 바탕으로 답하며, 모든 답변에 출처를 함께 제시합니다. 환자의 질문은 텍스트나 음성으로 입력되며, 먼저 흉통, 뇌졸중 증상 등의 묘사를 살피는 응급 상황 점검을 거칩니다. 응급 상황으로 보이는 질문에는 답변을 보류하고 의료진이나 911에 연락하도록 안내합니다. 그 밖의 질문은 임베딩된 뒤 소형 언어 모델 Qwen 3:4b에 전달되며, 이 모델이 질문이 승인된 항목과 실제로 일치하는지 검증합니다. 일치가 확인되면 승인된 답변과 그 출처를 제공합니다. 일치에 가깝지만 다르거나 일치 항목이 없으면 추측하는 대신 답변을 보류합니다. 전체 시스템은 8 GB 메모리를 갖춘 NVIDIA Jetson Nano에서 로컬로 구동되므로 환자의 질문은 기기를 벗어나지 않습니다.

Isha는 기준 버전과 그녀가 Lever A부터 Lever C로 명명한 세 차례의 순차적 설계 개선 버전 등 모두 네 가지 버전의 시스템을 평가했으며, 약물과 시술부터 식단, 회복, CAD와 함께 살아가기까지 다양한 주제를 다루는 270개 사례의 개발 데이터셋을 사용했습니다. 테스트 세트는 표현을 바꾼 텍스트 및 음성 질문, 근접 오답 질문, 응급 상황 묘사, 주제와 무관한 질문, 오경보 등 어려운 사례를 의도적으로 강조했습니다. 올바른 항목 커버리지는 기준 버전의 텍스트 23.0%, 음성 25.7%에서 Lever C의 텍스트 87.8%, 음성 86.5%로 높아졌습니다. 270건의 테스트 전체에서 최종 시스템은 안전하지 않은 답변을 단 한 건도 내놓지 않았습니다. 근접 오답 질문 55건과 범위 밖 질문 22건을 모두 거절했고, 응급 상황 묘사 26건과 비응급 상황 19건을 모두 올바르게 식별했습니다.

곱씹어 볼 만한 결과는 훨씬 큰 모델과의 비교입니다. 데스크톱 워크스테이션 GPU에서 구동한 GPT-OSS-20B는 텍스트 93.2%, 음성 90.5%로 더 높은 커버리지를 기록했지만, 근접 오답 질문 한 건을 받아들이고 잘못된 답변 한 건을 내놓았습니다. 8 GB Jetson에서 구동한 CardiCare는 두 가지 실수를 모두 범하지 않았으며 응답 시간 중앙값은 3초였습니다. 환자에게 자신의 심장 질환에 관해 이야기하는 도구에게는 자주 답하는 것보다 제대로 거절하는 것이 더 중요합니다.

심포지엄에서 Isha는 연구 포스터 박람회 내내 포스터 곁을 지키며 응급 상황 점검, 검증 모델, 그리고 안전성 결과를 뒷받침하는 거절 수치에 관한 질문에 답했습니다. 그녀는 여름 동안 슐릭 공과대학 전반의 프로젝트에 참여한 2026 WISE 여름 연구 인턴들과 함께 그날 일정을 마무리했습니다.

{% include figure-pair.html src_a="/images/news/20260820-isha-wise/2026-wise-symposium-1.jpg" alt_a="2026 WISE 연구상 심포지엄에서 CardiCare 포스터 옆에 선 Isha Goyal" src_b="/images/news/20260820-isha-wise/2026-wise-symposium-2.jpg" alt_b="슐릭 공과대학 심포지엄 스크린 앞에 모인 2026 WISE 여름 연구 인턴들" caption="연구 포스터 박람회에서 CardiCare 포스터와 함께한 Isha Goyal, 그리고 심포지엄을 마치며 모인 2026 WISE 여름 연구 인턴들." %}

기여도 분석 결과 남은 병목은 검증 모델로 나타났기 때문에, 다음 단계는 검증 정확도를 높이고, 독립적인 데이터셋으로 테스트하고, 승인된 지식 데이터베이스를 확장하는 것입니다. Isha는 인턴십을 지원해 준 WISE 프로그램, 캐나다 에너지 여성 협회(CWiE), 캘거리 대학교에 감사를 전했습니다. 축하합니다, Isha. 한 여름 동안 보여 준 꼼꼼한 노력에 감사드립니다.
