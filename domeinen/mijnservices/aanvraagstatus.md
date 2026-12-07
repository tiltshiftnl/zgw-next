---
layout: default
title: /aanvraagstatus
parent: MijnServices
grand_parent: Domeinen
nav_order: 1
---

# /aanvraagstatus

`GET /aanvraagstatus/{uuid}`

**Type:** experience. **Domein:** [MijnServices]({% link domeinen/mijnservices/index.md %}). **Status:** voorstel, de naam is voorlopig. **Specificatie:** [OpenAPI]({% link apis/aanvraagstatus/v0/openapi.json %}), [Swagger](https://petstore.swagger.io/?url=https://www.tiltshift.nl/zgw-next/apis/aanvraagstatus/v0/openapi.json), [JSON Schema]({% link schemas/mijnservices/v0/Aanvraagstatus.schema.json %}).

## Use case

{% include use-case.md api="/aanvraagstatus" %}

## Betekenis

Een burger of bedrijf volgt een aanvraag in MijnServices. De API geeft de uitkomst van die aanvraag, los van hoe de organisatie haar zaken inricht.

## Conceptueel model

Deze API gebruikt het [model van het domein MijnServices]({% link domeinen/mijnservices/index.md %}#conceptueel-model) en geeft daaruit de [uitkomst]({% link schemas/mijnservices/v0/Uitkomst.schema.json %}) van één [aanvraag]({% link schemas/mijnservices/v0/Aanvraag.schema.json %}).

| Uitkomst | Betekenis voor de aanvrager |
|---|---|
| `loopt` | Er is nog niet beslist. |
| `toegekend` | De vergunning is verleend, ook als er nog vervolgstappen zijn. |
| `afgewezen` | De vergunning is niet verleend. |

## De call

Een eerste voorstel voor het antwoord:

```json
{
  "uitkomst": "toegekend"
}
```

JSON Schema van dit antwoord: [`https://www.tiltshift.nl/zgw-next/schemas/mijnservices/v0/Aanvraagstatus.schema.json`]({% link schemas/mijnservices/v0/Aanvraagstatus.schema.json %})

### OpenAPI

Laad deze URL in Swagger of een andere OpenAPI-tool:

```text
https://www.tiltshift.nl/zgw-next/apis/aanvraagstatus/v0/openapi.json
```

[Open in Swagger UI](https://petstore.swagger.io/?url=https://www.tiltshift.nl/zgw-next/apis/aanvraagstatus/v0/openapi.json){: .btn }

## Samenhang

- **[ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/):** de gegevens voor de uitkomst komen uit zaken, resultaten en besluiten. Welke precies verschilt per organisatie.
- **[Zaak-inzage]({% link domeinen/zaken/zaak-inzage.md %}):** geeft de details van een zaak, zonder die te vertalen.
- **MijnZaken en MijnProducten:** in MijnServices toont MijnZaken de lopende zaken en MijnProducten de geleverde producten, zoals een verleende vergunning. Een toekenning raakt dus allebei.

Gemeenten kunnen de statussen in MijnZaken zelf bepalen; de VNG raadt aan ze zo veel mogelijk te standaardiseren. Deze API legt alleen de uitkomst vast.

## Open vragen

- Wie maakt de vertaling: de organisatie, de leverancier of de servicelaag?
- Waaraan herken je een aanvraag als die over meerdere zaken loopt?
- Zijn drie uitkomsten genoeg, bijvoorbeeld als een vergunning deels wordt toegekend of de aanvraag wordt ingetrokken?

## Bronnen

- [VNG: MijnServices](https://vng.nl/mijnservices)
- [VNG: veelgestelde vragen over MijnServices](https://vng.nl/artikelen/veelgestelde-vragen-mijnservices)
- [Platform Generieke Dienstverlening: patronen van MijnServices](https://dienstverleningsplatform.gitbook.io/platform-generieke-dienstverlening-public)
