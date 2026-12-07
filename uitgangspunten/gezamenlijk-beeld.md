---
layout: default
title: Gezamenlijk beeld
parent: Uitgangspunten
nav_order: 1
---

# Gezamenlijk beeld

Dit is ons gedeelde beeld van ZGW Next.

## Waarom

- **De instap is hoog.** [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/) is vooral CRUD. Wie het in een andere context wil gebruiken, moet het hele conceptuele model kennen, zelf uitzoeken wat relevant is en dat met meerdere calls bij elkaar halen.
- **Dezelfde gegevens betekenen niet overal hetzelfde.** In de ene gemeente blijft een zaak open nadat een vergunning is toegekend, in de andere wordt die gesloten.
- **Het is onduidelijk wat eraan komt,** wanneer het komt en hoe snel het verandert.

## Wat

ZGW Next is een set API's naast [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/). Er zijn [twee soorten]({% link apis/index.md %}#twee-soorten-use-cases):

- **Handelingsgedreven API's** geven ontwikkelaars een handelingsperspectief: wat kun je met een zaak? Ze bundelen veelgebruikte calls en maken duidelijk wat er precies gebeurt, en wat je kunt of moet doen. Ze blijven binnen het zakendomein.
- **Experience API's** geven ontwikkelaars in een ander domein een antwoord in de taal van dat domein. Zij hoeven het zakendomein niet te kennen.

| Hoort erbij | Hoort er niet bij |
|---|---|
| Handelingen, zoals een zaak afsluiten | CRUD-operaties, zoals een veld van een zaak wijzigen |
| De betekenis van wat een API teruggeeft | Voorschrijven hoe een organisatie haar zaken inricht |
| Aanvullen van ZGW 1.x | Vervangen van ZGW 1.x |

## Hoe

Elke API begint bij een use case. Van daaruit werken we stap voor stap naar een spec:

```mermaid
flowchart TB
  uc["Use case: wie wil wat?"] --> b["Begrippen: wat bedoelen ze?"]
  b --> m["Model: hoe hangt het samen?"]
  m --> s["Schema: hoe ziet het eruit als gegevens?"]
  s --> a["API: hoe vraag je het op?"]
```

Bij elke stap helpen de [designprincipes]({% link uitgangspunten/designprincipes.md %}) om keuzes te maken.

## Nog samen te bepalen

- Hoe verhoudt ZGW Next zich tot andere vernieuwingen van de ZGW-standaarden?
- Wie stelt de [roadmap]({% link community/roadmap.md %}) vast?
