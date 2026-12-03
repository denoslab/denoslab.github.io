---
layout: event
lang: ja
title: DENOS Lab の論文 3 本が神戸で開催の IEEE AIoT 2026 に採録
seo_title: DENOS Lab の論文 3 本が神戸の IEEE AIoT 2026 に採録
permalink: /ja/news/2026-ieee-aiot/
date: 2026-10-16
display_date: 2026年10月16日
description: "DENOS Lab の論文 3 本が、神戸で開催される 2026 IEEE Annual Congress on Artificial Intelligence of Things に採録されました。Yunkai Bao による不安定な接続下での分散型軌道予測、Jiajun Wu による連合アンラーニングの安全な量子化境界、Farhan Abbas による LLM を用いたエッジ連合継続学習における破滅的忘却の監視に関する研究です。"
hero: /images/news/20261016-ieee-aiot/kobe-harbour.jpg
hero_alt: "ライトアップされた観覧車、神戸ポートタワー、Mosaic のショッピングモール、街のスカイラインが水面に映る神戸ハーバーランドの夜景"
hero_caption: "IEEE AIoT 2026 は 12 月 14 日から 16 日まで、神戸の神戸ポートピアホテルで開催されます。画像は会議ウェブサイトより。"
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://www.ieee-aiot.org/2026/" target="_blank" rel="noopener">IEEE AIoT 2026 ウェブサイト</a>
</p>

【カルガリー】DENOS Lab の論文 3 本が、12 月 14 日から 16 日まで神戸で開催される 2026 IEEE Annual Congress on Artificial Intelligence of Things（IEEE AIoT）に採録されました。IEEE が技術協賛するこの会議には、機械学習とセンサー、車両、エッジデバイスのネットワークが交わる領域で研究する人々が集まります。DENOS Lab の 3 本の論文は、いずれも同じ実践的な問いに異なる角度から取り組んでいます。学習システムが動作するデバイスが小型で、接続が途切れがちで、あるいは気づかないうちに故障しているとき、システムはどのように動き続けられるのか、という問いです。

1 本目の論文 *Decentralized Maneuver-Prototype Gossip for Trajectory Prediction under Intermittent Connectivity and Faulty Nodes* は、博士課程学生 [Yunkai Bao](/ja/team/yunkai-bao/) が筆頭著者で、Xin Wang 博士と研究室主宰の [Steve Drew 博士](/ja/team/steve-drew/)との共著であり、ECFIoT トラックに採録されました。周囲の車両やロボットが次にどこへ動くかを予測することは、エージェント同士が互いに学び合えれば容易になりますが、一般的な方法は、すべてのノードが報告を送る中央サーバーを置くことです。Bao の研究ではその代わりに、情報が 1 ホップずつ広がるピアツーピアのプロトコルであるゴシップを通じて、ノードが運転操作のコンパクトなプロトタイプを近隣のノードと直接交換します。そして、リンクが途切れたりつながったりし、一部のノードが誤った情報を送る状況で、その交換がどれだけ持ちこたえるかを検証しています。これは、デバイスが実際にどの程度の頻度で到達可能かを考慮した連合学習に関する Bao の研究を発展させたものです。

{% include figure.html src="/images/news/20261016-ieee-aiot/ieee-iot-logos.png" alt="IEEE のロゴと IEEE Internet of Things のロゴ" caption="IEEE AIoT 2026 は IEEE が技術協賛し、IEEE Internet of Things の名を掲げて開催されます。" link="none" %}

2 本目の論文 *Quantize with Care: Mapping the Safe-Deployment Boundary for Federated Unlearning on AIoT* は、博士候補者の [Jiajun "Gerry" Wu](/ja/team/jiajun-wu/) が筆頭著者で、Xiaoguang Niu、Henry Leung 博士、Drew との共著であり、STPAioT トラックに採録されました。連合アンラーニングは、多数のデバイスにまたがって学習したモデルに、ある参加者の貢献を忘れさせる技術で、プライバシー規則がますますこれを求めるようになっています。量子化はモデルを小さくし、小型デバイスに載せられるようにします。Wu の論文は、アンラーニングの信頼性が損なわれる前にモデルをどこまで量子化できるかを問い、2 つの技術を安全に併用できる境界を明らかにしています。

3 本目の論文 *LLM Monitoring for Catastrophic Forgetting in Edge Federated Continual Learning* は、2026 年に夏季インターンとして研究室に加わった [Farhan Abbas](/ja/team/farhan-abbas/) が筆頭著者で、Wu、Drew との共著であり、AAI トラックに採録されました。エッジで新しいデータの流れから学び続けるモデルは、すでに身につけた知識を上書きしてしまいがちで、この失敗は破滅的忘却と呼ばれます。連合学習の環境では、すべてのデータを持つ者がいないため、この損失に気づくのは困難です。本論文は大規模言語モデルに監視役を担わせ、学習の過程で忘却が進んでいる兆候を見張らせます。

3 本の論文は、研究室の[連合学習研究](/ja/projects/federated-learning-edge-orchestration/)と、分散学習、エージェント型シミュレーションと推論にわたるより広い研究プログラムをともに発展させるものです。いずれも、不安定な接続、限られたメモリ、変化するデータという実際のデバイスの制約を、前提から外してよい不便ではなく、解くべき問題として扱っています。チームは 12 月に神戸でこれらの研究を発表します。
