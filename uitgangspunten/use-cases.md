---
layout: default
title: Use cases
parent: Uitgangspunten
nav_order: 2
---

# Use cases

Use cases staan centraal in ZGW Next. Elke API begint met de vraag wie wat wil kunnen. Dat schrijven we altijd zo op:

> In **[domein]**: als **[rol]** wil ik **[functie]**, zodat ik **[waarde]**.

| Onderdeel | Betekenis |
|---|---|
| **Domein** | Waar de use case speelt, zoals MijnServices. |
| **Rol** | Wie iets nodig heeft: een ontwikkelaar, of iemand voor wie die iets maakt. |
| **Functie** | Wat diegene wil weten of doen, niet welke gegevens daarvoor nodig zijn. |
| **Waarde** | Wat het diegene oplevert. |

## Onze use cases

Dit zijn eerste formuleringen. We scherpen ze samen aan.

| Domein | Use case | API |
|---|---|---|
{% for u in site.data.use_cases -%}
| {{ u.domein }} | Als **{{ u.rol }}**{% if u.rol_open %}\*{% endif %} wil ik **{{ u.functie }}**, zodat ik **{{ u.waarde }}**. | [`{{ u.api }}`]({% link {{ u.pagina }} %}) |
{% endfor %}

\* Deze rol moeten we nog preciezer maken.

## Twee soorten API's

Beide soorten API's worden gebruikt door ontwikkelaars. Het verschil zit in het domein waarin ze werken, en dus in de taal die ze spreken:

| | Handelingsgedreven | Experience |
|---|---|---|
| **Gebruikt door** | Ontwikkelaars die iets met een zaak willen doen | Ontwikkelaars in een ander domein, zoals MijnServices |
| **Spreekt de taal van** | Het domein Zaken | Dat andere domein |
| **Vraag** | Wat kan ik met een zaak? | Wat betekent dit in mijn domein? |
| **De API geeft** | Een handelingsperspectief | Een betekenis |

## Uit de ontwerpsessie

Deze use cases brachten deelnemers in. Ze zijn licht geredigeerd. Waar een vraagteken staat, is dat onderdeel niet genoemd. Het domein moeten we nog bepalen.

### Inwoners en ondernemers

| Als… | wil ik… | zodat ik… |
|---|---|---|
{% assign lijst = site.data.ontwerpsessie_use_cases | where: "groep", "Inwoners en ondernemers" -%}
{% for u in lijst -%}
| {{ u.rol | default: "?" }} | {{ u.functie }} | {{ u.waarde | default: "?" }} |
{% endfor %}

### Medewerkers

| Als… | wil ik… | zodat ik… |
|---|---|---|
{% assign lijst = site.data.ontwerpsessie_use_cases | where: "groep", "Medewerkers" -%}
{% for u in lijst -%}
| {{ u.rol | default: "?" }} | {{ u.functie }} | {{ u.waarde | default: "?" }} |
{% endfor %}

### Systemen en organisaties

| Als… | wil ik… | zodat ik… |
|---|---|---|
{% assign lijst = site.data.ontwerpsessie_use_cases | where: "groep", "Systemen en organisaties" -%}
{% for u in lijst -%}
| {{ u.rol | default: "?" }} | {{ u.functie }} | {{ u.waarde | default: "?" }} |
{% endfor %}

De [volledige input]({% link achtergrond/ontwerpsessie.md %}#stickies) bevat ook ideeën die nog geen use case zijn, zoals een zoek-API of een digitale handtekening.

## Een use case indienen

Mis je een use case? Dien die in. Nieuwe use cases komen op de [backlog]({% link community/roadmap.md %}#backlog).

[Dien een use case in](https://github.com/tiltshiftnl/zgw-next/issues/new?template=api-voorstel.yml){: .btn }
