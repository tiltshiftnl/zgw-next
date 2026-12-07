---
title: Home
layout: home
nav_order: 1
---

# ZGW Next

Opzet ZGW Next door Tiltshift.

ZGW Next is een snel veranderende set API's naast de [ZGW 1.x API's](https://vng-realisatie.github.io/gemma-zaken/standaard/), ontworpen vanuit externe use cases. Die API's bundelen veelgebruikte calls en maken duidelijk wat een ontwikkelaar kan doen, of ze voegen een betekenis toe die in een extern domein is vastgelegd.

## Waarom

De [ZGW 1.x API's](https://vng-realisatie.github.io/gemma-zaken/standaard/) zijn vooral CRUD: je maakt, leest, wijzigt en verwijdert er losse gegevens mee. Wil je ze gebruiken in een andere context, zoals een andere applicatie, een ander proces of een ander informatiedomein, dan is de instap hoog:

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

Meer weten over hoe ZGW Next tot stand komt? [Lees de achtergrond]({% link achtergrond/index.md %}).
