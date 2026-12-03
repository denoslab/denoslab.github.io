---
layout: event
lang: am
title: በኤጀንታዊ የፌዴሬሽን ትንተና ላይ የStarfish-FL የምርምር ጽሑፍ በACM Transactions on Computing for Healthcare ታተመ
seo_title: Starfish-FL በACM Transactions on Computing for Healthcare ታተመ
permalink: /am/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: ኦገስት 25፣ 2026
description: የDENOS Lab የምርምር ጽሑፍ Starfish-FL, Harnessing Agentic Federated Analytics በACM Transactions on Computing for Healthcare ታትሟል፣ ክፍት ምንጭ ማዕቀፉም በGitHub ላይ ይገኛል።
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: የStarfish-FL አርማ፣ ኤጀንታዊ federated learning በPython እና በR
hero_link: none
---
የDENOS Lab የምርምር ጽሑፍ [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) በACM Transactions on Computing for Healthcare ታትሟል። ጸሐፊዎቹ [Yunkai Bao](/am/team/yunkai-bao/)፣ [Zainab Saad](/am/team/zainab-saad/)፣ [Farhan Abbas](/am/team/farhan-abbas/)፣ Kaue Duarte፣ Tolulope Sajobi፣ Bijoy Menon፣ Jiayu Zhou እና [ዶ/ር Steve Drew](/am/team/steve-drew/) ሲሆኑ፣ ከካልጋሪ ዩኒቨርሲቲ የኤሌክትሪካል እና ሶፍትዌር ምህንድስና ትምህርት ክፍል፣ የክሊኒካል ኒውሮሳይንስ ትምህርት ክፍል እና የማኅበረሰብ ጤና ሳይንስ ትምህርት ክፍል እንዲሁም ከሚሺጋን ዩኒቨርሲቲ የኢንፎርሜሽን ትምህርት ቤት የተውጣጡ ናቸው። ማዕቀፉ በApache 2.0 ፈቃድ ክፍት ምንጭ ሆኖ በ[github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl) ይገኛል፣ ቤተ ሙከራው ደኅንነቱ በተጠበቀና ግብይት ሊፈጸምበት በሚችል የጤና ዳታ መጋራት ላይ የሚያካሂደው የSTARFISH ፕሮጀክት የfederated learning እና የትንተና አካልም ነው።

Federated learning (FL) ሆስፒታሎች እና የምርምር ተቋማት የታካሚ መዝገቦችን በአንድ ቦታ ሳያከማቹ ሞዴሎችን በጋራ እንዲገነቡ ያስችላል፣ ነገር ግን የፌዴሬሽን ትንተናን ማቀናጀት፣ መከታተል እና መተርጎም እጅግ ለሚያስፈልጋቸው የባዮስታቲስቲክስ ባለሙያዎች እና ክሊኒካል ባለሙያዎች ከአቅም በላይ ሆኖ ቆይቷል። Starfish-FL ይህንን ክፍተት በተለያዩ ተቋማት መካከል ለሚካሄድ የጤና ዳታ ትንተና በተዘጋጀና በአንድ የደኅንነት መርህ ዙሪያ በተገነባ ባለብዙ እርከን የኤጀንት harness ይዘጋዋል። ትልቁ የቋንቋ ሞዴል አማካሪ ብቻ ነው፣ ከባድ ውጤት ያላቸውን እርምጃዎች በራሱ ማስጀመር አይችልም። ኤጀንቶች በሦስት እርከኖች ይሠራሉ። Autonomous Experiment Agent ከጫፍ እስከ ጫፍ ያሉ ሙከራዎችን በcommand line መሣሪያዎች ያቀናጃል፣ Embedded Router Agent ተለዋዋጭ aggregationን፣ ቀድሞ ማቆምን እና የብልሽት ልየታን ያስተናግዳል፣ Controller Agent Hooks ደግሞ እያንዳንዱን ማዕከል ለሚያስተዳድሩ ሰዎች የየማዕከሉን ማጠቃለያዎች፣ ያልተለመዱ እሴቶች ጥቆማዎችን እና የconvergence ምልክቶችን ያዘጋጃሉ።

SafeStop፣ SafeAggregate እና SafeTriage የተባሉ ሦስት ድብልቅ የደኅንነት ፖሊሲዎች እያንዳንዱን ማዕከል የማግለል፣ ቀድሞ የማቆም እና የማገገም እርምጃ በdeterministic ቅድመ ሁኔታዎች ጀርባ ያስቀምጣሉ፣ ስለዚህ ጠባቂዎቹ ራሳቸው ትክክል እስከሆኑ ድረስ የቋንቋ ሞዴሉ ስህተት አደገኛ የሁኔታ ሽግግር ሊያስከትል አይችልም። ሁሉም የኤጀንት ገጽታዎች በምርጫ የሚበሩ ሲሆኑ፣ ሲጠፉ ሥርዓቱ ያለ ችግር ወደ መደበኛ federated learning ይመለሳል። ከሥር ፕላትፎርሙ በPython እና በR የተዘጋጁ 21 የሥራ ትግበራዎችን ይዟል፣ ከlogistic regression እና ከCox proportional hazards እስከ Kaplan-Meier ኩርባዎች፣ Poisson እና negative binomial ሞዴሎች፣ censored regression እና multiple imputation ድረስ፣ እያንዳንዳቸውም አብሮ የተሠራ የስታቲስቲክስ ምርመራ ስላላቸው ተመራማሪዎች ቀድሞ በሚጠቀሙበት ቋንቋ መሥራት ይችላሉ።

ግምገማው በአራት የLLM አቅራቢዎች ላይ በተደጋገሙ ሙከራዎች ከተገኙ confidence intervals ጋር ተካሂዷል። የሥራ ምርጫ በአቅራቢዎች በሚስተናገዱ ሞዴሎች 97 በመቶ ገደማ ትክክለኛነት አስመዝግቧል፣ በሥራ ላይ የሚተገበረው የSafeStop ፖሊሲ ትክክለኛነት ሳይቀንስ ከ50 እስከ 70 በመቶ የሥልጠና ዙሮችን አስቀርቷል፣ የደኅንነት ፖሊሲ ማረጋገጫው ደግሞ ሆን ተብሎ በገቡ ብልሽቶች ሥር 100 በመቶ አስተማማኝ እርምጃ አሳይቷል፣ ይህም ደኅንነትን የሚጠብቁት የቋንቋ ሞዴሉ ሳይሆን deterministic ጠባቂዎቹ መሆናቸውን አረጋግጧል።

ኮዱ፣ ሰነዶቹ እና ሙሉ ሥርዓቱን በራስ ኮምፒውተር ላይ ለመሞከር የሚያስችል በDocker ላይ የተመሠረተ የሥራ አካባቢ በ[GitHub](https://github.com/denoslab/starfish-fl) ላይ ይገኛሉ፣ ሙሉው የAPI ማጣቀሻ ደግሞ በ[denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/) ላይ አለ። Yunkai፣ Zainab፣ Farhan እና ተባባሪዎቻችን እንኳን ደስ አላችሁ።
