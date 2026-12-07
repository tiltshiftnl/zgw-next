---
layout: default
title: Zaken
parent: Domeinen
nav_order: 1
has_toc: false
---

# Zaken

Het domein Zaken gaat over de zaak, zoals vastgelegd in [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/). De API's in dit domein zijn **handelingsgedreven**: ze laten zien wat je met een zaak kunt doen.

Een handelingsgedreven API bundelt veelgebruikte calls in één call. Die call is ontworpen rond een handeling, zoals een zaak inzien. Zo weet een ontwikkelaar wat er precies gebeurt, en wat die kan of moet doen.

De [ZGW 1.x API's](https://vng-realisatie.github.io/gemma-zaken/standaard/) volgen de gegevens: zaken, statussen, documenten en besluiten hebben elk hun eigen resource. Wie één zaak wil tonen, moet die zelf bij elkaar halen. Een handelingsgedreven API levert wat bij de handeling hoort in één keer.

## API's

Maykin heeft al handelingsgedreven API's vormgegeven. `/zaak-inzage` is geïmplementeerd in [Open Zaak 2.0](https://github.com/open-zaak/open-zaak/pull/2527).

{% include domeinen/zaken/apis.md %}

## /zaak-inzage

```text
GET /zaak-inzage/{uuid}
```

| **Vraag** | Wat is er allemaal bekend over deze zaak? |
| **Verzoek** | `uuid` van de zaak, in het pad |
| **Antwoord** | Eén zaak met het zaaktype, de statussen, het resultaat, de besluiten, rollen, documenten en zaakobjecten |
| **Specificatie** | [OpenAPI]({% link apis/zaak-inzage/v0/openapi.json %}), [Swagger](https://petstore.swagger.io/?url=https://www.tiltshift.nl/zgw-next/apis/zaak-inzage/v0/openapi.json), [JSON Schema]({% link schemas/zaken/v0/ZaakInzage.schema.json %}) |
| **Scopes** | `zaken.lezen`, `catalogi.lezen` en `besluiten.lezen` |
| **Implementatie** | [Open Zaak 2.0](https://github.com/open-zaak/open-zaak/pull/2527) |
| **Status** | Experimenteel |

[Volledige spec van /zaak-inzage]({% link domeinen/zaken/zaak-inzage.md %})

## /zaakoverzicht

```text
GET /zaakoverzicht
```

| **Vraag** | Welke zaken zijn er, en hoe staan ze ervoor? |
| **Verzoek** | Nog te ontwerpen |
| **Antwoord** | Per zaak een samenvatting, met in elk geval het zaaktype en de laatste status |
| **Status** | Concept |

[Volledige spec van /zaakoverzicht]({% link domeinen/zaken/zaakoverzicht.md %})

## Conceptueel model

{% include domeinen/zaken/model.md %}

## Schema's

{% include domeinen/zaken/schemas.md %}

Hoe je naar een schema verwijst en hoe de versies werken, staat in de [schemabibliotheek]({% link schemas/index.md %}#verwijzen-naar-een-schema).
