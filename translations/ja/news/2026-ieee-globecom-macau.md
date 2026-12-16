---
layout: event
lang: ja
title: DENOS Lab がマカオの IEEE GLOBECOM 2026 で FL-MAESTRO を発表
seo_title: マカオの IEEE GLOBECOM 2026 で FL-MAESTRO を発表 | DENOS Lab
permalink: /ja/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 2026年12月10日
description: "Steve Drew 博士は、マカオで開かれた IEEE GLOBECOM 2026 で FL-MAESTRO を発表しました。Jiajun Wu 博士が主導した、リソース制約のある連合学習のためのマルチエージェント LLM オーケストレーターです。"
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "IEEE GLOBECOM 2026 のインタラクティブセッションの 14 番ステーションで自撮りをする Steve Drew 博士。背後の大型スクリーンに FL-MAESTRO のポスターが映り、手前のノートパソコンには論文が開かれている"
hero_caption: "マカオの IEEE GLOBECOM 2026 のインタラクティブセッションで、FL-MAESTRO のステーションに立つ Steve Drew 博士。"
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">arXiv で FL-MAESTRO の論文を読む</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">GitHub でコードを入手</a>
</p>

マカオ発。研究室主宰の [Steve Drew 博士](/ja/team/steve-drew/)は、IEEE GLOBECOM 2026 で DENOS Lab の論文 [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518) を発表しました。IEEE GLOBECOM は IEEE Global Communications Conference の略称で、12 月 7 日から 11 日までマカオで開かれました。発表は 12 月 10 日木曜日のインタラクティブセッションで行われ、14 番ステーションの大型スクリーンにポスターを映し、詳しく知りたい来場者のためにノートパソコンで論文を開いていました。

この論文を主導したのは、11 月に研究室で[博士論文の審査に合格した](/ja/news/2026-jiajun-wu-phd-defense/) [Jiajun "Gerry" Wu 博士](/ja/team/jiajun-wu/)です。共著者は、修士課程学生の [Zirui Wang](/ja/team/zirui-wang/)、Qiang Ye 博士、Drew の 3 名がいずれもカルガリー大学電気・ソフトウェア工学科の所属で、これにミシガン大学情報学部の Jiayu Zhou 博士が加わります。

連合学習（FL）は、スマートフォン、車両、ドローン、センサーのデータを動かすことなく、それらの間で共有モデルを学習させます。実際のエッジネットワークでは、こうしたデバイスやその通信リンクが接続と切断を繰り返すため、サーバーはラウンドごとに 3 つの問いに同時に答えなければなりません。通信トポロジーを選び、各クライアントにどれだけの作業をさせるかを決め、クライアントの更新を統合する規則を選ぶ必要があります。従来の手法は 3 つのうち 2 つを固定し、1 つだけを適応させます。その代償は、無駄になるラウンドのエネルギーとして現れます。バッテリーがほとんど残っていないクライアントがラウンドに参加し、学習とアップロードで電力を使い果たし、更新が一度も使われないまま脱落してしまうのです。論文の実験では、標準的なベースラインはラウンドのエネルギーの 30% 以上をこうして失っています。

FL-MAESTRO は 3 つの決定をまとめて行います。3 つの専門の大規模言語モデル（LLM）エージェントがそれぞれ 1 つの決定を分析し、コーディネーターがその分析を 1 つの決定にまとめ、LLM を使わない実行可能性チェックがラウンドの実行前にその決定を確認します。オーケストレーターはサーバーの失敗予測リストを読み取るので、更新が集約されることのないクライアントを参加させません。また、各クライアントの状態を平易なテキストのプロファイルとして読み取るため、デバイスの種類ごとに別のエネルギーモデルを用意しなくても、同じオーケストレーターを新しい種類のデバイスに広げられます。

non-IID の CIFAR-10 ベンチマークで、FL-MAESTRO は最も強力なエネルギー考慮型ベースラインと同等の精度を保ちながら、無駄になるラウンドのエネルギーを 3 分の 1 超からほぼゼロに削減しました。クラウドモデルの GPT-4.1-mini を、NVIDIA DGX Spark 上でローカルに動かすオープンウェイトの Qwen3.5-35b に置き換えても結果は変わりません。オーケストレーターはクラウドサービスに依存しないということであり、データを現場から出せない場面で重要な意味を持ちます。著者らは、3 つの乱数シードにわたる精度の優位について、方向としては一貫しているものの統計的に有意とまでは言えないと報告しており、より大規模な展開は今後の課題としています。コードは [GitHub で公開](https://github.com/denoslab/FL-MAESTRO)されています。

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="開いた宴会場の扉と、その横に立つ IEEE Global Communications Conference 2026 の案内板。12 月 10 日木曜日の IEEE Internet of Things Journal 編集委員会会議が記されている" caption="IEEE GLOBECOM 2026 で IEEE Internet of Things Journal 編集委員会会議が開かれた部屋。" %}

今回の出張には編集委員としての活動も含まれていました。Drew は IEEE Internet of Things Journal の Associate Editor を務めており、同じ日の午後に会議の会場で開かれた同誌の編集委員会会議に出席しました。

FL-MAESTRO は、分散学習、エージェント型シミュレーションと推論に関する研究室の研究の 2 つの流れを結びつけるものです。LLM エージェントを連合学習そのもののオーケストレーションに応用し、バッテリーで動くエッジデバイスでの学習が、意味のある更新にエネルギーを使えるようにします。Gerry と共著者の皆さん、おめでとうございます！
