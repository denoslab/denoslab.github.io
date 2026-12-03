---
layout: post
lang: pt
permalink: /pt/blog/denos-lab-badges/
title: "As insígnias do DENOS Lab"
seo_title: "O sistema de insígnias do DENOS Lab | DENOS Lab"
date: 2026-09-13
display_date: "13 de set. de 2026"
author: Steve Drew
categories: [Vida do laboratório]
mermaid: true
summary: "Cada membro agora exibe uma fileira de pequenos discos ao lado do nome. Cada disco marca algo desbloqueado, de um estágio a um artigo aceito. O diagrama mostra a ordem em que eles costumam chegar."
description: "O sistema de insígnias do site do DENOS Lab, o significado de cada uma das sete insígnias, seu agrupamento por cor e a ordem em que os membros costumam conquistá-las."
---
{% include badge-sprite.html %}
Cada membro do DENOS Lab exibe uma fileira de pequenos discos ao lado do nome. Cada disco é uma insígnia que marca algo que o membro desbloqueou. As insígnias aparecem na grade da equipe, na página da equipe e no topo de cada perfil. Passe o cursor sobre uma delas para ler seu nome.

## As insígnias

{% include badge-legend.html %}

## Os grupos de cores

A cor classifica uma insígnia conforme o tipo de conquista que ela representa. O cinza-ardósia, o azul e o azul-marinho marcam os programas de formação. O par dourado marca a produção científica. O verde e o violeta marcam a contribuição para o laboratório e para a área. Quem tem insígnias dos três grupos fez mais do que cursar disciplinas.

## A progressão típica

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Chegada ao DENOS Lab"])
    I["&lt;b&gt;Programa de estágio desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Chegou por meio de um estágio&lt;/i&gt;"]
    M["&lt;b&gt;Programa de mestrado desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Matriculou-se no programa de mestrado&lt;/i&gt;"]
    P["&lt;b&gt;Programa de doutorado desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Matriculou-se no programa de doutorado&lt;/i&gt;"]
    SUB["&lt;b&gt;Submissão de artigo desbloqueada&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Submeteu um artigo a uma conferência ou a um periódico&lt;/i&gt;"]
    ACC["&lt;b&gt;Aceitação de artigo desbloqueada&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Teve um artigo aceito&lt;/i&gt;"]
    TCH["&lt;b&gt;Docência desbloqueada&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Ministrou uma disciplina ou atuou na monitoria&lt;/i&gt;"]
    SRV["&lt;b&gt;Serviço à comunidade desbloqueado&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Revisou artigos ou ajudou a organizar uma conferência&lt;/i&gt;"]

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
<figcaption>A ordem em que as insígnias costumam chegar. As setas tracejadas valem para os membros que entram diretamente em um programa de pós-graduação.</figcaption>
</figure>

A maioria dos membros começa por uma das três insígnias de programa. Quem chega para um verão começa pelo estágio. Quem chega para um mestrado ou doutorado começa mais abaixo, seguindo uma seta tracejada. Os artigos não se restringem a um nível de programa, e o laboratório tem estagiários com artigos aceitos. A docência e o serviço costumam chegar durante o doutorado.

## As insígnias de matrícula

As insígnias de programa dizem “Programa desbloqueado” porque marcam a matrícula. Um estudante de doutorado tem a insígnia Programa de doutorado desbloqueado desde o dia em que se matricula. Concluir o curso é outra história, e a insígnia não acompanha isso.

## A concessão das insígnias

Uma insígnia é uma entrada no arquivo do membro no site.

    badges: [intern, paper-accepted]

Essa linha exibe quatro discos. A aceitação pressupõe a submissão, de modo que a insígnia de submissão nunca precisa ser listada. As definições ficam em um único arquivo de dados. Ele guarda cada rótulo, suas duas cores e seu ícone. Uma nova insígnia precisa de uma entrada nesse arquivo e de um ícone no sprite.

A maioria das concessões vem de informações que o site já possui. A função de um membro define a insígnia de programa. As publicações listadas em um perfil definem a aceitação de artigo.

## A concessão de docência e serviço

A docência e o serviço são as duas insígnias que o site não consegue deduzir sozinho. Ninguém registra quem ministrou uma disciplina ou revisou artigos para uma conferência ou um periódico. Cada uma é concedida manualmente. Os membros do laboratório que fizeram uma coisa ou outra devem avisar, e a insígnia será adicionada.
