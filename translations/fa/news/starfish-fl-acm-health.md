---
layout: event
lang: fa
title: "انتشار مقاله Starfish-FL درباره تحلیل فدرال عامل‌محور در ACM Transactions on Computing for Healthcare"
seo_title: "انتشار Starfish-FL در ACM Transactions on Computing for Healthcare"
permalink: /fa/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: "25 اوت 2026"
description: "مقاله DENOS Lab با عنوان Starfish-FL, Harnessing Agentic Federated Analytics در ACM Transactions on Computing for Healthcare منتشر شده است و چارچوب متن‌باز آن در GitHub در دسترس است."
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: "نشان Starfish-FL، یادگیری فدرال عامل‌محور در Python و R"
hero_link: none
---
مقاله DENOS Lab با عنوان [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) در ACM Transactions on Computing for Healthcare منتشر شده است. نویسندگان آن [Yunkai Bao](/fa/team/yunkai-bao/)، [Zainab Saad](/fa/team/zainab-saad/)، [Farhan Abbas](/fa/team/farhan-abbas/)، Kaue Duarte، Tolulope Sajobi، Bijoy Menon، Jiayu Zhou و [دکتر Steve Drew](/fa/team/steve-drew/) هستند، از گروه مهندسی برق و نرم‌افزار، گروه علوم اعصاب بالینی و گروه علوم سلامت جامعه در دانشگاه کلگری و نیز دانشکده اطلاعات دانشگاه میشیگان. این چارچوب با مجوز Apache 2.0 در [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl) متن‌باز است و مؤلفه یادگیری و تحلیل فدرال پروژه STARFISH آزمایشگاه برای اشتراک‌گذاری امن و قابل مبادله داده‌های سلامت به شمار می‌رود.

یادگیری فدرال (FL) به بیمارستان‌ها و مؤسسات پژوهشی امکان می‌دهد بدون یک‌جا کردن پرونده بیماران با هم مدل بسازند، اما هماهنگ‌سازی، پایش و تفسیر یک تحلیل فدرال همچنان از دسترس متخصصان آمار زیستی و بالینگرانی که بیش از همه به آن نیاز دارند دور مانده است. Starfish-FL این شکاف را با یک مهار عامل چندلایه برای تحلیل داده‌های سلامت میان سازمان‌ها پر می‌کند که پیرامون یک ناوردای ایمنی واحد ساخته شده است. مدل زبانی بزرگ تنها نقش مشورتی دارد و نمی‌تواند مستقل از دیگر اجزا اقدام‌های پیامددار را به راه بیندازد. عامل‌ها در سه لایه کار می‌کنند. یک Autonomous Experiment Agent آزمایش‌ها را از آغاز تا پایان با ابزارهای خط فرمان هماهنگ می‌کند، یک Embedded Router Agent تجمیع تطبیقی، توقف زودهنگام و اولویت‌بندی خرابی‌ها را بر عهده دارد و Controller Agent Hooks برای گردانندگان هر مرکز خلاصه‌های ویژه آن مرکز، نشانگرهای داده پرت و سیگنال‌های همگرایی تولید می‌کند.

سه سیاست ایمنی ترکیبی، SafeStop، SafeAggregate و SafeTriage، هر کنار گذاشتن مرکز، هر توقف زودهنگام و هر اقدام بازیابی را به پیش‌شرط‌های قطعی مشروط می‌کنند. بدین‌سان تا زمانی که خود این نگهبان‌ها درست باشند، خطای مدل زبانی نمی‌تواند به گذار به وضعیتی ناایمن بینجامد. همه قابلیت‌های عامل اختیاری‌اند و با خاموش شدنشان سامانه بی‌دردسر به یادگیری فدرال استاندارد بازمی‌گردد. در لایه زیرین، این سکو 21 پیاده‌سازی وظیفه را هم در Python و هم در R عرضه می‌کند، از رگرسیون لجستیک و مخاطرات متناسب Cox تا منحنی‌های Kaplan-Meier، مدل‌های پواسون و دوجمله‌ای منفی، رگرسیون سانسورشده و جانهی چندگانه، هر یک با ابزارهای تشخیص آماری توکار تا پژوهشگران بتوانند با همان زبانی کار کنند که از پیش به کار می‌برند.

ارزیابی با چهار ارائه‌دهنده LLM و با بازه‌های اطمینان حاصل از اجراهای تکراری انجام شد. انتخاب وظیفه با مدل‌های میزبانی‌شده به دقتی حدود 97 درصد رسید، سیاست برخط SafeStop بدون افت دقت 50 تا 70 درصد از دورهای آموزش را صرفه‌جویی کرد و اعتبارسنجی سیاست‌های ایمنی در برابر خرابی‌های تزریق‌شده نرخ اقدام ایمن 100 درصد را نشان داد. این نتیجه تأیید می‌کند که آنچه ایمنی را حفظ می‌کند نگهبان‌های قطعی است، نه مدل زبانی.

کد، مستندات و یک میز کار مبتنی بر Docker برای آزمودن کل سامانه به صورت محلی در [GitHub](https://github.com/denoslab/starfish-fl) قرار دارد و مرجع کامل API در [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/) در دسترس است. به Yunkai، Zainab، Farhan و همکارانمان تبریک می‌گوییم.
