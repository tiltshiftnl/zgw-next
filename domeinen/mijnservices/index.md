---
layout: default
title: MijnServices
parent: Domeinen
nav_order: 2
has_toc: false
---

# MijnServices

[MijnServices](https://vng.nl/mijnservices) zijn gestandaardiseerde bouwstenen van de VNG voor onder meer persoonlijke omgevingen van burgers en bedrijven. In dit domein telt wat een zaak betekent voor de burger of het bedrijf. De API's in dit domein zijn [experience API's]({% link apis/index.md %}#experience).

## API's

{% include domeinen/mijnservices/apis.md %}

## Waarom de zaak zelf niet genoeg zegt

Dezelfde zaakgegevens kunnen per systeem iets anders betekenen, en zelfs per manier waarop een organisatie dat systeem gebruikt. Neem een vergunning die is toegekend:

| | Amsterdam | Elders |
|---|---|---|
| **De zaak na toekenning** | Blijft open | Wordt gesloten |
| **Vervolgstappen** | Komen in dezelfde zaak | Worden nieuwe zaken |
| **Voor de aanvrager** | **Toegekend** | **Toegekend** |

Wie alleen kijkt of de zaak open of gesloten is, denkt dat de aanvraag in Amsterdam nog loopt. Terwijl de vergunning er al is.

## Wat de aanvrager wil weten

Voor een burger of bedrijf in MijnServices is vooral relevant hoe het met de vergunning staat:

- **Loopt nog**
- **Toegekend**
- **Afgewezen**

Een experience API geeft dat antwoord, zoals [Aanvraagstatus]({% link domeinen/mijnservices/aanvraagstatus.md %}). Elke organisatie vertaalt daarvoor haar eigen inrichting naar deze gedeelde betekenis. Dat maakt het een ander type API dan [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/): de zaak mag overal anders lopen, het antwoord betekent overal hetzelfde.

## Conceptueel model

{% include domeinen/mijnservices/model.md %}

## Schema's

{% include domeinen/mijnservices/schemas.md %}

Hoe je naar een schema verwijst en hoe de versies werken, staat in de [schemabibliotheek]({% link schemas/index.md %}#verwijzen-naar-een-schema).
