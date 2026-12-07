---
layout: default
title: Werkwijze
parent: ZGW Next
nav_order: 2
has_toc: false
---

# Werkwijze

Zo maken we de API's van ZGW Next.

## Van use case naar API

Elke API begint bij een use case. Van daaruit werken we stap voor stap naar een spec:

```mermaid
flowchart TB
  uc["Use case: wie wil wat?"] --> b["Begrippen: wat bedoelen ze?"]
  b --> m["Model: hoe hangt het samen?"]
  m --> s["Schema: hoe ziet het eruit als gegevens?"]
  s --> a["API: hoe vraag je het op?"]
```

Bij elke stap helpen de [designprincipes]({% link uitgangspunten/designprincipes.md %}) om keuzes te maken.

## Samen met de community

We stellen voor om nieuwe API's samen met de [community]({% link community/index.md %}) te ontwerpen. Komt er een nieuwe use case, dan kan daarvoor bijvoorbeeld een **API design sprint** worden georganiseerd: één week, gericht op één API.

Ook stellen we een [vaste regelmaat en een openbare roadmap]({% link community/roadmap.md %}) voor.

## Hoe we AI gebruiken

Bij het maken van ZGW Next gebruiken we AI, onder meer voor teksten, schema's en API-specificaties. Mensen bepalen de inhoud. De [stickies uit de ontwerpsessie]({% link achtergrond/ontwerpsessie.md %}#stickies) zijn met AI overgeschreven van een foto.

De schema's en OpenAPI-documenten zijn technisch getest. Of ze ook inhoudelijk kloppen, controleren we samen met de community. Zie je een fout? [Meld die op GitHub](https://github.com/tiltshiftnl/zgw-next/issues).

Wil je zelf AI gebruiken voor een bijdrage? Lees dan de [afspraken daarover](https://github.com/tiltshiftnl/zgw-next/blob/main/CONTRIBUTING.md#ai-gebruiken).
