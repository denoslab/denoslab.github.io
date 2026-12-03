---
layout: event
lang: ja
title: Hossein KhademSohi が博士論文の審査に合格
permalink: /ja/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 2026年11月26日
description: "DENOS Lab の博士候補者 Hossein KhademSohi は、2026年11月26日にカルガリー大学で博士論文 Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems の審査に合格しました。"
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: "Zoom でつながった遠隔の審査委員が映し出されたスクリーンの前で、Steve Drew 博士や研究室メンバーと並んで笑顔を見せる Hossein KhademSohi"
hero_caption: "中央は博士論文審査を終えた Hossein KhademSohi。右から 2 人目の Steve Drew 博士、研究室メンバー、Zoom で参加した審査委員会とともに。"
---
【カルガリー】DENOS Lab の博士候補者 [Hossein KhademSohi](/ja/team/hossein-khademsohi/) は、11 月 26 日の木曜日、カルガリー大学シューリック工学部電気・ソフトウェア工学科で博士論文の審査に合格しました。Steve Drew 博士と Hadi Hemmati 博士の共同指導を受けた KhademSohi は、DENOS Lab にとって 2 人目の博士号取得者となります。

博士論文 *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems* は、デバイスごとにメモリ、計算能力、データが異なるという事実から出発しています。完全なネットワークは小型デバイスには負荷が大きすぎることがあり、また連合学習（FL）では、ともに学習するクライアントが送る更新が共有モデルに与える貢献は均等ではありません。その貢献を測ることは時間がかかり、正確に行うのも困難です。本論文は、それをいかに効率よく測り、その結果に基づいて誰が学習に参加し、どのモデルを学習し、その更新をどれだけ重視するかを決める方法を探究しています。

最初の研究は単一のデバイスを対象とします。SelfXit は、固定された事前学習済みモデルがラベルなし入力に対して出す出力から早期終了を学習し、ニューラルアーキテクチャ探索（NAS）で終了部の構造を選択することで、予測に十分な確信が得られた時点で入力がネットワークを抜けられるようにします。CIFAR-100 上の ResNet-50 では、精度の低下を 2 ポイント未満に抑えながら演算量を 58% 削減し、導入後にラベル付きデータを必要としません。2 つ目の研究 FedOwen は、多数のクライアントが一つのモデルを学習する場面を扱います。クライアントのアップロードのあらゆる組み合わせを Shapley 値で評価すると、その計算量はクライアント数に対して指数関数的に増大します。そこで FedOwen は Owen サンプリングで組み合わせを抽出し、重複するスコアを再利用し、その結果を、貢献の履歴とあまり選ばれないクライアントの探索とを両立させる多腕バンディットに入力します。30 のデータセットと分割設定のうち 28 で、最も高い最終精度を達成しました。

3 つ目の研究 SNOWFL は、すべてのクライアントが同じモデルを学習できるわけではない状況を扱います。モデルサイズの各階層と、その中の各クライアントに貢献度を割り当て、それに基づいて参加者を選び、モデルサイズを割り当て直します。検証した 8 つの設定すべてで、7 つのベースラインすべてを上回る平均精度を達成しました。4 つ目の研究は、この考え方を実際のソフトウェア開発の課題に応用し、複数の企業が自社のコードを非公開に保ったまま、自動プログラム修復のための LoRA アダプターを共同でファインチューニングします。測定した貢献度に応じて各アダプターに重みを付けることで、Gemma-3-27B は SWE-bench-Live で 25 件の課題を解決し、ベースラインの 20 件に対して相対的に 25% の向上を示しました。

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="DENOS Lab の机の間に並んで立つ Hossein KhademSohi と Steve Drew 博士" caption="指導教員の Steve Drew 博士と Hossein KhademSohi。" class="event-figure--portrait" %}

Hossein のその他の業績には、Transactions on Machine Learning Research（TMLR）に掲載された SelfXit や、ACM MMSys で発表したモデル非依存型の連合ビデオ超解像手法 FedVSR があります。研究室一同、彼が博士課程を通じて築き上げた成果を誇りに思います。KhademSohi 博士、おめでとうございます！
