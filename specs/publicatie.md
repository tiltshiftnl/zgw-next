---
layout: default
title: Publicatie
parent: Specs
nav_order: 4
---

# Publicatie

De specs van ZGW Next moeten vindbaar en bruikbaar zijn op de plekken waar gemeenten en leveranciers al kijken: [developer.overheid.nl](https://developer.overheid.nl) en [Common Ground](https://commonground.nl). Hier staat wat die vragen en hoe ver we zijn.

## developer.overheid.nl

| Register | Wat het vraagt | Stand van zaken |
|---|---|---|
| [API-register](https://apis.developer.overheid.nl/apis/toevoegen) | Een OpenAPI-document | Klaar voor `/zaak-inzage` en `/aanvraagstatus` |
| [Schema-register](https://schemas.developer.overheid.nl/) (bèta) | JSON Schema's met een titel, een beschrijving en een eigen URI | Klaar |
| [Open Source Register](https://oss.developer.overheid.nl/repositories/toevoegen) | Een `publiccode.yml` in de repository | Klaar |

Alle drie de registers koppelen een aanmelding aan een overheidsorganisatie. Er moet dus nog een overheid zijn die ZGW Next aanmeldt.

## Common Ground

De VNG legt de [Common Ground-standaard v1.0](https://vng.nl/sites/default/files/2026-11/08b-bijlage-2-notitie-common-ground-standaard.pdf) op 11 december 2026 voor aan de [algemene ledenvergadering](https://vng.nl/artikelen/agenda-en-stukken-najaars-alv-11-december-2026). Daarin staat wanneer een nieuw onderdeel kan worden toegevoegd:

| Voorwaarde | Stand van zaken |
|---|---|
| Draagt bij aan de doelen van de collectieve gegevensvoorziening | Nog te onderbouwen |
| Sluit aan op de Common Ground-principes | Nog te toetsen |
| Voldoet aan de vastgestelde standaarden | Deels, zie hieronder |
| Is door een of meer gemeenten in de praktijk beproefd | Nog na te gaan |

In deze versie zit Open Zaak 1.29.0. `/zaak-inzage` is gemaakt voor Open Zaak 2.0 en valt daar dus nog buiten.

## Wat een API-standaard nodig heeft

De VNG heeft eerder een [checklist voor nieuwe API-standaarden](https://objects-and-objecttypes-api.readthedocs.io/en/latest/api/compliancy/vng.html) opgesteld. Samengevat:

| Onderdeel | Stand van zaken |
|---|---|
| OpenAPI-document, te bekijken in Swagger | Klaar voor `/zaak-inzage` en `/aanvraagstatus` |
| Voldoet aan de [API Design Rules](https://www.forumstandaardisatie.nl/open-standaarden/rest-api-design-rules) | Automatisch te toetsen regels: klaar |
| Informatiemodel volgens [MIM](https://www.forumstandaardisatie.nl/open-standaarden/mim) | Nog niet, wel een conceptueel model |
| Plaats in de [GEMMA-architectuur](https://www.gemmaonline.nl) | Nog niet |
| Referentie-implementatie | Alleen `/zaak-inzage`, in [Open Zaak 2.0](https://github.com/open-zaak/open-zaak/pull/2527) |
| Testgevallen | Nog niet |
| Vastgelegde ontwerpbeslissingen | Deels, bij de API's |
| Backlog en afspraken over beheer | [Backlog]({% link community/roadmap.md %}#backlog) klaar, afspraken als [voorstel]({% link community/roadmap.md %}#vaste-regelmaat) |
