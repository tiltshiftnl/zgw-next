---
layout: default
title: Opzet
parent: ZGW Next
nav_order: 1
has_toc: false
---

# Opzet

Tiltshift zet het programma ZGW Next op. Dit is een verslag van wat we tot nu toe hebben gedaan.

## Wat we hebben gedaan

1. **Kennismakingsgesprekken:** we hebben een groot aantal mensen gesproken, onder wie:
{%- for i in site.data.kennismakingsgesprekken %}
   - {{ i.functie }}, {% if i.url %}[{{ i.organisatie }}]({{ i.url }}){% else %}{{ i.organisatie }}{% endif %}
{%- endfor %}
2. **[Ontwerpsessie]({% link achtergrond/ontwerpsessie.md %}):** daarna hebben we een ontwerpsessie gehouden. Daarin werkten we aan een [gezamenlijk beeld]({% link uitgangspunten/gezamenlijk-beeld.md %}), [use cases]({% link uitgangspunten/use-cases.md %}), [begrippen]({% link uitgangspunten/begrippen.md %}) en [designprincipes]({% link uitgangspunten/designprincipes.md %}).

## Wat eruit kwam

ZGW Next richt zich op twee typen API's naast [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/): [handelingsgedreven API's]({% link domeinen/zaken/index.md %}) en [experience API's]({% link apis/index.md %}#experience).

In het begin spraken we nog van "convenience API's" en "proces-API's". Die termen betekenen allemaal net iets anders. Belangrijker dan de naam zijn de [twee soorten use cases]({% link apis/index.md %}#twee-soorten-use-cases) die we willen ondersteunen.

Een van de klachten over de huidige situatie is dat niet duidelijk is wat eraan komt, wanneer het komt en hoe snel het verandert.

Hoe we verder willen werken, staat bij de [werkwijze]({% link werkwijze/index.md %}).
