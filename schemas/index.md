---
layout: default
title: Schema's
parent: Specs
nav_order: 2
has_toc: false
---

# Schema's

De schemabibliotheek van ZGW Next. Begrippen en antwoorden zijn hier per [domein]({% link domeinen/index.md %}) beschikbaar als [JSON Schema](https://json-schema.org/) (2020-12), met een eigen URI waar je naar kunt verwijzen.

## Zaken

{% include domeinen/zaken/schemas.md %}

[Naar het domein Zaken]({% link domeinen/zaken/index.md %})

## MijnServices

{% include domeinen/mijnservices/schemas.md %}

[Naar het domein MijnServices]({% link domeinen/mijnservices/index.md %})

## Verwijzen naar een schema

De URI is het adres bij het domein, gevolgd door de bestandsnaam. Gebruik die in je eigen JSON Schema, of in OpenAPI 3.1:

```json
{
  "$ref": "https://www.tiltshift.nl/zgw-next/schemas/mijnservices/v0/Uitkomst.schema.json"
}
```

## Versies

De versie staat in de URI. Versie `v0` kan nog veranderen. Een URI vanaf `v1` blijft bestaan en het schema breekt bestaand gebruik niet. Op de roadmap staat [hoe snel een versie verandert]({% link community/roadmap.md %}#hoe-snel-verandert-een-api).

## Publicatie

De schema's volgen de huidige werkwijze van het Schema-register van developer.overheid.nl. Dat register is nog in bèta, dus bestandsnamen en adressen kunnen nog veranderen. Meer staat bij [Publicatie]({% link specs/publicatie.md %}).
