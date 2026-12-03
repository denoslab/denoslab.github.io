---
layout: event
lang: ja
title: "Ruili Xu によるエージェント型山火事避難シミュレーションの研究を IEEE SMC 2026 で発表"
permalink: /ja/news/2026-ieee-smc/
date: 2026-10-07
display_date: 2026年10月7日
description: "Steve Drew 博士は、ワシントン州ベルビューで開かれた 2026 IEEE International Conference on Systems, Man, and Cybernetics で、DENOS Lab に新たに加わる学生 Ruili Xu のアブストラクトを発表しました。この研究は、研究室の山火事避難シミュレーターと LLM エージェントによる社会シミュレーションのフレームワーク OASIS を結びつけ、公式の警報、周囲の人々の行動、推薦アルゴリズムが住民の避難のタイミングにどう影響するかを調べるものです。"
hero: /images/news/20261007-ieee-smc/steve-drew-smc-banner.jpg
hero_alt: "IEEE International Conference on Systems, Man, and Cybernetics, Human-Centric Intelligence Shaping the Digital Future, October 4 to 7, 2026, Bellevue, WA, USA と書かれた IEEE SMC 2026 のバナーの前に立つ Steve Drew 博士"
hero_caption: "ワシントン州ベルビューの IEEE SMC 2026 での Steve Drew 博士。10 月 7 日にここでアブストラクトを発表しました。"
---
【ワシントン州ベルビュー】DENOS Lab 主宰の [Steve Drew 博士](/ja/team/steve-drew/)は今月、シアトル近郊を訪れ、10 月 4 日から 7 日まで Hyatt Regency Bellevue で「Human-Centric Intelligence: Shaping the Digital Future」をテーマに開かれた [2026 IEEE International Conference on Systems, Man, and Cybernetics](https://www.ieeesmc2026.org/)（SMC）に参加しました。最終日の午後には、DENOS Lab に新たに加わる学生 [Ruili Xu](/ja/team/ruili-xu/) がまとめ、Drew が共著者として名を連ねるアブストラクト *Simulating Socially Mediated Wildfire Evacuation Decisions with LLM Agents* を発表しました。

この講演は 10 月 7 日の水曜日にセッション WeB12 の最初を飾り、会議の Social simulations、Artificial Social Intelligence、Generative AI のトピックに位置づけられました。研究の出発点は、ある世帯が山火事から避難するかどうかは、火そのものだけで決まるわけではないということです。公式の警報、近所の人々の行動、ソーシャルメディアに流れてくる情報が、その判断をどちらか一方へと押し動かします。既存の避難シミュレーターは交通、経路選択、出発のタイミングをうまく扱えますが、住民が避難するかどうかは通常、固定されたルールで決めています。固定ルールでは、刻一刻と変わり、他者を通じて届く情報に人々がどう反応するかを追うことはできません。

{% include figure.html src="/images/news/20261007-ieee-smc/smc-conference-banners.jpg" alt="会場に立つ 2 枚のバナー。1 枚は AICA 2026 Competition のもの、もう 1 枚は基調講演者 Mengchu Zhou、Danielle Belgrave、Hiroshi Ishiguro の名が記された IEEE SMC 2026 のもの" caption="Hyatt Regency Bellevue の会議バナー。SMC 2026 の基調講演は Mengchu Zhou、Danielle Belgrave、Hiroshi Ishiguro が務めました。" class="event-figure--portrait" %}

この研究は、研究室独自の山火事避難シミュレーター [AgentEvac](/ja/projects/agent-evac/) と、ソーシャルメディアプラットフォームを大規模にシミュレートするためのオープンな LLM エージェントフレームワーク OASIS を結びつけています。住民一人ひとりが LLM エージェントとなり、公式発表を読み、周囲の行動を観察し、プラットフォームの推薦アルゴリズムが選んだ投稿を受け取ったうえで、避難するかどうか、いつ避難するかを決めます。この組み合わせにより、チームは交通エンジニアの視点ではなく住民の視点から避難を研究できるようになります。

2023 年の山火事で避難が行われたノバスコシア州の郊外 Tantallon と Halifax をモデルにしたシナリオでの、1 回の実行による予備的な結果は、チームが当初探していたわけではない知見を示しています。シミュレーション上の避難のタイミングは、プラットフォームが用いる推薦ポリシーと少なくとも同じくらい、基盤となる言語モデルの選択によって変化しました。LLM エージェントを使って緊急時のコミュニケーション戦略を検証しようとする人にとって、これは心に留めておくべき注意点です。あるポリシーについての結論が、部分的にはエージェントを動かすモデルについての結論であるかもしれないからです。

このアブストラクトは Xu が DENOS Lab で過ごした夏から生まれたもので、Xu が大学院生として研究室に加わるのに伴い、研究は今後も続きます。この研究は、分散学習、エージェント型シミュレーションと推論に関する研究室の取り組みを広げるものです。AgentEvac はすでに、防護行動意思決定モデル（PADM）に従う LLM 駆動の世帯と SUMO による交通シミュレーションを組み合わせています。その上に社会的な層を加えることで、災害時にコミュニティが互いに共有する情報が避難の速さをどう変えるかという、より難しい問いに取り組みます。
