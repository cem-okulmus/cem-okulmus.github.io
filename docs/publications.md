# Publications

## 2027

### Combining Shapes and Rules
accepted: true 
venue: 41st Annual AAAI Conference on Artificial Intelligence (AAAI 27)
type: Conference
location: Montréal, Canada
dates: 2027-02-16 to 2027-02-23
authors: Shqiponja Ahmetaj, Iovka Boneva, Jan Hidders,Maxime Jakubowski, José Emilio Labra Gayo, Wim Martens, Filip Murlak, Cem Okulmus, Anouk Michelle Oudshoorn, Ognjen Savković, Mantas Šimkus, Dominik Tomaszuk
tags: SHACL, Graph schemas, Rule-based derivation
arxiv: https://doi.org/10.48550/arXiv.2612.11016
code: https://github.com/cem-okulmus/shawellRules


## 2026


### [sheval: An RDF data shapes evaluation tool and test-suite for recursive shapes](https://doi.org/10.83095/ceurws_04322_013)
venue: 2nd International Workshop on Data Management for Knowledge Graphs (DMKG26)
type: Workshop
location: Bari, Italy
dates: 2026-10-25
colocation: the 25th International Semantic Web Conference (ISWC 2026)
authors: Shqiponja Ahmetaj, Iovka Boneva, Jan Hidders,Maxime Jakubowski, José Emilio Labra Gayo, Wim Martens, Filip Murlak, Cem Okulmus, Ognjen Savković, Mantas Šimkus, Dominik Tomaszuk
tags: SHACL, ShEx, Graph schemas
pdf: https://ceur-ws.org/Vol-4322/paper_21.pdf
arxiv: https://doi.org/10.48550/arXiv.2609.05944
code: https://github.com/cogsl/sheval
tldr: This tool was created as part of our work on recursive SHACL (see [KR 2026](#kr26)). It aims to easily allow a user to cross-compare SHACL validation of recursive schemas for different SHACL validation engines and also contains a small scale test-suite that aims to test how a validation engines compares to the semantics we analyse in that [paper](#kr26).


### [Rewriting Ontology-Mediated Property Graph Queries into GQL](https://doi.org/10.1145/3799682.3841030)
venue: 35th International ACM Conference on Information and Knowledge Management (CIKM 2026)
type: Conference
location: Rome, Italy
dates: 2026-11-07 to 2026-11-11
authors: Bianca Löhnert, Nikolaus Augsten, Cem Okulmus and Magdalena Ortiz
tags: Graph queries, Ontology-mediated querying, Query rewriting, Description logics
pdf: https://dl.acm.org/doi/pdf/10.1145/3799682.3841030
arxiv: https://doi.org/10.48550/arXiv.2608.20092
code: https://gitlab.com/austrian-neurocloud/software/owl2cypher
tldr: This is our latest published work on the topic of bringing Ontology-Based Data-Access to the world of graph data bases. Compared to our previous paper (see [ESWC 2025](#eswc25)), we consider a much richer set of navigational queries as the input of rewriting, and in the output language we fully exploit the expressive power of GQL, the recently standardised graph query language.

### [Shapes from Examples: Foundations of Shape Learning in Recursive SHACL](https://doi.org/10.1007/978-3-032-42015-2_19)
venue: 25th International Semantic Web Conference (ISWC 2026)
type: Conference
location: Bari, Italy
dates: 2026-10-25 to 2026-10-29
authors: Bente Gortworst, Cem Okulmus, Magdalena Ortiz and Anni-Yasmin Turhan
tags: SHACL, Graph schemas, Learnability, Description logics
pdf: https://link.springer.com/content/pdf/10.1007/978-3-032-42015-2_19.pdf
arxiv: https://doi.org/10.48550/arXiv.2607.27934
tldr: Shape Learning refers to the process of generating parts of a SHACL schema (the so-called shapes), in this case from labelled examples. The goal is to find a _fitting_ shape, in the sense that it includes all positively-labelled examples and none of the negatively-labelled ones.    
	In this work, we provide the first algorithm for learning such fitting shapes for a given fragment of SHACL, computing not only arbitrary fittings, but also the *most specific fittings*.  
	This is the start of a larger project, where the ultimate aim is to have systems that can _automatically generate entire SHACL schemas, with formal guarantees_ on its correctness w.r.t. the examples the shapes were learned from.

### [Querying Interval-Based Temporal Data with SPARQL](https://drops.dagstuhl.de/entities/document/10.4230/OASIcs.TIME.2026.6)
venue: 33rd International Symposium on Temporal Representation and Reasoning (TIME 2026)
type: Conference
location: Cork, Ireland
dates: 2026-09-01 to 2026-09-03
colocation: the 37th International Conference on Principles of Diagnosis and Resilient Systems (DX'26)
authors: Julien Corman, Roman Kontchakov and Cem Okulmus
pdf: https://drops.dagstuhl.de/storage/01oasics/oasics-vol146-time2026/OASIcs.TIME.2026.6/OASIcs.TIME.2026.6.pdf
tags: Temporal OBDA, Query languages
slides: assets/talk/time26_talk_slides.pdf
tldr: We present a syntactic extension of SPARQL&mdash;built ontop of SPARQL 1.2&mdash;that has 
	1) interval temporal variables as first-class objects,
	2) allows simple joining over these temporal variables, and
	3) can easily describe user-defined predicate over temporal variables.  
	
	This language will serve as the front-end language of a temporal extension of the Ontology-Based Data-Access system ONTOP, which is part of our on-going work.

### [Reaching for the stars in $\mathcal{EL}^*$ concept learning](https://ceur-ws.org/Vol-4230/dl-paper19.pdf)
venue: 39th International Workshop on Description Logics (DL 2026)
type: Workshop
location: Lisbon, Portugal
dates: 2026-07-17 to 2026-07-19
colocation: the 23rd International Conference on Principles of Knowledge Representation and Reasoning (KR 2026), as part of the Federated Logic Conference (FLoC 2026)
authors: Bente Gortworst, Cem Okulmus, Magdalena Ortiz, Anni-Yasmin Turhan
tags: Learnability, Description logics
pdf: https://ceur-ws.org/Vol-4230/dl-paper19.pdf

### [Common Foundations for Recursive Shape Languages](https://doi.org/10.24963/kr.2026/1)
id:kr26
venue: 23rd International Conference on Principles of Knowledge Representation and Reasoning (KR 2026)
type: Conference
location: Lisbon, Portugal
dates: 2026-07-20 to 2026-07-23
colocation: the other conferences of the Federated Logic Conference (FLoC 2026)
authors: Shqiponja Ahmetaj, Iovka Boneva, Jan Hidders, Maxime Jakubowski, José Emilio Labra Gayo, Wim Martens, Fabio Mogavero, Filip Murlak, Cem Okulmus, Ognjen Savković, Mantas Šimkus, Dominik Tomaszuk
tags: SHACL, ShEx, Graph schemas
pdf: https://proceedings.kr.org/2026/1/kr2026-0001-ahmetaj-et-al.pdf
arxiv: https://doi.org/10.48550/arXiv.2604.20946
slides: assets/talk/RecFound_Shape_Lang_kr_talk.pdf

### [Selective Use of Yannakakis’ Algorithm for Consistent Performance Gains](https://ceur-ws.org/Vol-4186/paper2.pdf)
venue: 28th International Workshop on Design, Optimization, Languages and Analytical Processing of Big Data (DOLAP 2026)
type: Workshop
location: Tampere, Finland
dates: 2026-03-24
colocation: the 29th International Conference on Extending Database Technology and the 28th International Conference on Database Theory (EDBT/ICDT 2026)
authors: Daniela Böhm, Georg Gottlob, Matthias Lanzinger, Davide Mario Longo, Cem Okulmus, Reinhard Pichler, Alexander Selzer
tags: Query optimisation
pdf: https://ceur-ws.org/Vol-4186/paper2.pdf
description: Won the <a href="assets/dolap_award.jpg"><strong>🖼Best Paper Award</strong></a> for DOLAP 2026.
arxiv: https://doi.org/10.48550/arXiv.2502.20233
code: https://github.com/dbai-tuw/yannakakis-rewriting

## 2025

### [Common Foundations for SHACL, ShEx, and PG-Schema](https://doi.org/10.1145/3696410.3714694)
venue: The Web Conference 2025 (WWW '25)
type: Conference
location: Sydney, Australia
dates: 2025-04-28 to 2025-05-02
authors: Shqiponja Ahmetaj, Iovka Boneva, Jan Hidders, Katja Hose, Maxime Jakubowski, José Emilio Labra Gayo, Wim Martens, Fabio Mogavero, Filip Murlak, Cem Okulmus, Axel Polleres, Ognjen Savković, Mantas Šimkus, Dominik Tomaszuk
tags: SHACL, ShEx, Graph schemas
pdf: https://dl.acm.org/doi/pdf/10.1145/3696410.3714694
arxiv: https://doi.org/10.48550/arXiv.2502.01295
slides: assets/talk/Common_Foundations_for_SHACL__ShEx__and_PG_Schema__OLD_.pdf

### [Soft and Constrained Hypertree Width](https://doi.org/10.1145/3725251)
venue: 44th Symposium on Principles of Database Systems (PODS 25)
	Volume 3, Proceedings of the ACM on Management of Data
type: Conference, Journal
location: Berlin, Germany
dates: 2025-06-22 to 2025-06-27
colocation: the 2025 ACM SIGMOD International Conference on Management of Data (SIGMOD 2025)
published: 2025-06-09
authors: Matthias Lanzinger, Cem Okulmus, Reinhard Pichler, Alexander Selzer, Georg Gottlob
tags: Hypergraph decompositions, Query optimisation
pdf: https://dl.acm.org/doi/pdf/10.1145/3725251
arxiv: https://doi.org/10.48550/arXiv.2412.11669

### [Towards Practicable Algorithms for Rewriting Graph Queries Beyond DL-Lite](https://doi.org/10.1007/978-3-031-94575-5_19)
id: eswc25
venue: 22nd European Semantic Web Conference (ESWC 2025)
type: Conference
location: Portorož, Slovenia
dates: 2025-06-01 to 2025-06-05
authors: Bianca Löhnert, Nikolaus Augsten, Cem Okulmus, Magdalena Ortiz
tags: Graph queries, Ontology-mediated querying, Query rewriting, Description logics
arxiv: https://doi.org/10.48550/arXiv.2405.18181
slides: https://easychair.org/smart-slide/slide/wXLc

### [Query Rewriting for Nested Navigational Queries over Property Graphs](https://ceur-ws.org/Vol-4091/paper40.pdf)
venue: 38th International Workshop on Description Logics (DL 2025)
type: Workshop
location: Opole, Poland
dates: 2025-09-03 to 2025-09-06
authors: Bianca Löhnert, Nikolaus Augsten, Cem Okulmus, Magdalena Ortiz
tags: Graph queries, Ontology-mediated querying, Query rewriting, Description logics
pdf: https://ceur-ws.org/Vol-4091/paper40.pdf

## 2024

### [Fast Parallel Hypertree Decompositions in Logarithmic Recursion Depth (Journal article)](https://doi.org/10.1145/3638758)
venue: Volume 49, ACM Transactions on Database Systems (TODS)
type: Journal
published: 2024-02-28
authors: Georg Gottlob, Matthias Lanzinger, Cem Okulmus, Reinhard Pichler
tags: Hypergraph decompositions, Parallel algorithms
pdf: https://dl.acm.org/doi/pdf/10.1145/3638758
preview: assets/papers/tods24.pdf

### [SHACL Validation under the Well-founded Semantics](https://doi.org/10.24963/kr.2024/52)
id: kr24
venue: 21st International Conference on Principles of Knowledge Representation and Reasoning (KR 2024)
type: Conference
location: Hanoi, Vietnam
dates: 2024-11-02 to 2024-11-08
authors: Cem Okulmus, Mantas Šimkus
tags: SHACL, Graph schemas, Well-founded semantics
pdf: https://proceedings.kr.org/2024/52/kr2024-0052-okulmus-et-al.pdf
code: https://github.com/cem-okulmus/shawell
slides: assets/talk/CemOkulmus_SHACLValidationUnderWFS.pdf

### [Towards Practicable Algorithms for Rewriting Graph Queries Beyond DL-Lite (Extended Abstract)](https://ceur-ws.org/Vol-3739/abstract-17.pdf)
venue: 37th International Workshop on Description Logics (DL 2024)
type: Workshop
location: Bergen, Norway
dates: 2024-06-18 to 2024-06-21
authors: Bianca Löhnert, Nikolaus Augsten, Cem Okulmus, Magdalena Ortiz
tags: Graph queries, Ontology-mediated querying, Query rewriting, Description logics
pdf: https://ceur-ws.org/Vol-3739/abstract-17.pdf

### [Expressive Power and Complexity Results for SIGNAL, an Industry-scale Process Query Language](https://doi.org/10.1007/978-3-031-70418-5_1)
venue: 22nd International Conference on Business Process Management (BPM 2024) - Forum paper
type: Conference
location: Kraków, Poland
dates: 2024-09-01 to 2024-09-06
authors: Timotheus Kampik, Cem Okulmus
tags: Process querying, Query languages, Complexity
arxiv: https://arxiv.org/abs/2310.14939

### [One Language to Rule Them All: Behavioural Querying of Process Data Using SQL](https://doi.org/10.1007/978-3-031-82225-4_2)
venue: 9th International Workshop on Process Querying, Manipulation, and Intelligence (PQMI 2024)
type: Workshop
location: Kongens Lyngby, Denmark
dates: 2024-10-14
colocation: the 6th International Conference on Process Mining (ICPM 2024)
authors: Jakob Brand, Timotheus Kampik, Cem Okulmus, Matthias Weidlich
tags: Process querying, Query languages
pdf: https://link.springer.com/content/pdf/10.1007/978-3-031-82225-4_2.pdf
preview: assets/papers/pqmi24.pdf

## 2023

### [Structure-Guided Query Evaluation: Towards Bridging the Gap from Theory to Practice.](https://arxiv.org/abs/2303.02723)
venue: Preprint
type: Preprint
published: 2023-03-05
authors: Georg Gottlob, Matthias Lanzinger, Davide Mario Longo, Cem Okulmus, Reinhard Pichler, Alexander Selzer
tags: Hypergraph decompositions, Query optimisation
arxiv: https://arxiv.org/abs/2303.02723

### [Incremental Updates of Generalized Hypertree Decompositions](https://dl.acm.org/doi/10.1145/3578266)
venue: Volume 27, ACM Journal of Experimental Algorithmics (JEA)
type: Journal
published: 2023-03-03
authors: Georg Gottlob, Matthias Lanzinger, Davide Mario Longo, Cem Okulmus
tags: Hypergraph decompositions, Incremental algorithms
pdf: https://dl.acm.org/doi/pdf/10.1145/3578266
arxiv: https://doi.org/10.48550/arXiv.2209.10375

### [Rewriting Ontology-Mediated Navigational Queries into Cypher](https://ceur-ws.org/Vol-3515/paper-9.pdf)
venue: 36th International Workshop on Description Logics (DL 2023)
type: Workshop
location: Rhodes, Greece
dates: 2023-09-02 to 2023-09-04
colocation: the 20th International Conference on Principles of Knowledge Representation and Reasoning (KR 2023) and the 21st International Workshop on Non-Monotonic Reasoning (NMR 2023)
authors: Nikola Dragovic, Cem Okulmus, Magdalena Ortiz
tags: Graph queries, Ontology-mediated querying, Query rewriting, Description logics
pdf: https://ceur-ws.org/Vol-3515/paper-9.pdf
slides: assets/talk/talk_DL23.pdf

### [On the Way to Temporal OBDA Systems (short paper)](https://ceur-ws.org/Vol-3409/paper4.pdf)
venue: 15th Alberto Mendelzon International Workshop on Foundations of Data Management (AMW 2023)
type: Workshop
location: Santiago, Chile
dates: 2023-05-22 to 2023-05-26
authors: Diego Calvanese, Cem Okulmus, Magdalena Ortiz, Mantas Šimkus
tags: Temporal OBDA
pdf: https://ceur-ws.org/Vol-3409/paper4.pdf
slides: assets/talk/talk_amw23.pdf

### [Reaching Back to Move Forward: Using Old Ideas to Achieve a New Level of Query Optimization (short paper)](https://ceur-ws.org/Vol-3409/paper6.pdf)
venue: 15th Alberto Mendelzon International Workshop on Foundations of Data Management (AMW 2023)
type: Workshop
location: Santiago, Chile
dates: 2023-05-22 to 2023-05-26
authors: Georg Gottlob, Matthias Lanzinger, Davide Mario Longo, Cem Okulmus, Reinhard Pichler, Alexander Selzer
tags: Query optimisation
pdf: https://ceur-ws.org/Vol-3409/paper6.pdf

## 2022

### [Fast and parallel decomposition of constraint satisfaction problems (Journal article)](https://doi.org/10.1007/s10601-022-09332-1)
venue: Volume 27, Constraints - An International Journal
type: Journal
published: 2022-06-03
authors: Georg Gottlob, Cem Okulmus, Reinhard Pichler
tags: Hypergraph decompositions, Constraint satisfaction, Parallel algorithms
pdf: https://link.springer.com/content/pdf/10.1007/s10601-022-09332-1.pdf
preview: assets/papers/constraints22.pdf

### [Parallel Computation of Structural Decompositions](https://doi.org/10.34726/hss.2023.108704)
venue: PhD Thesis, Technische Universität Wien
type: Thesis
dateline: Submitted on 19 October 2022. Defended on 29 November 2022.
sortdate: 2022-10-19
authors: Cem Okulmus
tags: Hypergraph decompositions, Parallel algorithms
pdf: https://repositum.tuwien.at/bitstream/20.500.12708/139977/1/Okulmus%20Cem%20-%202023%20-%20Parallel%20Computation%20of%20Structural%20Decompositions.pdf

### [Fast Parallel Hypertree Decompositions in Logarithmic Recursion Depth.](https://doi.org/10.1145/3517804.3524153)
venue: 41st Symposium on Principles of Database Systems (PODS 22)
type: Conference
location: Philadelphia, USA
dates: 2022-06-12 to 2022-06-17
colocation: the 2022 ACM SIGMOD International Conference on Management of Data (SIGMOD 2022)
authors: Georg Gottlob, Matthias Lanzinger, Cem Okulmus, Reinhard Pichler
tags: Hypergraph decompositions, Parallel algorithms
pdf: https://dl.acm.org/doi/pdf/10.1145/3517804.3524153
arxiv: https://arxiv.org/abs/2104.13793
code: https://github.com/cem-okulmus/log-k-decomp
slides: assets/talk/talk.pdf

## 2020

### [Fast and Parallel Decomposition of Constraint Satisfaction Problems.](https://doi.org/10.24963/ijcai.2020/161)
venue: 29th International Joint Conference on Artificial Intelligence (IJCAI-20)
type: Conference
location: Online
dates: 2021-01-07 to 2021-01-15
authors: Georg Gottlob, Cem Okulmus, Reinhard Pichler
tags: Hypergraph decompositions, Constraint satisfaction, Parallel algorithms
pdf: https://www.ijcai.org/proceedings/2020/0161.pdf
code: https://github.com/cem-okulmus/BalancedGo
slides: assets/talk/talk_15min.pdf

### [The Hypertrac Project: Recent progress and future research directions on hypergraph decompositions](https://doi.org/10.1007/978-3-030-58942-4_1)
venue: Integration of Constraint Programming, Artificial Intelligence, and Operations Research - 17th International Conference (CPAIOR 2020)
type: Conference
location: Online
dates: 2020-09-21 to 2020-09-24
authors: Georg Gottlob, Matthias Lanzinger, Davide Mario Longo, Cem Okulmus, Reinhard Pichler
tags: Hypergraph decompositions, Constraint satisfaction
arxiv: https://arxiv.org/abs/2012.14762

## 2019

### [Parallel Computation of Generalized Hypertree Decompositions (short paper)](https://ceur-ws.org/Vol-2369/short03.pdf)
venue: 13th Alberto Mendelzon International Workshop on Foundations of Data Management (AMW 2019)
type: Workshop
location: Asunción, Paraguay
dates: 2019-06-03 to 2019-06-07
authors: Georg Gottlob, Cem Okulmus, Reinhard Pichler
tags: Hypergraph decompositions, Parallel algorithms
pdf: https://ceur-ws.org/Vol-2369/short03.pdf
slides: assets/talk/amw19.pdf
