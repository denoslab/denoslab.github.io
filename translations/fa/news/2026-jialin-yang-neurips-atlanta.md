---
layout: event
lang: fa
title: "Jialin Yang روش D-RPC را در NeurIPS 2026 در آتلانتا ارائه کرد"
seo_title: "Jialin Yang مقاله Structural Rationale Distillation را در NeurIPS 2026 در آتلانتا ارائه کرد"
permalink: /fa/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: "9 دسامبر 2026"
description: "Jialin Yang، دانشجوی دکتری DENOS Lab، مقاله Structural Rationale Distillation via Reasoning Space Compression را همراه با Jiankun Wang از دانشگاه میشیگان، نویسنده اول مشترک، در NeurIPS 2026 در آتلانتا ارائه کرد."
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang با نشان NeurIPS بر گردن که کنار پوستر D-RPC ایستاده است و نمودار مراحل روش و جدول‌های نتایج پشت سر او دیده می‌شود"
hero_caption: "Jialin Yang در کنار پوستر D-RPC."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">پیش‌چاپ D-RPC را در arXiv بخوانید</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">مقاله را در برنامه NeurIPS 2026 ببینید</a>
</p>

آتلانتا. [Jialin Yang](/fa/team/jialin-yang/)، دانشجوی دکتری DENOS Lab، این ماه مقاله آزمایشگاه با عنوان [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139) را در NeurIPS 2026 در آتلانتا ارائه کرد. NeurIPS، کنفرانس Neural Information Processing Systems، از رقابتی‌ترین مجامع پژوهش هوش مصنوعی است. Yang همراه با Jiankun Wang از دانشگاه میشیگان، که نویسنده اول مشترک مقاله است، کنار پوستر ایستاد و این دو برای بازدیدکنندگان توضیح دادند که چگونه یک مدل زبانی کوچک وقتی بهتر استدلال کردن را می‌آموزد که معلمش مسئله‌های مشابه را هر بار به یک شیوه توضیح دهد.

این مقاله که [در سپتامبر در کنفرانس اصلی پذیرفته شد](/fa/news/2026-neurips-d-rpc/) به شیوه تقطیر مدل‌های زبانی بزرگ (LLM) در مدل‌های فشرده می‌پردازد. یک مدل دانش‌آموز کوچک معمولاً روی هزاران راه‌حل گام‌به‌گام که یک معلم بزرگ نوشته است آموزش می‌بیند و معلم به‌ندرت دو مسئله مشابه را به یک شیوه حل می‌کند. روش این تیم، Distillation through Reasoning Path Compression یا D-RPC، پیش از آموزش دانش‌آموز ساختارهای استدلال معلم را در بانکی فشرده از مسیرهای استدلال قابل استفاده مجدد فشرده می‌کند. برای هر پرسش تازه، معلم مسیری مناسب را بازیابی و دنبال می‌کند. بدین‌سان مسئله‌های مشابه توضیح‌های مشابه می‌گیرند و دانش‌آموز راهبردهایی می‌آموزد که بتواند دوباره به کار ببرد.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang و Jiankun Wang که در دو سوی پوستر پژوهشی خود با عنوان Structural Rationale Distillation via Reasoning Space Compression روی تابلوی A410 در تالار پوسترهای NeurIPS ایستاده‌اند" caption="دانشجوی دکتری Jialin Yang، سمت چپ، و نویسنده اول مشترک Jiankun Wang از دانشگاه میشیگان در کنار پوسترشان در NeurIPS 2026 در آتلانتا." %}

پوستر نتایج اصلی را نشان می‌داد. با Llama 3.1 8B Instruct از Meta در نقش دانش‌آموز، میانگین D-RPC در پنج محک استدلال ریاضی و عقل سلیم 73.75 درصد بود، در برابر 70.16 درصد برای تقطیر استاندارد زنجیره تفکر. با Qwen 3 1.7B بسیار کوچک‌تر، این روش دقت را در محک MATH که در سطح مسابقات است از 49.21 درصد به 59.72 درصد رساند. بانکی با اندازه میانه بهترین عملکرد را داشت، همان‌گونه که تحلیل PAC-Bayes مقاله پیش‌بینی می‌کند.

استاد راهنمای Yang مدیر آزمایشگاه [دکتر Steve Drew](/fa/team/steve-drew/) و استاد راهنمای همکار او دکتر Henry Leung است و هر دو از نویسندگان مقاله‌اند. نویسندگان دیگر دکتر Jiayu Zhou از دانشگاه میشیگان و [دکتر Jiajun "Gerry" Wu](/fa/team/jiajun-wu/) هستند که در نوامبر در آزمایشگاه [از رساله دکتری خود دفاع کرد](/fa/news/2026-jiajun-wu-phd-defense/). Yang پس از کنفرانس در نوشته‌ای از هر دو استاد راهنمایش برای «پشتیبانی، دلگرمی و راهنمایی پیوسته»، از Zhou برای «راهنمایی‌های روشنگر در سراسر این پژوهش» و از Wang و Wu برای مشارکت و همکاری‌شان سپاسگزاری کرد.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang لبخندزنان و با شست بالا در برابر پوستر D-RPC روی تابلوی A410" caption="نویسنده اول مشترک Jiankun Wang از دانشگاه میشیگان در کنار پوستر." %}

Yang نوشت «ارتباط با پژوهشگرانی از سراسر جهان، تبادل اندیشه و آشنایی با تازه‌ترین پیشرفت‌های هوش مصنوعی تجربه‌ای ارزشمند بود». او همچنین از همه کسانی که به پوستر سر زدند و نظرشان را در میان گذاشتند تشکر کرد و گفت مشتاق ادامه این پژوهش و یافتن فرصت‌های تازه همکاری است.

D-RPC تازه‌ترین گام در برنامه Yang برای فشرده‌سازی استدلال مدل‌های بزرگ در مدل‌های کوچک‌تر و بخشی از پژوهش‌های گسترده‌تر آزمایشگاه در یادگیری توزیع‌شده، شبیه‌سازی عامل‌محور و استدلال است. مدل‌های کوچک‌تری که خوب استدلال می‌کنند می‌توانند روی سخت‌افزارهای ساده‌تر و نزدیک‌تر به محل داده‌ها اجرا شوند و این برای محیط‌های حساس به حریم خصوصی مانند مراقبت‌های سلامت، که بخش بزرگی از کار آزمایشگاه در آن‌ها انجام می‌شود، اهمیت دارد. تبریک به Jialin و همه نویسندگان همکار!
