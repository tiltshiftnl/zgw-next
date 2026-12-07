---
layout: default
title: Begrippen
parent: Uitgangspunten
nav_order: 3
---

# Begrippen

We werken van buiten naar binnen. Daarom gaan we uit van de woorden van de mensen uit de [use cases]({% link uitgangspunten/use-cases.md %}) en van wat zij daarmee bedoelen. Een begrip hoort bij een domein: hetzelfde woord kan in een ander domein iets anders betekenen. Hoe de begrippen samenhangen, staat bij de [modellen]({% link modellen/index.md %}).

## Zaken

| Begrip | Betekenis | Bron | Schema |
|---|---|---|---|
{% assign lijst = site.data.begrippen | where: "domein", "Zaken" -%}
{% for b in lijst -%}
| **{{ b.begrip }}** | {{ b.betekenis }} | {{ b.bron }} | {% if b.schema %}[JSON]({% link {{ b.schema }} %}){% endif %} |
{% endfor %}

## MijnServices

| Begrip | Betekenis | Bron | Schema |
|---|---|---|---|
{% assign lijst = site.data.begrippen | where: "domein", "MijnServices" -%}
{% for b in lijst -%}
| **{{ b.begrip }}** | {{ b.betekenis }} | {{ b.bron }} | {% if b.schema %}[JSON]({% link {{ b.schema }} %}){% endif %} |
{% endfor %}

## Over ZGW Next zelf

| Begrip | Betekenis |
|---|---|
| **Use case** | Wat iemand wil kunnen, en waarom: in [domein], als [rol] wil ik [functie], zodat ik [waarde]. |
| **Domein** | Een gebied met eigen begrippen, zoals Zaken of MijnServices. |
| **Handelingsgedreven API** | Een API die ontwikkelaars een handelingsperspectief geeft binnen het domein Zaken. |
| **Handelingsperspectief** | Wat je met een zaak kunt doen, en wat er dan gebeurt. |
| **Experience API** | Een API die ontwikkelaars in een ander domein een antwoord geeft in de taal van dat domein. |

We willen de begrippen gaan beschrijven volgens [NL-SBB](https://www.forumstandaardisatie.nl/open-standaarden/nl-sbb), de standaard voor het beschrijven van begrippen.
