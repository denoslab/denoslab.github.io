---
layout: event
title: Jialin Yang presents D-RPC at NeurIPS 2026 in Atlanta
seo_title: Jialin Yang presents Structural Rationale Distillation at NeurIPS 2026 in Atlanta
permalink: /news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: Dec 9, 2026
description: DENOS Lab PhD student Jialin Yang presented Structural Rationale Distillation via Reasoning Space Compression at NeurIPS 2026 in Atlanta, together with co-first author Jiankun Wang of the University of Michigan.
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang wearing his NeurIPS badge and standing beside the D-RPC poster, with its pipeline diagram and results tables behind him"
hero_caption: "Jialin Yang beside the D-RPC poster."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">Read the D-RPC preprint on arXiv</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">View the paper in the NeurIPS 2026 program</a>
</p>

ATLANTA. DENOS Lab PhD student [Jialin Yang](/team/jialin-yang/) presented the lab's paper [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) at NeurIPS 2026 in Atlanta this month. NeurIPS, the Conference on Neural Information Processing Systems, is one of the most competitive venues in artificial intelligence research. Yang stood at the poster with Jiankun Wang of the University of Michigan, who shares first authorship, and the two walked visitors through how a small language model learns to reason better when its teacher explains similar problems the same way every time.

The paper, [accepted to the main conference in September](/news/2026-neurips-d-rpc/), looks at how large language models (LLMs) are distilled into compact ones. A small student model is usually trained on thousands of worked solutions written by a large teacher, and the teacher rarely solves two similar problems the same way. The team's method, Distillation through Reasoning Path Compression or D-RPC, compresses the teacher's reasoning structures into a compact bank of reusable reasoning paths before the student is trained. For each new question the teacher retrieves a fitting path and follows it, so similar problems receive similar explanations and the student learns strategies it can reuse.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang and Jiankun Wang standing on either side of their research poster, Structural Rationale Distillation via Reasoning Space Compression, on board A410 in the NeurIPS poster hall" caption="PhD student Jialin Yang, left, and co-first author Jiankun Wang of the University of Michigan with their poster at NeurIPS 2026 in Atlanta." %}

The poster carried the headline results. With Meta's Llama 3.1 8B Instruct as the student, D-RPC averaged 73.75 per cent across five math and commonsense reasoning benchmarks against 70.16 per cent for standard chain-of-thought distillation. With the much smaller Qwen 3 1.7B, it lifted accuracy on the competition-level MATH benchmark to 59.72 per cent from 49.21 per cent. An intermediate bank size worked best, as the paper's PAC-Bayes analysis predicts.

Yang is supervised by lab director [Dr. Steve Drew](/team/steve-drew/) and co-supervised by Dr. Henry Leung, both co-authors of the paper. The other authors are Dr. Jiayu Zhou of the University of Michigan and [Dr. Jiajun "Gerry" Wu](/team/jiajun-wu/), who [defended his PhD thesis](/news/2026-jiajun-wu-phd-defense/) at the lab in November. Writing after the conference, Yang thanked both supervisors for their "continuous support, encouragement, and mentorship", Zhou for his "insightful guidance throughout this research", and Wang and Wu for their contributions and collaboration.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang smiling and giving a thumbs up in front of the D-RPC poster on board A410" caption="Co-first author Jiankun Wang of the University of Michigan at the poster." %}

"It was a rewarding experience to connect with researchers from around the world, exchange ideas, and learn about the latest advances in AI," Yang wrote. He also thanked everyone who stopped by the poster and shared feedback, and said he looks forward to continuing this research and exploring new opportunities for collaboration.

D-RPC is the latest step in Yang's program on compressing the reasoning of large models into smaller ones, part of the lab's wider research on distributed learning, agentic simulation and reasoning. Smaller models that reason well can run on modest hardware, closer to where data lives, which matters for the privacy-sensitive settings such as health care where much of the lab's work takes place. Congratulations to Jialin and all the co-authors!
