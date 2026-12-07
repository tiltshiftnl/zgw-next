---
layout: default
title: Stickies
parent: Ontwerpsessie
grand_parent: Achtergrond
nav_order: 1
---

# Stickies

Dit zijn alle {{ site.data.ontwerpsessie_input | size }} stickies uit de [ontwerpsessie]({% link achtergrond/ontwerpsessie.md %}). AI heeft de tekst overgeschreven, dus er kunnen leesfouten in zitten. Wat niet leesbaar is, staat er als […]. Je kunt ook de [hele foto]({{ '/assets/ontwerpsessie/foto.jpg' | relative_url }}) bekijken.

<ol class="stickies">
{% for tekst in site.data.ontwerpsessie_input %}{% assign nr = forloop.index | prepend: "0" | slice: -2, 2 %}<li><img src="{{ '/assets/ontwerpsessie/sticky-' | append: nr | append: '.jpg' | relative_url }}" alt="" loading="lazy"><p>{{ forloop.index }}. {{ tekst | escape }}</p></li>
{% endfor %}</ol>
