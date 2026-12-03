---
layout: post
lang: am
permalink: /am/blog/phd-thesis-defense-checklist/
title: "የዶክትሬት መመረቂያ ጽሑፍ መከላከያ የማረጋገጫ ዝርዝር"
seo_title: "ከመመረቂያ ጽሑፍ የቃል ፈተና በፊትና በኋላ የሚከናወኑ ተግባራት | DENOS Lab"
date: 2026-09-10
display_date: "ሴፕቴምበር 10፣ 2026"
author: Steve Drew
categories: [የድህረ ምረቃ ትምህርት, የዶክትሬት ምዕራፎች]
mermaid: true
summary: "ከመመረቂያ ጽሑፍ የቃል ፈተና ጋር የተያያዙ፣ ከቀኑ በፊትና በኋላ የሚከናወኑ ተግባራት። አንዳንዶቹ በቀኑ ላይ የተመሠረቱ ናቸው። ሥዕላዊ መግለጫው እያንዳንዱን ተግባር ከፈተናው ቀን አንጻር ያስቀምጣል።"
description: "በካልጋሪ ዩኒቨርሲቲ የENEL የድህረ ምረቃ ፕሮግራም የዶክትሬት ተማሪ ከመመረቂያ ጽሑፍ የቃል ፈተና በፊትና በኋላ ማከናወን ያለበት፣ እያንዳንዱ ተግባር ከፈተናው ቀን አንጻር ተቀምጦ።"
---
የመመረቂያ ጽሑፍዎ የቃል ፈተና ከቀኑ በፊትና በኋላ የሚከናወኑ ተግባራት አሉት። አንዳንዶቹ በቀኑ ላይ የተመሠረቱ ናቸው። ቀድመው ያጠናቀቋቸውን ይለፏቸው። ከታች ያለው ሥዕላዊ መግለጫ እያንዳንዱን ተግባር ከፈተናው ቀን አንጻር ያስቀምጣል።

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["የፈተናው ቀን ተረጋግጧል"])
    N1["&lt;b&gt;ወዲያውኑ&lt;/b&gt;&lt;br/&gt;በStudent Centre ለምረቃ ያመልክቱ&lt;br/&gt;Graduate Student Info Sheetን ወደ ቢሮው ይላኩ"]
    N2["&lt;b&gt;ከፈተናው ቀን በፊት&lt;/b&gt;&lt;br/&gt;ሁለተኛውን የምርምር ሴሚናር ያቅርቡ&lt;br/&gt;የመመረቂያ ጽሑፉን ከThesis Guidelines ጋር ያመሳክሩ"]
    N3["&lt;b&gt;ከ3 ሳምንት በፊት&lt;/b&gt;&lt;br/&gt;የመመረቂያ ጽሑፉን ለእያንዳንዱ ፈታኝ በኢሜይል ይላኩ&lt;br/&gt;ለESE የድህረ ምረቃ ቢሮ ግልባጭ ያድርጉ"]
    N4["&lt;b&gt;ከ1 ቀን በፊት&lt;/b&gt;&lt;br/&gt;ስላይዶቹን ለእያንዳንዱ ፈታኝ በኢሜይል ይላኩ"]
    HY["ድብልቅ ፈተና&lt;br/&gt;&lt;i&gt;ገለጻው ከመጀመሩ በፊት የርቀት ግንኙነቱን ያዘጋጁ&lt;/i&gt;"]
    EXAM(["&lt;b&gt;የቃል ፈተና&lt;/b&gt;&lt;br/&gt;የ15 ደቂቃ ገለጻ"])
    A1["&lt;b&gt;ማሻሻያዎች&lt;/b&gt;&lt;br/&gt;የFGSን የመመረቂያ ጽሑፍ ማስገቢያ መመሪያ ያንብቡ&lt;br/&gt;ኮሚቴው የጠየቃቸውን ማሻሻያዎች ያድርጉ"]
    A2["&lt;b&gt;ፊርማዎች&lt;/b&gt;&lt;br/&gt;Thesis Approval ከፈታኝ ኮሚቴው&lt;br/&gt;Notice of Completion ከአማካሪው&lt;br/&gt;አስፈላጊ ከሆነ የthesis withhold ቅጽ"]
    A3["&lt;b&gt;የቢሮ ማጽደቅ&lt;/b&gt;&lt;br/&gt;የተፈረሙ ሰነዶች ወደ ESE የድህረ ምረቃ ቢሮ&lt;br/&gt;ቢሮው የGPDን ፊርማ አስገኝቶ ይመልሳቸዋል"]
    A4["&lt;b&gt;የመመረቂያ ጽሑፍ ማስገባት&lt;/b&gt;&lt;br/&gt;የFGSን መመሪያ ይከተሉ"]
    A5["&lt;b&gt;ጠረጴዛ እና ቁልፎች&lt;/b&gt;&lt;br/&gt;ቦታዎን ያስለቅቁ፣ ቁልፎችዎን የሚመልሱበትንም ሁኔታ ያመቻቹ"]
    DONE(["መዝገብዎ ተዘግቷል"])

    START --> N1 --> N2 --> N3 --> N4 --> EXAM
    HY -.-> EXAM
    EXAM --> A1 --> A2 --> A3 --> A4 --> A5 --> DONE

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class N1,N2,N3,N4,A1,A2,A3,A4,A5 milestone
    class HY support
    class START,EXAM,DONE terminus
</pre>
<figcaption>ከመመረቂያ ጽሑፍ የቃል ፈተና ጋር የተያያዙ ተግባራት፣ በሚጠናቀቁበት ጊዜ ቅደም ተከተል።</figcaption>
</figure>

## ከፈተናው በፊት የሚከናወኑ ተግባራት

### የምረቃ ማመልከቻ

በStudent Centre በኩል ወዲያውኑ ለምረቃ ያመልክቱ። ፖርታሉ ሁልጊዜ ክፍት አይደለም። Student Centreን ይከታተሉ፣ እንደገና እንደተከፈተም ወዲያውኑ ያመልክቱ።

### Graduate Student Info Sheet

Graduate Student Info Sheetን ሞልተው ወዲያውኑ ወደ ESE የድህረ ምረቃ ቢሮ ይላኩ።

### የምርምር ሴሚናር

ሁለተኛውን የምርምር ሴሚናር ገለጻዎን ገና ካላቀረቡ ከፈተናው ቀን በፊት ያቅርቡ። በሴሚናር መመሪያው መሠረት ቀጠሮ ያስይዙለት።

### የመመረቂያ ጽሑፍ ቅርጸት

የመመረቂያ ጽሑፍዎን ከThesis Guidelines ጋር ያመሳክሩ።

### የመመረቂያ ጽሑፍ ሥርጭት

ከፈተናው ቀን ሦስት ሳምንት አስቀድመው የመመረቂያ ጽሑፍዎን ለእያንዳንዱ ፈታኝ በኢሜይል ይላኩ። ለESE የድህረ ምረቃ ቢሮ ግልባጭ ያድርጉ።

### የገለጻ ስላይዶች

ከፈተናው አንድ ቀን አስቀድመው ስላይዶችዎን ለእያንዳንዱ ፈታኝ በኢሜይል ይላኩ።

### የፈተናው ዕለት

ገለጻው 15 ደቂቃ ይወስዳል። ፈተናው ድብልቅ ከሆነ በርቀት ከሚሳተፉ ፈታኞች ጋር ግንኙነቱን ለማዘጋጀት የሚያስችል በቂ ጊዜ ቀድመው ይድረሱ።

## ከፈተናው በኋላ የሚከናወኑ ተግባራት

### የማስገቢያ ቅጾች

የድህረ ምረቃ ጥናቶች ፋኩልቲን (FGS) የመመረቂያ ጽሑፍ ማስገቢያ መመሪያ ያንብቡ። መመሪያው እርስዎ የሚያዘጋጇቸውን ወይም ከአማካሪዎ የሚያገኟቸውን ቅጾች ይዘረዝራል።

### የተፈረሙ ሰነዶች

ኮሚቴው የጠየቃቸውን ማሻሻያዎች ያድርጉ። ከዚያም ፊርማዎቹን ለማመቻቸት አማካሪዎን ያነጋግሩ። ፈታኝ ኮሚቴው Thesis Approvalን ይፈርማል። አማካሪዎ Notice of Completionን ሞልተው ይፈርማሉ። በአንዳንድ ሁኔታዎች የthesis withhold ቅጽ ያስፈልጋል። በዚያ ቅጽ ላይ ለመረጡት አማራጭ የሚያስፈልገውን ደጋፊ ሰነድ ያያይዙ።

### የቢሮ ማጽደቅ

የተፈረሙትን ሰነዶች ወደ ESE የድህረ ምረቃ ቢሮ ይላኩ። ቢሮው የድህረ ምረቃ ፕሮግራም ዳይሬክተሩን ፊርማ አስገኝቶ ሰነዶቹን ይመልስልዎታል።

### የመመረቂያ ጽሑፍ ማስገባት

የመመረቂያ ጽሑፍዎን አስገብተው ለማጠናቀቅ የFGSን መመሪያ ይከተሉ።

### ጠረጴዛ እና ቁልፎች

የመመረቂያ ጽሑፉን ለFGS ካስገቡ በኋላ የተመደበልዎትን ጠረጴዛ ወይም የቢሮ ቦታ ያስለቅቁ። ቁልፎችዎን ለመመለስና መዝገብዎን ለማዘጋት የትምህርት ክፍሉን ቢሮ ያነጋግሩ።

## ምንጭ

ይህ የማረጋገጫ ዝርዝር በኤሌክትሪካል እና ሶፍትዌር ምህንድስና ትምህርት ክፍል የሚገኘውን የENEL የድህረ ምረቃ ፕሮግራም ይመለከታል። የመመረቂያ ጽሑፍ አስገባብ የሚመራው በድህረ ምረቃ ጥናቶች ፋኩልቲ ደንቦች ነው። እዚህ በተጠቀሰ በየትኛውም እርምጃ ላይ ከመተማመንዎ በፊት የትምህርት ክፍሉን ወቅታዊ [የፕሮግራም ግብዓቶች ገጽ](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) እና ወቅታዊውን የFGS መመሪያ ይመልከቱ።
