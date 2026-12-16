---
layout: event
lang: ja
title: Jialin Yang がアトランタの NeurIPS 2026 で D-RPC を発表
seo_title: Jialin Yang がアトランタの NeurIPS 2026 で Structural Rationale Distillation を発表
permalink: /ja/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 2026年12月9日
description: "DENOS Lab の博士課程学生 Jialin Yang は、筆頭著者を分け合うミシガン大学の Jiankun Wang とともに、アトランタで開かれた NeurIPS 2026 で Structural Rationale Distillation via Reasoning Space Compression を発表しました。"
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "NeurIPS の参加証を首に下げ、パイプライン図と結果の表が載った D-RPC のポスターの横に立つ Jialin Yang"
hero_caption: "D-RPC のポスターの横に立つ Jialin Yang。"
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">arXiv で D-RPC のプレプリントを読む</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">NeurIPS 2026 のプログラムで論文を見る</a>
</p>

【アトランタ】DENOS Lab の博士課程学生 [Jialin Yang](/ja/team/jialin-yang/) は今月、アトランタで開かれた NeurIPS 2026 で、研究室の論文 [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) を発表しました。NeurIPS は Conference on Neural Information Processing Systems の略称で、人工知能研究において最も競争の激しい会議の一つです。Yang は、筆頭著者を分け合うミシガン大学の Jiankun Wang とともにポスターの前に立ち、教師が似た問題を毎回同じやり方で説明すると小規模言語モデルがより上手に推論を学ぶ仕組みを、来場者に説明しました。

[9 月に本会議に採録された](/ja/news/2026-neurips-d-rpc/)この論文は、大規模言語モデル（LLM）をコンパクトなモデルへ蒸留する方法を扱っています。小さな生徒モデルは通常、大きな教師モデルが書いた何千もの解答例で学習しますが、教師が似た 2 つの問題を同じやり方で解くことはめったにありません。チームの手法である Distillation through Reasoning Path Compression、略して D-RPC は、生徒を学習させる前に、教師の推論構造を再利用可能な推論パスからなるコンパクトなバンクへと圧縮します。新しい問題ごとに教師は適したパスを取り出してそれに沿って解くため、似た問題には似た説明が与えられ、生徒は再利用できる戦略を学びます。

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="NeurIPS のポスター会場で、ボード A410 に掲示された研究ポスター Structural Rationale Distillation via Reasoning Space Compression の両脇に立つ Jialin Yang と Jiankun Wang" caption="左は博士課程学生 Jialin Yang、右は筆頭著者を分け合うミシガン大学の Jiankun Wang。アトランタの NeurIPS 2026 でポスターとともに。" %}

ポスターには主要な結果が示されました。Meta の Llama 3.1 8B Instruct を生徒とした場合、D-RPC は数学と常識推論に関する 5 つのベンチマークで平均 73.75% を記録し、標準的な思考連鎖蒸留の 70.16% を上回りました。はるかに小さな Qwen 3 1.7B では、競技レベルの MATH ベンチマークの精度を 49.21% から 59.72% へ引き上げました。バンクは中間的な大きさのときに最もよく機能し、これは論文の PAC-Bayes 解析の予測どおりです。

Yang は研究室主宰の [Steve Drew 博士](/ja/team/steve-drew/)の指導と Henry Leung 博士の共同指導を受けており、両氏はともにこの論文の共著者です。ほかの著者は、ミシガン大学の Jiayu Zhou 博士と、11 月に研究室で[博士論文の審査に合格した](/ja/news/2026-jiajun-wu-phd-defense/) [Jiajun "Gerry" Wu 博士](/ja/team/jiajun-wu/)です。会議の後、Yang は 2 人の指導教員の「絶え間ない支援、励まし、指導」と、Zhou の「この研究全体を通じた洞察に満ちた助言」に感謝を述べ、Wang と Wu の貢献と協力にも謝意を表しました。

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="ボード A410 の D-RPC ポスターの前で笑顔で親指を立てる Jiankun Wang" caption="筆頭著者を分け合うミシガン大学の Jiankun Wang、ポスターの前で。" %}

Yang は「世界中の研究者とつながり、意見を交わし、AI の最新の進展について学べたことは、実りある経験でした」と記しています。ポスターに立ち寄って意見を寄せてくれたすべての人にも感謝し、この研究を続けながら新たな共同研究の機会を探っていきたいと述べました。

D-RPC は、大規模モデルの推論をより小さなモデルへと圧縮する Yang の研究プログラムの最新の成果であり、分散学習、エージェント型シミュレーションと推論に関する研究室のより広い研究の一部です。上手に推論する小さなモデルは、控えめなハードウェアで、データのある場所の近くで動かすことができます。これは、研究室の多くの研究が行われている医療のようにプライバシーへの配慮が求められる場面で重要な意味を持ちます。Jialin と共著者の皆さん、おめでとうございます！
