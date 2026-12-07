---
layout: default
title: /zaak-inzage
parent: Zaken
grand_parent: Domeinen
nav_order: 1
---

# /zaak-inzage

`GET /zaak-inzage/{uuid}`

**Type:** handelingsgedreven. **Domein:** [Zaken]({% link domeinen/zaken/index.md %}). **Status:** experimenteel in ZGW Next. **Implementatie:** [Open Zaak 2.0](https://github.com/open-zaak/open-zaak/pull/2527). **Specificatie:** [OpenAPI]({% link apis/zaak-inzage/v0/openapi.json %}), [Swagger](https://petstore.swagger.io/?url=https://www.tiltshift.nl/zgw-next/apis/zaak-inzage/v0/openapi.json), [JSON Schema]({% link schemas/zaken/v0/ZaakInzage.schema.json %}).

## Use case

{% include use-case.md api="/zaak-inzage" %}

## Betekenis

Een ontwikkelaar die een zaak wil tonen, weet nu vaak niet precies welke gegevens daarvoor nodig zijn. Deze API geeft de zaak terug met alles wat erbij hoort, plus het zaaktype dat vertelt hoe je die gegevens moet lezen.

## Conceptueel model

Deze API gebruikt het [model van het domein Zaken]({% link domeinen/zaken/index.md %}#conceptueel-model) en toont daaruit één zaak met alles wat erbij hoort.

- De **zaak** vertelt wat er is gebeurd.
- Het **zaaktype** vertelt wat er kan gebeuren, bijvoorbeeld welke statussen er zijn.

Daarom zitten ze allebei in het antwoord. Een status verwijst met `statustype` naar de beschrijving in `zaaktype.statustypen`.

## De call

Je hebt de scopes `zaken.lezen`, `catalogi.lezen` en `besluiten.lezen` nodig.

Een ingekort voorbeeld van het antwoord:

```json
{
  "identificatie": "ZAAK-2026-0000000001",
  "omschrijving": "Aanvraag vergunning",
  "startdatum": "2026-11-02",
  "einddatum": null,
  "zaaktype": {
    "omschrijving": "Vergunning behandelen",
    "statustypen": [],
    "resultaattypen": [],
    "roltypen": [],
    "besluittypen": []
  },
  "status": {
    "statustype": "https://example.com/catalogi/api/v1/statustypen/1",
    "datumStatusGezet": "2026-11-09T10:00:00Z",
    "substatussen": []
  },
  "statussen": [],
  "resultaat": null,
  "besluiten": [],
  "rollen": [],
  "zaakinformatieobjecten": [],
  "zaakobjecten": []
}
```

JSON Schema van het volledige antwoord: [`https://www.tiltshift.nl/zgw-next/schemas/zaken/v0/ZaakInzage.schema.json`]({% link schemas/zaken/v0/ZaakInzage.schema.json %})

Dat schema is afgeleid van `ZaakInzage` in de [OpenAPI-specificatie van Open Zaak](https://github.com/open-zaak/open-zaak/blob/dev/2.0/src/openzaak/components/zaken/openapi.yaml).

### OpenAPI

Laad deze URL in Swagger of een andere OpenAPI-tool:

```text
https://www.tiltshift.nl/zgw-next/apis/zaak-inzage/v0/openapi.json
```

[Open in Swagger UI](https://petstore.swagger.io/?url=https://www.tiltshift.nl/zgw-next/apis/zaak-inzage/v0/openapi.json){: .btn }

## Samenhang

- **[ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/):** de API bundelt gegevens uit de Zaken, Catalogi en Besluiten API's. Ze voegt geen nieuwe gegevens toe.
- **[Zaakoverzicht]({% link domeinen/zaken/zaakoverzicht.md %}):** daar vind je de zaak, hier bekijk je hem.
- **[Aanvraagstatus]({% link domeinen/mijnservices/aanvraagstatus.md %}):** zaak-inzage laat zien wat er is vastgelegd, niet wat dat voor de aanvrager betekent.

## Open vragen

- Welke informatie over een zaak is relevant? De API geeft nu alles terug wat bij de zaak hoort. De ontwikkelaar moet dus nog steeds zelf kiezen.

## Bronnen

- [Open Zaak: ontwerp van zaak-inzage (issue 2417)](https://github.com/open-zaak/open-zaak/issues/2417)
- [Open Zaak: implementatie van zaak-inzage (pull request 2527)](https://github.com/open-zaak/open-zaak/pull/2527)
- [VNG Realisatie: ZGW API's](https://vng-realisatie.github.io/gemma-zaken/standaard/)
