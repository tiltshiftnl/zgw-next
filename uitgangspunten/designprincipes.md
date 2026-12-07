---
layout: default
title: Designprincipes
parent: Uitgangspunten
nav_order: 4
---

# Designprincipes

Deze principes helpen ons om keuzes te maken.

1. **Van buiten naar binnen.** De use case is het startpunt. We ontwerpen vanuit wat iemand buiten het zakendomein nodig heeft, niet vanuit hoe zaken zijn opgeslagen.
2. **Naast [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/).** ZGW Next vult de bestaande API's aan. CRUD-operaties op zaken blijven in [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/).
3. **In lijn met wat er al is.** We gebruiken bestaande begrippen en [open standaarden](https://www.forumstandaardisatie.nl/open-standaarden) en bedenken alleen iets nieuws als dat nodig is.
4. **Gezamenlijk.** Gemeenten, leveranciers en andere gebruikers ontwerpen nieuwe API's [samen]({% link community/index.md %}), bijvoorbeeld in een design sprint van een week.
5. **Minimale aansluitinspanning.** Aansluiten moet zo weinig mogelijk werk kosten. Daarom bundelen we calls die vaak samen worden gedaan, maken we duidelijk wat een call doet en leveren we bij elke uitgewerkte API een [OpenAPI-document]({% link apis/index.md %}) en [schema's]({% link schemas/index.md %}).
6. **Eén endpoint is één API.** Elke API heeft één doel en een eigen spec.
7. **Betekenis hoort bij de spec.** Een spec beschrijft niet alleen de call, maar ook wat het antwoord betekent en hoe de begrippen samenhangen. Elk domein heeft daarvoor één [conceptueel model]({% link modellen/index.md %}).
8. **Het domein bepaalt de betekenis.** Een experience API komt altijd vanuit een domein, zoals MijnServices. Het antwoord betekent overal hetzelfde, hoe een organisatie haar zaken ook inricht.
9. **Vaste regelmaat.** De set API's verandert snel, maar wel op vaste momenten. Aan de versie zie je [hoe snel een API verandert]({% link community/roadmap.md %}#hoe-snel-verandert-een-api).
10. **Duidelijke roadmap.** Iedereen kan zien [wat eraan komt en wanneer]({% link community/roadmap.md %}), en hoe ver elke API is.
