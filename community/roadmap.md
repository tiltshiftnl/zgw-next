---
layout: default
title: Roadmap
parent: Community
nav_order: 1
---

# Roadmap

Wat komt eraan, wanneer komt het, en hoe snel verandert het? Dat moet altijd duidelijk zijn. Daarom werkt ZGW Next met een vaste regelmaat, een openbare planning en vaste afspraken over versies.

De regelmaat en de versieafspraken op deze pagina zijn een **voorstel**.

## Wat komt eraan

| Wat | Nu | Volgende stap | Gepland voor |
|---|---|---|---|
| [`/zaak-inzage`]({% link domeinen/zaken/zaak-inzage.md %}) | Experimenteel (`v0`) | Stabiel (`v1`) | Nog te plannen |
| [`/aanvraagstatus`]({% link domeinen/mijnservices/aanvraagstatus.md %}) | Voorstel (`v0`) | Experimenteel (`v0`) | Nog te plannen |
| [`/zaakoverzicht`]({% link domeinen/zaken/zaakoverzicht.md %}) | Concept | Experimenteel (`v0`) | Nog te plannen |

## Backlog

Hier staan wensen die nog niet zijn ingepland. De [use cases uit de ontwerpsessie]({% link uitgangspunten/use-cases.md %}#uit-de-ontwerpsessie) moeten we nog uitwerken.

Welke wens als eerste aan de beurt is, bepalen we samen. Bij [Prioritering]({% link community/prioritering.md %}) staat een suggestie voor hoe we dat kunnen doen.

| Use case | Domein | Status | Volgende stap |
|---|---|---|---|
| Zaak registreren | [Zaken]({% link domeinen/zaken/index.md %}) | Idee | Bepalen welke stappen bij de handeling horen |
| Zaak afsluiten | [Zaken]({% link domeinen/zaken/index.md %}) | Idee | Bepalen welke stappen bij de handeling horen |
| SchuldenOverzicht | Nieuw domein | Idee | Bepalen welke use case erbij hoort |

### Een API voorstellen

Heb je een use case? [Dien die in met het formulier op GitHub](https://github.com/tiltshiftnl/zgw-next/issues/new?template=api-voorstel.yml). Je hebt daarvoor een GitHub-account nodig. Beschrijf wie iets nodig heeft en wat diegene wil weten of doen. We werken van buiten naar binnen, dus je hoeft nog niet te weten welke zaakgegevens daarvoor nodig zijn.

[Stel een API voor](https://github.com/tiltshiftnl/zgw-next/issues/new?template=api-voorstel.yml){: .btn }

### Van wens naar API

1. **Idee:** iemand heeft een use case.
2. **Voorstel of concept:** er is een eerste beschrijving van wat de API moet doen.
3. **Experimenteel:** de API is uitgewerkt en wordt uitgeprobeerd.
4. **Stabiel:** de API is klaar voor gebruik in productie.

Vanaf stap 2 staat een API bij [Wat komt eraan](#wat-komt-eraan).

Om van een idee naar een uitgewerkte API te komen, kan de community een **API design sprint** houden: één week, gericht op één API.

## Vaste regelmaat

| Wanneer | Wat gebeurt er |
|---|---|
| **Elke maand** | Community call. Daarna verschijnen de wijzigingen in experimentele API's. |
| **Elk kwartaal** | Release van stabiele API's. De roadmap wordt bijgewerkt. |

De planning voor het komende kwartaal ligt vast. Wat daarna komt, is een verwachting. Is iets niet op tijd klaar, dan schuift het door naar de volgende release. De release zelf gaat altijd door.

## Hoe snel verandert een API

Aan de versie zie je wat je kunt verwachten:

| | Experimenteel (`v0`) | Stabiel (`v1` en hoger) |
|---|---|---|
| **Bedoeld voor** | Uitproberen | Gebruik in productie |
| **Verandert** | Hooguit één keer per maand | Hooguit één keer per kwartaal |
| **Kan bestaand gebruik breken** | Ja | Nee, daarvoor komt een nieuwe versie |
| **Aankondiging** | In de community call | Minstens één kwartaal vooraf |
| **Oude versie blijft ondersteund** | Nee | Minstens een jaar na de nieuwe versie |

API's en schema's volgen dezelfde afspraken:

- **De hoofdversie staat in de URL,** zoals `v0` of `v1`. Een stabiele URL blijft bestaan, ook als er een nieuwe versie komt.
- **Het volledige versienummer staat in het OpenAPI-document,** zoals `0.1.0`. Het volgt [Semantic Versioning](https://semver.org/lang/nl/).
- **Het einde van een versie staat ook in het OpenAPI-document,** met de velden `x-deprecated` en `x-sunset`. Het [API-register van developer.overheid.nl](https://apis.developer.overheid.nl/apis/toevoegen) laat die datums zien.

## Wijzigingen

Na elke release staat hier wat er is veranderd. Er is nog geen release geweest. De wijzigingen die klaarstaan, vind je in de [changelog op GitHub](https://github.com/tiltshiftnl/zgw-next/blob/main/CHANGELOG.md).
