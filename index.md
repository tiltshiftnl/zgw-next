---
title: ZGW Next
layout: home
has_toc: false
nav_order: 1
---

# ZGW Next

ZGW Next is een snel veranderende set API's naast de [ZGW 1.x API's](https://vng-realisatie.github.io/gemma-zaken/standaard/), ontworpen vanuit externe use cases. Die API's bundelen veelgebruikte calls en maken duidelijk wat een ontwikkelaar kan doen, of ze voegen een betekenis toe die in een extern domein is vastgelegd.

## Wat is ZGW?

ZGW staat voor **zaakgericht werken**. Gemeenten en andere overheden behandelen een vraag of aanvraag, zoals een vergunningaanvraag, als een **zaak**: werk met een duidelijk begin en einde. Alles wat bij dat werk hoort, zoals de status, de documenten, de betrokkenen en het besluit, hangt aan die zaak.

De [ZGW API's](https://vng-realisatie.github.io/gemma-zaken/standaard/) van VNG Realisatie zijn de standaard om die gegevens tussen applicaties uit te wisselen. Versie 1.x bestaat uit losse API's voor onder meer zaken, documenten, besluiten en zaaktypen.

## Waarom ZGW Next?

De ZGW 1.x API's zijn vooral CRUD: je maakt, leest, wijzigt en verwijdert er losse gegevens mee. Wil je ze gebruiken in een andere context, zoals een andere applicatie, een ander proces of een ander informatiedomein, dan is de instap hoog:

- **Je moet het hele model kennen.** Zonder de hoed en de rand te weten van het conceptuele model van ZGW weet je niet wat je moet vragen.
- **Je moet meerdere calls doen.** De gegevens die je nodig hebt, staan verspreid over verschillende API's.

ZGW Next verlaagt die instap. Je begint bij wat je wilt weten of doen, niet bij hoe zaken zijn opgeslagen. [Lees meer over het gezamenlijke beeld]({% link uitgangspunten/gezamenlijk-beeld.md %}).

## Use cases

Use cases staan centraal. Elke API begint met de vraag wie wat wil kunnen:

{% for u in site.data.use_cases -%}
- In **{{ u.domein }}**: als **{{ u.rol }}** wil ik **[{{ u.functie }}]({% link {{ u.pagina }} %})**, zodat ik **{{ u.waarde }}**.
{% endfor %}

[Bekijk alle use cases]({% link uitgangspunten/use-cases.md %}){: .btn }

## Designprincipes

1. Van buiten naar binnen
2. Naast ZGW 1.x
3. In lijn met wat er al is
4. Gezamenlijk
5. Minimale aansluitinspanning
6. Eén endpoint is één API
7. Betekenis hoort bij de spec
8. Het domein bepaalt de betekenis
9. Vaste regelmaat
10. Duidelijke roadmap

[Lees wat de principes betekenen]({% link uitgangspunten/designprincipes.md %})

## Verder lezen

Er zijn twee ingangen naar dezelfde inhoud.

- **Per domein:** [Zaken]({% link domeinen/zaken/index.md %}) en [MijnServices]({% link domeinen/mijnservices/index.md %}), elk met een model, schema's en API's.
- **Per soort [spec]({% link specs/index.md %}):** alle [modellen]({% link modellen/index.md %}), [schema's]({% link schemas/index.md %}) en [API's]({% link apis/index.md %}) bij elkaar.

Waar ZGW Next op is gebaseerd, staat bij de [uitgangspunten]({% link uitgangspunten/index.md %}). Wat eraan komt, staat op de [roadmap]({% link community/roadmap.md %}). Wensen staan in de [backlog]({% link community/roadmap.md %}#backlog).

Meer weten over hoe ZGW Next tot stand komt?

- **[Opzet]({% link achtergrond/index.md %}):** wat we tot nu toe hebben gedaan en wat eruit kwam.
- **[Werkwijze]({% link werkwijze/index.md %}):** hoe we van een use case tot een API komen.
