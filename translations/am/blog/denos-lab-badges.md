---
layout: post
lang: am
permalink: /am/blog/denos-lab-badges/
title: "የDENOS Lab ባጆች"
seo_title: "የDENOS Lab የባጅ ሥርዓት | DENOS Lab"
date: 2026-09-13
display_date: "ሴፕቴምበር 13፣ 2026"
author: Steve Drew
categories: [የቤተ ሙከራ ሕይወት]
mermaid: true
summary: "አሁን እያንዳንዱ አባል ከስሙ አጠገብ ትናንሽ ክብ ምልክቶች በረድፍ ተደርድረው ይታያሉ። እያንዳንዱ ክብ ምልክት ከተለማማጅነት እስከ ተቀባይነት ያገኘ የምርምር ጽሑፍ ድረስ የተከፈተ አንድ ምዕራፍን ያመለክታል። ሥዕላዊ መግለጫው ባጆቹ በተለምዶ የሚገኙበትን ቅደም ተከተል ያሳያል።"
description: "በDENOS Lab ድረ ገጽ ላይ ያለው የባጅ ሥርዓት፣ ሰባቱ ባጆች እያንዳንዳቸው ያላቸው ትርጉም፣ በቀለም የተመደቡበት መንገድ እና አባላት በተለምዶ የሚያገኟቸው ቅደም ተከተል።"
---
{% include badge-sprite.html %}
እያንዳንዱ የDENOS Lab አባል ከስሙ አጠገብ ትናንሽ ክብ ምልክቶች በረድፍ ተደርድረው ይታያሉ። እያንዳንዱ ክብ ምልክት አባሉ የከፈተውን አንድ ምዕራፍ የሚያመለክት ባጅ ነው። ባጆቹ በቡድኑ ዝርዝር ሠንጠረዥ ላይ፣ በቡድኑ ገጽ ላይ እና በእያንዳንዱ መገለጫ አናት ላይ ይታያሉ። ስሙን ለማንበብ ጠቋሚውን በአንዱ ባጅ ላይ ያሳርፉ።

## ባጆቹ

{% include badge-legend.html %}

## የቀለም ምድቦች

ቀለም አንድን ባጅ ከጀርባው ባለው የስኬት ዓይነት ይመድበዋል። ግራጫማ ሰማያዊ፣ ሰማያዊ እና ጥቁር ሰማያዊ የትምህርት ፕሮግራሞችን ያመለክታሉ። ሁለቱ ወርቃማ ባጆች የምርምር ውጤትን ያመለክታሉ። አረንጓዴ እና ሐምራዊ ለቤተ ሙከራውና ለሙያ ዘርፉ የተደረገ አስተዋጽኦን ያመለክታሉ። ከሦስቱም ምድቦች ባጆች ያሉት ሰው ኮርሶችን ከመውሰድ ያለፈ ሥራ ሠርቷል።

## የተለመደው ሂደት

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["DENOS Labን መቀላቀል"])
    I["&lt;b&gt;የተለማማጅነት ፕሮግራም ተከፍቷል&lt;/b&gt;&lt;br/&gt;&lt;i&gt;በተለማማጅነት መቀላቀል&lt;/i&gt;"]
    M["&lt;b&gt;የማስተርስ ፕሮግራም ተከፍቷል&lt;/b&gt;&lt;br/&gt;&lt;i&gt;በማስተርስ ፕሮግራም መመዝገብ&lt;/i&gt;"]
    P["&lt;b&gt;የዶክትሬት ፕሮግራም ተከፍቷል&lt;/b&gt;&lt;br/&gt;&lt;i&gt;በዶክትሬት ፕሮግራም መመዝገብ&lt;/i&gt;"]
    SUB["&lt;b&gt;የምርምር ጽሑፍ ማስገባት ተከፍቷል&lt;/b&gt;&lt;br/&gt;&lt;i&gt;ጽሑፍን ለኮንፈረንስ ወይም ለጆርናል መላክ&lt;/i&gt;"]
    ACC["&lt;b&gt;የምርምር ጽሑፍ ተቀባይነት ተከፍቷል&lt;/b&gt;&lt;br/&gt;&lt;i&gt;ጽሑፍ ተቀባይነት ማግኘት&lt;/i&gt;"]
    TCH["&lt;b&gt;ማስተማር ተከፍቷል&lt;/b&gt;&lt;br/&gt;&lt;i&gt;ኮርስ ማስተማር ወይም በረዳትነት መሳተፍ&lt;/i&gt;"]
    SRV["&lt;b&gt;የሙያ አገልግሎት ተከፍቷል&lt;/b&gt;&lt;br/&gt;&lt;i&gt;ጽሑፎችን መገምገም ወይም ኮንፈረንስ በማዘጋጀት መርዳት&lt;/i&gt;"]

    START --> I
    START -.-> M
    START -.-> P
    I --> M
    M --> P
    I --> SUB
    M --> SUB
    P --> SUB
    SUB --> ACC
    P --> TCH
    P --> SRV

    classDef program fill:#eef2f8,stroke:#24538f,stroke-width:1.5px,color:#122c58
    classDef research fill:#fdf6da,stroke:#a8820a,stroke-width:1.5px,color:#4f3d07
    classDef teaching fill:#edf8f1,stroke:#2b7d52,stroke-width:1.5px,color:#1d5638
    classDef service fill:#f3eefb,stroke:#5c3f9e,stroke-width:1.5px,color:#3c2a68
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class I,M,P program
    class SUB,ACC research
    class TCH teaching
    class SRV service
    class START terminus
</pre>
<figcaption>ባጆቹ በተለምዶ የሚገኙበት ቅደም ተከተል። የተቆራረጡ ቀስቶች በቀጥታ ወደ ዲግሪ ፕሮግራም የሚገቡ አባላትን ይመለከታሉ።</figcaption>
</figure>

አብዛኞቹ አባላት ከሦስቱ የፕሮግራም ባጆች በአንዱ ይጀምራሉ። ለአንድ በጋ የሚመጣ ሰው በተለማማጅነት ባጅ ይጀምራል። ለዲግሪ የሚመጣ ሰው የተቆራረጠ ቀስትን ተከትሎ ከዚያ ዝቅ ብሎ ይጀምራል። የምርምር ጽሑፎች በፕሮግራም ደረጃ የተገደቡ አይደሉም፣ ቤተ ሙከራውም ጽሑፋቸው ተቀባይነት ያገኘ ተለማማጆች አሉት። ማስተማርና የሙያ አገልግሎት በአብዛኛው በዶክትሬት ትምህርት ወቅት ይመጣሉ።

## የምዝገባ ባጆች

የፕሮግራም ባጆች «ፕሮግራም ተከፍቷል» የሚሉት ምዝገባን ስለሚያመለክቱ ነው። አንድ የዶክትሬት ተማሪ ከተመዘገበበት ቀን ጀምሮ የዶክትሬት ፕሮግራም ተከፍቷል የሚለውን ባጅ ይይዛል። ዲግሪውን ማጠናቀቅ ራሱን የቻለ ሌላ ጉዳይ ነው፣ ባጁም እሱን አይከታተልም።

## የባጆች አሰጣጥ

አንድ ባጅ በድረ ገጹ ላይ ባለው የአባሉ ፋይል ውስጥ የሚገኝ አንድ ግቤት ነው።

    badges: [intern, paper-accepted]

ይህ መስመር አራት ክብ ምልክቶችን ያሳያል። ተቀባይነት ማግኘት ጽሑፉ መግባቱን ስለሚያመለክት የማስገባት ባጅ በፍጹም መዘርዘር አያስፈልገውም። የባጆቹ ፍቺዎች በአንድ የመረጃ ፋይል ውስጥ ይገኛሉ። ፋይሉ የእያንዳንዱን ባጅ መጠሪያ፣ ሁለት ቀለሞቹንና አይከኑን ይይዛል። አዲስ ባጅ ለመጨመር በዚያ ፋይል ውስጥ አንድ ግቤት እና በsprite ውስጥ አንድ አይከን ያስፈልጋል።

አብዛኞቹ ባጆች የሚሰጡት ድረ ገጹ ቀድሞ ከያዘው መረጃ ተነሥቶ ነው። የአንድ አባል ሚና የፕሮግራም ባጁን ይወስናል። በመገለጫ ላይ የተዘረዘሩ የምርምር ህትመቶች የጽሑፍ ተቀባይነት ባጅን ያስገኛሉ።

## የማስተማርና የሙያ አገልግሎት ባጆች አሰጣጥ

ማስተማርና የሙያ አገልግሎት ድረ ገጹ በራሱ ሊደርስባቸው የማይችላቸው ሁለት ባጆች ናቸው። ማን ኮርስ እንዳስተማረ ወይም ለኮንፈረንስ ወይም ለጆርናል ጽሑፎችን እንደገመገመ የሚመዘግብ የለም። ስለዚህ እያንዳንዳቸው በእጅ ይሰጣሉ። ከሁለቱ አንዱን ያከናወኑ የቤተ ሙከራው አባላት እንዲያሳውቁ ይጠየቃሉ፣ ባጁም ይጨመርላቸዋል።
