---
layout: event
lang: ja
title: Jiajun Wu が博士論文の審査に合格
permalink: /ja/news/2026-jiajun-wu-phd-defense/
date: 2026-11-23
display_date: 2026年11月23日
description: "DENOS Lab の博士候補者 Jiajun Wu は、2026年11月23日にカルガリー大学で博士論文 Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment の審査に合格しました。"
hero: /images/news/20261123-gerry-phd-defence/defense-committee.jpg
hero_alt: "Steve Drew 博士と審査委員会のメンバーの隣で親指を立てる Jiajun Wu。背後には Zoom で参加した遠隔の審査委員が映し出されています"
hero_caption: "右から 2 人目は博士論文審査を終えた Jiajun Wu。中央の Steve Drew 博士、会場と Zoom で参加した審査委員会とともに。"
---
【カルガリー】DENOS Lab の博士候補者 [Jiajun Wu](/ja/team/jiajun-wu/) は、11 月 23 日の月曜日、カルガリー大学シューリック工学部電気・ソフトウェア工学科で博士論文の審査に合格し、DENOS Lab で初めての博士号取得者となりました。

博士論文 *Federated Learning for Internet of Things: Budget-aware Training and Reliable Deployment* は、実践的な問題から出発しています。連合学習（FL）は、モノのインターネット（IoT）デバイスがデータをデバイス上に置いたまま一つの共有モデルを学習することを可能にしますが、こうしたデバイスの多くはバッテリーで動作し、バッテリー、プロセッサー、無線リンクのごく一部しか学習に割けません。本論文はその予算を最重要の制約として扱い、学習ラウンドから最終的にモデルを動かすデバイスまで、モデルの一生を追いかけます。

第 1 部は、エネルギーの制約のもとで精度を犠牲にせず学習を長続きさせる方法を探ります。FedLE はモデルの類似度に基づいてデバイスを一度だけグループ分けし、各グループ内でバッテリー残量の多いデバイスを優先することで、ネットワークをより多くのラウンドにわたって稼働させます。そのジャーナル拡張版である FedBCS は、各デバイスをモデルの最終層からプロファイリングし、精度と稼働寿命をトレードオフする設定を追加しています。第 2 部は、予算の少ないデバイスが完全に脱落し、グローバルモデルが残った予算の多いデバイスの方へ偏ってしまう問題に取り組みます。Slack はサーバーがどのデバイスを選ぶかを決め、すべてのデータグループが各ラウンドで一定の割合を確保できるようにします。FedSlack はクラスターごとに偏りを補正して、離脱したデバイスも引き続き反映されるようにし、FedAvg の収束速度を保ちながら、検証したすべての FedAvg 構成で最高の平均精度を達成しました。

第 3 部は学習後のモデルを追います。FL-MAESTRO は大規模言語モデルのエージェントを用いて、各ラウンドのトポロジー、クライアントのリソース、集約を実行時に計画し、同等の精度でラウンドの無駄なエネルギーをベースラインのごく一部にまで削減します。Quantize with Care は、導入のために圧縮されたモデルを改めて監査します。LegitOnEdge ベンチマークは、言語モデルのエージェントをそれを動かすボードと合わせて評価し、同じモデルがワークステーションでは成功しても組み込みデバイスでは破綻しうることを示しています。

これらの研究は、ACM Computing Surveys、IEEE ICC、IEEE GLOBECOM、IEEE AIoT、NeurIPS SLM-Agents ワークショップで筆頭著者論文として発表されており、さらに複数のジャーナル論文が査読中です。

{% include figure.html src="/images/news/20261123-gerry-phd-defence/defense-with-supervisor.jpg" alt="Drew 博士の研究室の本棚の前に並んで立つ Jiajun Wu と Steve Drew 博士" caption="指導教員の Steve Drew 博士と Jiajun Wu。" class="event-figure--portrait" %}

Jiajun の研究は博士論文の枠を越えて臨床意思決定支援にも及び、研究室で救急部門向けの患者カルテ要約と小規模言語モデルのベンチマーク評価を率いています。研究室一同、彼が博士課程を通じて築き上げた成果を誇りに思います。Wu 博士、おめでとうございます！
