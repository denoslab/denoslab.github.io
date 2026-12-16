---
layout: event
lang: ar
title: "Jialin Yang يعرض D-RPC في NeurIPS 2026 في أتلانتا"
seo_title: "Jialin Yang يعرض Structural Rationale Distillation في NeurIPS 2026 في أتلانتا"
permalink: /ar/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: "9 ديسمبر 2026"
description: "عرض Jialin Yang، طالب الدكتوراه في DENOS Lab، ورقة Structural Rationale Distillation via Reasoning Space Compression في NeurIPS 2026 في أتلانتا، برفقة Jiankun Wang من جامعة ميشيغان الذي يتقاسم معه صفة المؤلف الأول."
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang يضع شارة NeurIPS ويقف بجانب ملصق D-RPC، ومن خلفه مخطط مراحل الطريقة وجداول النتائج"
hero_caption: "Jialin Yang بجانب ملصق D-RPC."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">اقرأ النسخة الأولية من D-RPC على arXiv</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">اطّلع على الورقة في برنامج NeurIPS 2026</a>
</p>

أتلانتا. عرض [Jialin Yang](/ar/team/jialin-yang/)، طالب الدكتوراه في DENOS Lab، ورقة المختبر [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) في NeurIPS 2026 في أتلانتا هذا الشهر. وNeurIPS، مؤتمر أنظمة معالجة المعلومات العصبية، هو أحد أشد محافل أبحاث الذكاء الاصطناعي تنافسية. ووقف Yang عند الملصق مع Jiankun Wang من جامعة ميشيغان، الذي يتقاسم معه صفة المؤلف الأول، وشرح الاثنان للزوار كيف يتعلم نموذج لغوي صغير الاستدلال على نحو أفضل حين يشرح له معلّمه المسائل المتشابهة بالطريقة نفسها في كل مرة.

وتتناول الورقة، التي [قُبلت في المؤتمر الرئيسي في سبتمبر](/ar/news/2026-neurips-d-rpc/)، كيفية تقطير النماذج اللغوية الكبيرة (LLM) في نماذج مدمجة. فالنموذج الطالب الصغير يُدرَّب عادةً على آلاف الحلول المفصّلة التي يكتبها معلّم كبير، والمعلّم نادرًا ما يحل مسألتين متشابهتين بالطريقة نفسها. أما طريقة الفريق، وهي التقطير عبر ضغط مسارات الاستدلال أو D-RPC، فتضغط بنى استدلال المعلّم في بنك مدمج من مسارات الاستدلال القابلة لإعادة الاستخدام قبل تدريب الطالب. ولكل سؤال جديد يسترجع المعلّم مسارًا ملائمًا ويتبعه، فتحظى المسائل المتشابهة بشروح متشابهة ويتعلم الطالب استراتيجيات يمكنه إعادة استخدامها.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang وJiankun Wang يقفان على جانبي ملصقهما البحثي Structural Rationale Distillation via Reasoning Space Compression على اللوحة A410 في قاعة ملصقات NeurIPS" caption="طالب الدكتوراه Jialin Yang، إلى اليسار، وJiankun Wang من جامعة ميشيغان الذي يتقاسم معه صفة المؤلف الأول، مع ملصقهما في NeurIPS 2026 في أتلانتا." %}

وحمل الملصق أبرز النتائج. فمع Llama 3.1 8B Instruct من Meta طالبًا، بلغ متوسط D-RPC نسبة 73.75 في المئة على خمسة معايير للاستدلال الرياضي والاستدلال المنطقي العام، مقابل 70.16 في المئة للتقطير القياسي بسلسلة الأفكار. ومع Qwen 3 1.7B الأصغر بكثير، رفع الدقة على معيار MATH بمستوى المسابقات إلى 59.72 في المئة من 49.21 في المئة. وكان الحجم المتوسط للبنك هو الأفضل أداءً، كما يتنبأ تحليل PAC-Bayes في الورقة.

ويشرف على Yang مدير المختبر [الدكتور Steve Drew](/ar/team/steve-drew/)، ويشاركه الإشراف الدكتور Henry Leung، وكلاهما من مؤلفي الورقة. أما بقية المؤلفين فهم الدكتور Jiayu Zhou من جامعة ميشيغان و[الدكتور Jiajun "Gerry" Wu](/ar/team/jiajun-wu/)، الذي [ناقش أطروحة الدكتوراه](/ar/news/2026-jiajun-wu-phd-defense/) في المختبر في نوفمبر. وكتب Yang بعد المؤتمر شاكرًا مشرفَيه على «دعمهما المتواصل وتشجيعهما وإرشادهما»، وZhou على «توجيهاته الثاقبة طوال هذا البحث»، وWang وWu على إسهاماتهما وتعاونهما.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang يبتسم ويرفع إبهامه أمام ملصق D-RPC على اللوحة A410" caption="Jiankun Wang من جامعة ميشيغان، الذي يتقاسم صفة المؤلف الأول، عند الملصق." %}

وكتب Yang «كانت تجربة مثمرة أن أتواصل مع باحثين من أنحاء العالم، وأتبادل الأفكار معهم، وأتعرف على أحدث التطورات في الذكاء الاصطناعي». وشكر كذلك كل من توقف عند الملصق وشارك بملاحظاته، وقال إنه يتطلع إلى مواصلة هذا البحث واستكشاف فرص جديدة للتعاون.

وD-RPC هو أحدث خطوة في برنامج Yang لضغط استدلال النماذج الكبيرة في نماذج أصغر، وهو جزء من أبحاث المختبر الأشمل في التعلّم الموزّع والمحاكاة القائمة على الوكلاء والاستدلال. فالنماذج الأصغر التي تُحسن الاستدلال يمكنها العمل على عتاد متواضع أقرب إلى مواضع البيانات، وهو أمر مهم في البيئات الحساسة للخصوصية مثل الرعاية الصحية، حيث يجري كثير من عمل المختبر. تهانينا لـ Jialin ولجميع المؤلفين المشاركين!
