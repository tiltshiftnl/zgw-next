---
layout: default
title: APIs
parent: Specs
nav_order: 3
has_toc: false
---

# APIs

Alle API's van ZGW Next, per [domein]({% link domeinen/index.md %}). Ze staan **naast** de [ZGW 1.x API's](https://vng-realisatie.github.io/gemma-zaken/standaard/). Elk endpoint is één API, met een eigen pagina.

## Zaken

{% include domeinen/zaken/apis.md %}

[Naar het domein Zaken]({% link domeinen/zaken/index.md %})

## MijnServices

{% include domeinen/mijnservices/apis.md %}

[Naar het domein MijnServices]({% link domeinen/mijnservices/index.md %})

## Twee soorten use cases

Elke API in ZGW Next dient een van deze twee doelen:

1. **Veelgebruikte calls bundelen en verduidelijken.** Calls die vaak samen worden gedaan, worden één call. Daaraan ziet een ontwikkelaar wat er precies gebeurt, en wat die kan of moet doen. Dat zijn de [handelingsgedreven API's](#handelingsgedreven).
2. **Externe betekenis toevoegen.** Een extern domein, zoals [MijnServices]({% link domeinen/mijnservices/index.md %}), legt vast wat een antwoord betekent. Dat zijn de [experience API's](#experience).

De CRUD-operaties op zaken horen niet bij ZGW Next; die zitten in [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/).

| | [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/) | Handelingsgedreven | Experience |
|---|---|---|---|
| **Voor wie** | Ontwikkelaars die het zakendomein kennen | Ontwikkelaars die iets met een zaak willen doen | Ontwikkelaars in een ander domein, zoals MijnServices |
| **Ontworpen vanuit** | Het zakendomein | Een handeling van een gebruiker | Een extern domein |
| **Levert** | Losse gegevens | Een duidelijke handeling in één call | Een vooraf vastgelegde betekenis |
| **Voorbeeld** | `GET /zaken/{uuid}` | `GET /zaak-inzage/{uuid}` | `GET /aanvraagstatus/{uuid}` |

### Handelingsgedreven

Handelingsgedreven API's geven ontwikkelaars een **handelingsperspectief**: wat kun je met een zaak? Een API bundelt veelgebruikte calls in één call, en de naam zegt wat je doet. Zo weet een ontwikkelaar wat er precies gebeurt, en wat die kan of moet doen.

Dat ligt dicht bij [event modeling](https://eventmodeling.org/). Daarin zijn er handelingen die iets veranderen (*commands*), gebeurtenissen die daaruit volgen (*events*) en overzichten van wat er is gebeurd (*views*):

| | Wat het doet | Voorbeeld |
|---|---|---|
| **Command** | Iets veranderen | Een zaak registreren of afsluiten (nog een idee) |
| **Event** | Vastleggen dat er iets is gebeurd | De zaak is afgesloten |
| **View** | Laten zien wat er is gebeurd | `/zaak-inzage` en `/zaakoverzicht` |

Het gaat alleen om handelingen in het domein [Zaken]({% link domeinen/zaken/index.md %}). Handelingen uit een ander domein horen bij de [experience API's](#experience). Alle handelingsgedreven API's delen één conceptueel model.

### Experience

Een experience API voegt een betekenis toe die buiten het zaaksysteem is vastgelegd. Die betekenis komt altijd vanuit een **domein**, zoals MijnServices. Niet het zaaksysteem bepaalt wat een antwoord betekent, maar het domein dat de API gebruikt. Zo krijgen de ontwikkelaars in dat domein een antwoord in de taal die zij al spreken.

De wens voor deze API's komt vanuit [MijnServices](https://vng.nl/mijnservices). SchuldenOverzicht is misschien een volgende. Elk domein heeft een eigen conceptueel model.

## Opbouw van een spec

1. **[Use case]({% link uitgangspunten/use-cases.md %}):** wie wil wat kunnen?
2. **Betekenis:** wat geeft de API, en wat betekent dat?
3. **Conceptueel model:** welk deel van het model van het domein gebruikt de API?
4. **De call:** het verzoek en het antwoord.
5. **Samenhang:** hoe verhoudt de API zich tot [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/) en andere API's?
6. **Open vragen**
7. **Bronnen**

## Versies

Aan de versie van een API zie je of die experimenteel (`v0`) of stabiel (`v1` en hoger) is. Op de roadmap staat [hoe snel een versie verandert]({% link community/roadmap.md %}#hoe-snel-verandert-een-api) en wat eraan komt.

## Publicatie

Elke uitgewerkte API heeft een OpenAPI-document. Bij [Publicatie]({% link specs/publicatie.md %}) staat hoe we de API's vindbaar maken op developer.overheid.nl en bij Common Ground.
