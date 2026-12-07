---
layout: default
title: /zaakoverzicht
parent: Zaken
grand_parent: Domeinen
nav_order: 2
---

# /zaakoverzicht

`GET /zaakoverzicht`

**Type:** handelingsgedreven. **Domein:** [Zaken]({% link domeinen/zaken/index.md %}). **Status:** concept.

## Use case

{% include use-case.md api="/zaakoverzicht" %}

## Betekenis

Iemand bekijkt een lijst zaken en wil daarin de juiste vinden. De API geeft per zaak genoeg om die te herkennen en te kiezen.

## Conceptueel model

Deze API gebruikt het [model van het domein Zaken]({% link domeinen/zaken/index.md %}#conceptueel-model) en toont daaruit meerdere zaken, elk met de naam van het zaaktype en de laatste status.

## De call

Het verzoek en het antwoord moeten nog worden ontworpen.

## Samenhang

- **[ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/):** `GET /zaken` geeft ook een lijst, maar verwijst voor het zaaktype en de status naar andere resources.
- **[Zaak-inzage]({% link domeinen/zaken/zaak-inzage.md %}):** toont één zaak uit het overzicht volledig.

## Open vragen

- Voor wie is het overzicht: een medewerker, een burger of allebei?
- Welke gegevens staan er per zaak in het overzicht?
- Waarop kun je filteren en sorteren?

## Bronnen

- [VNG Realisatie: ZGW API's](https://vng-realisatie.github.io/gemma-zaken/standaard/)
- [Open Zaak: experimentele functies](https://open-zaak.readthedocs.io/en/latest/api/experimental.html)
