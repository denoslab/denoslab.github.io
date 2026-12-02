---
layout: event
lang: ja
title: エージェント型連合分析に関する論文 Starfish-FL が ACM Transactions on Computing for Healthcare に掲載
seo_title: Starfish-FL が ACM Transactions on Computing for Healthcare に掲載
permalink: /ja/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: 2026年8月25日
description: "DENOS Lab の論文 Starfish-FL, Harnessing Agentic Federated Analytics が ACM Transactions on Computing for Healthcare に掲載され、オープンソースのフレームワークが GitHub で公開されています。"
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: "Python と R によるエージェント型連合学習 Starfish-FL のロゴ"
hero_link: none
---
DENOS Lab の論文 [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) が ACM Transactions on Computing for Healthcare に掲載されました。著者は [Yunkai Bao](/ja/team/yunkai-bao/)、[Zainab Saad](/ja/team/zainab-saad/)、[Farhan Abbas](/ja/team/farhan-abbas/)、Kaue Duarte、Tolulope Sajobi、Bijoy Menon、Jiayu Zhou、[Steve Drew 博士](/ja/team/steve-drew/)で、カルガリー大学の電気・ソフトウェア工学科、臨床神経科学科、地域保健科学科、そしてミシガン大学情報学部にまたがっています。フレームワークは Apache 2.0 ライセンスのもと [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl) でオープンソースとして公開されており、安全で取引可能な健康データ共有を目指す研究室の STARFISH プロジェクトにおいて、連合学習と分析を担う構成要素です。

連合学習（FL）は、病院や研究機関が患者記録を一か所に集めることなく共同でモデルを構築することを可能にしますが、連合分析の調整、監視、解釈は、それを最も必要とする生物統計学者や臨床医にとって手の届かないものでした。Starfish-FL は、施設をまたぐ医療分析のための多層的なエージェントハーネスによってこの隔たりを埋めます。その設計の中心にあるのは、ただ一つの安全上の不変条件です。大規模言語モデルは助言を行うにとどまり、重大な結果を伴う操作を単独で実行することはできません。エージェントは 3 つの階層で動作します。自律実験エージェントはコマンドラインツールを通じて実験を端から端まで調整し、組み込みルーターエージェントは適応的な集約、早期停止、障害のトリアージを担い、コントローラーエージェントフックは各サイトの運用担当者に向けて、サイトごとの要約、外れ値の警告、収束の兆候を生成します。

SafeStop、SafeAggregate、SafeTriage という 3 つのハイブリッド安全ポリシーが、サイトの除外、早期停止、復旧のすべての操作を決定論的な前提条件で制御します。そのため、ガード自体が正しい限り、言語モデルが誤りを犯しても安全でない状態遷移が起こることはありません。エージェント機能はすべて任意で有効にするもので、無効にすると標準的な連合学習へと支障なく戻ります。基盤部分では、ロジスティック回帰や Cox 比例ハザードモデルから、Kaplan-Meier 曲線、ポアソンモデルと負の二項モデル、打ち切り回帰、多重代入法まで、21 種類のタスク実装を Python と R の両方で提供しています。いずれも統計的な診断機能を備えているため、研究者は使い慣れた言語で作業できます。

評価は 4 つの LLM プロバイダーにわたって行われ、繰り返し実行による信頼区間が示されています。ホスト型モデルを用いた場合のタスク選択の精度は約 97% に達し、オンラインの SafeStop ポリシーは精度を損なうことなく学習ラウンドを 50% から 70% 削減しました。安全ポリシーの検証では、意図的に障害を注入した条件下でも安全な操作の割合が 100% となり、安全性を守っているのは言語モデルではなく決定論的なガードであることが確認されました。

コード、ドキュメント、そしてシステム全体をローカルで試せる Docker ベースのワークベンチは [GitHub](https://github.com/denoslab/starfish-fl) で公開されており、API リファレンスの全体は [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/) でご覧いただけます。Yunkai、Zainab、Farhan、そして共同研究者の皆さん、おめでとうございます。
