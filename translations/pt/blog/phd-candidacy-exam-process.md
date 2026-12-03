---
layout: post
lang: pt
permalink: /pt/blog/phd-candidacy-exam-process/
title: "O processo do exame de qualificação do doutorado"
seo_title: "O processo do exame de qualificação do doutorado, passo a passo | DENOS Lab"
date: 2026-09-09
display_date: "9 de set. de 2026"
author: Steve Drew
categories: [Pós-graduação, Etapas do doutorado]
mermaid: true
summary: "O departamento publica o cronograma da qualificação do doutorado como uma tabela de etapas e prazos. Este diagrama o desenha como um único percurso. Todos os prazos são contados em meses a partir da matrícula inicial."
description: "O processo de qualificação do doutorado no programa de pós-graduação ENEL da Universidade de Calgary, apresentado como um fluxograma, com cada etapa e seu prazo em meses a partir da matrícula inicial."
---
Todo estudante de doutorado do Departamento de Engenharia Elétrica e de Software cumpre as mesmas etapas antes de se tornar candidato. O departamento as publica como uma tabela de etapas e prazos. O diagrama abaixo desenha essas mesmas etapas como um único percurso. Todos os prazos são contados em meses a partir da matrícula inicial.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Matrícula inicial&lt;br/&gt;Mês 0"]) --> S1

    S1["&lt;b&gt;1. Formação do comitê de orientação&lt;/b&gt;&lt;br/&gt;Orientador, coorientador se houver,&lt;br/&gt;e dois membros adicionais&lt;br/&gt;&lt;i&gt;Até o mês 3&lt;/i&gt;"]
    S2["&lt;b&gt;2. Reunião preliminar do comitê de orientação&lt;/b&gt;&lt;br/&gt;Formulário de feedback para a Secretaria de Pós-Graduação do ESE,&lt;br/&gt;endossado pelo comitê em resposta por e-mail&lt;br/&gt;&lt;i&gt;Meses 5 a 10&lt;/i&gt;"]
    S3["&lt;b&gt;3. Disciplinas concluídas&lt;/b&gt;&lt;br/&gt;6 unidades após um mestrado ou 18 unidades após uma graduação,&lt;br/&gt;pelo menos metade cursada no departamento&lt;br/&gt;&lt;i&gt;Até o mês 12&lt;/i&gt;"]
    S4["&lt;b&gt;4. Formação da banca do exame de qualificação&lt;/b&gt;&lt;br/&gt;Comitê de orientação, um examinador interno&lt;br/&gt;e um examinador interno ou externo&lt;br/&gt;&lt;i&gt;Até o mês 16&lt;/i&gt;"]
    S5["&lt;b&gt;5. Entrega da proposta de tese escrita&lt;/b&gt;&lt;br/&gt;O orientador a envia à Secretaria de Pós-Graduação do ESE,&lt;br/&gt;que a distribui à CEC com o formulário de avaliação&lt;br/&gt;&lt;i&gt;Até o mês 18&lt;/i&gt;"]
    EVAL["Cada membro da CEC devolve uma avaliação escrita&lt;br/&gt;com recomendação de aprovação ou reprovação para&lt;br/&gt;a revisão da pesquisa e a proposta de pesquisa&lt;br/&gt;&lt;i&gt;Em até 1 mês após receber a proposta&lt;/i&gt;"]
    GATE{"Proposta escrita&lt;br/&gt;aprovada?"}
    REDO["Revisar a proposta escrita&lt;br/&gt;com o comitê de orientação"]
    S6["&lt;b&gt;6. Definição dos tópicos da área de estudo&lt;/b&gt;&lt;br/&gt;Formulário de tópicos do exame oral para a Secretaria de Pós-Graduação do ESE&lt;br/&gt;pelo menos 3 meses antes do exame oral&lt;br/&gt;&lt;i&gt;Até o mês 19, pode correr em paralelo à etapa 5&lt;/i&gt;"]
    S7["&lt;b&gt;7. Exame oral combinado da área de estudo&lt;br/&gt;e da proposta de tese&lt;/b&gt;&lt;br/&gt;O orientador avisa a secretaria com 3 semanas de antecedência,&lt;br/&gt;a secretaria reserva a sala e um presidente neutro&lt;br/&gt;&lt;i&gt;Recomendado até o mês 22&lt;/i&gt;"]
    S8["&lt;b&gt;8. Aprovação da candidatura&lt;/b&gt;&lt;br/&gt;A Secretaria de Pós-Graduação do ESE envia a recomendação&lt;br/&gt;de admissão à candidatura à Faculdade de Pós-Graduação"]
    DONE(["Candidato ao doutorado"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|Aprovada| S7
    GATE -->|Reprovada| REDO
    REDO --> S5
    S6 --> S7 --> S8 --> DONE

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef gate fill:#fdf6da,stroke:#c79a06,stroke-width:1.5px,color:#1b2330
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class S1,S2,S3,S4,S5,S6,S7,S8 milestone
    class EVAL,REDO support
    class GATE gate
    class START,DONE terminus
</pre>
<figcaption>O cronograma da qualificação do doutorado no programa de pós-graduação ENEL, com todos os prazos contados em meses a partir da matrícula inicial.</figcaption>
</figure>

## A estrutura do diagrama

A coluna central indica a ordem obrigatória. Os tópicos da área de estudo se ramificam para o lado. A banca do exame de qualificação pode defini-los assim que é formada. O formulário costuma ser enviado junto com a proposta escrita. O exame oral só pode ser marcado depois que a proposta escrita for aprovada.

## As etapas

### 1. Comitê de orientação, até o mês 3

O estudante e o orientador indicam um comitê de orientação em até três meses após a matrícula inicial. O comitê é formado pelo orientador, por um coorientador, se houver, e por mais dois membros. Ele apoia tanto o estudante quanto o orientador. As boas práticas da Faculdade de Pós-Graduação para comitês de orientação e a seção G.J.5 do catálogo acadêmico da universidade definem esse papel.

### 2. Reunião preliminar do comitê de orientação, meses 5 a 10

O orientador preenche o formulário de feedback do comitê de orientação e o envia à Secretaria de Pós-Graduação do ESE. O estudante envia os formulários da reunião à secretaria com cópia para o comitê. Cada membro endossa o formulário respondendo ao e-mail. Os membros podem acrescentar seus próprios comentários. A documentação do departamento para esta etapa está nas seções C e C1. Essas seções tratam da reunião preliminar do comitê de orientação e da reunião obrigatória do comitê de orientação para todos os estudantes de doutorado do ESE.

### 3. Disciplinas, até o mês 12

Os estudantes que ingressam com mestrado cursam 6 unidades de pós-graduação além desse título. Isso equivale a uma disciplina anual completa. Os estudantes que ingressam com graduação cursam 18 unidades, ou três equivalentes de disciplina anual completa. Pelo menos metade das disciplinas vem do programa do departamento. Recomenda-se que os estudantes escolham as disciplinas com o orientador. Quem cursou Engineering 601 e Engineering 603 durante o mestrado não precisa repeti-las.

### 4. Banca do exame de qualificação, até o mês 16

A banca do exame de qualificação (CEC) acrescenta dois examinadores ao comitê de orientação. O primeiro é interno. O segundo é interno ou externo. O segundo examinador pode vir do próprio departamento. Ele precisa atuar fora da área temática da tese.

### 5. Proposta de tese escrita, até o mês 18

O orientador envia a proposta de tese escrita à Secretaria de Pós-Graduação do ESE. A secretaria a encaminha aos membros da CEC com o formulário de avaliação. Cada membro envia por e-mail uma avaliação escrita ao presidente e à secretaria. Cada membro também recomenda a aprovação ou a reprovação da seção de revisão da pesquisa e da seção de proposta de pesquisa. Os membros têm um mês a partir do dia em que recebem a proposta.

### 6. Tópicos da área de estudo, até o mês 19

A CEC define os tópicos da área de estudo (FoS) no formulário de tópicos do exame oral da área de estudo do ESE. O formulário está na [página de recursos do programa](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) do departamento. Ele deve chegar à Secretaria de Pós-Graduação do ESE pelo menos três meses antes da data prevista para o exame oral. O estudante e seu comitê podem preenchê-lo a qualquer momento. Os tópicos normalmente são definidos quando o comitê já compreende a tese proposta. O formulário costuma ser enviado junto com a proposta escrita.

### 7. Exame oral combinado da área de estudo e da proposta de tese, recomendado até o mês 22

O orientador marca o exame depois que a proposta escrita é aprovada. O orientador avisa a Secretaria de Pós-Graduação do ESE pelo menos três semanas antes da data proposta. Esse aviso dá à secretaria tempo para organizar a logística e encontrar um presidente neutro. O orientador envia à secretaria a data, o horário e a composição da CEC. A secretaria reserva uma sala. A secretaria prepara o aviso de exame oral para a assinatura do estudante, do orientador e do coordenador do programa de pós-graduação. A secretaria também prepara o relatório do exame oral de qualificação.

### 8. Aprovação da candidatura

A Secretaria de Pós-Graduação do ESE prepara a recomendação de admissão à candidatura e a envia à Faculdade de Pós-Graduação. O estudante então se torna candidato ao doutorado.

## A pressão do cronograma

As avaliações da CEC levam até um mês. O formulário da área de estudo deve ser entregue três meses antes do exame oral. O mês 18 para a proposta escrita e o mês 22 para o exame oral são mais apertados do que parecem. Comece a redigir a proposta bem antes do mês 18.

## Fonte

Este cronograma se aplica ao programa de pós-graduação ENEL do Departamento de Engenharia Elétrica e de Software. Prevalecem o catálogo acadêmico da universidade e os regulamentos da Faculdade de Pós-Graduação. Consulte a versão atual da [página de recursos do programa](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) do departamento antes de confiar em qualquer data mencionada aqui.
