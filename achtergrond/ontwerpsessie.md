---
layout: default
title: Ontwerpsessie
parent: Opzet
grand_parent: ZGW Next
nav_order: 1
has_toc: false
---

# Ontwerpsessie

In de ontwerpsessie werkten we aan een [gezamenlijk beeld]({% link uitgangspunten/gezamenlijk-beeld.md %}), [use cases]({% link uitgangspunten/use-cases.md %}), [begrippen]({% link uitgangspunten/begrippen.md %}) en [designprincipes]({% link uitgangspunten/designprincipes.md %}).

## Wat de deelnemers inbrachten

De deelnemers schreven hun ideeën op stickies:

<a href="{{ '/assets/ontwerpsessie/foto.jpg' | relative_url }}"><img class="sessiefoto" src="{{ '/assets/ontwerpsessie/foto-klein.jpg' | relative_url }}" alt="Vel met de koppen Use cases en Begrippen, vol groene, gele en blauwe stickies" width="600" height="814"></a>

[Bekijk de use cases die hieruit kwamen]({% link uitgangspunten/use-cases.md %}#uit-de-ontwerpsessie).

## Stickies

Dit zijn alle {{ site.data.ontwerpsessie_input | size }} stickies. AI heeft de tekst overgeschreven, dus er kunnen leesfouten in zitten. Wat niet leesbaar is, staat er als […].

<ol class="stickies">
{% for tekst in site.data.ontwerpsessie_input %}{% assign nr = forloop.index | prepend: "0" | slice: -2, 2 %}<li><img src="{{ '/assets/ontwerpsessie/sticky-' | append: nr | append: '.jpg' | relative_url }}" alt="" loading="lazy"><p>{{ forloop.index }}. {{ tekst | escape }}</p></li>
{% endfor %}</ol>
