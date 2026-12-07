---
layout: default
title: Community
nav_order: 5
has_toc: false
# Vul deze in zodra ze er zijn; tot die tijd staat er "Binnenkort".
mailinglist_url: ""
call_url: ""
call_moment: "" # bijvoorbeeld: elke eerste donderdag van de maand om 15:00
---

# Community

ZGW Next ontwerpen we samen: met gemeenten, leveranciers en iedereen die met zaakgegevens werkt. We voegen één voor één API's toe, en de community helpt bepalen welke.

<div class="doe-mee" markdown="0">
  <div>
    <p class="doe-mee-label">Maandelijkse call</p>
    <p class="doe-mee-tekst">Praat elke maand mee over nieuwe API's.{% if page.call_moment != "" %} {{ page.call_moment }}.{% endif %}</p>
    {% if page.call_url != "" %}<a class="btn" href="{{ page.call_url }}">Doe mee</a>{% else %}<p class="doe-mee-straks">Binnenkort</p>{% endif %}
  </div>
  <div>
    <p class="doe-mee-label">Mailinglist</p>
    <p class="doe-mee-tekst">Blijf op de hoogte van nieuwe API's en de calls.</p>
    {% if page.mailinglist_url != "" %}<a class="btn" href="{{ page.mailinglist_url }}">Meld je aan</a>{% else %}<p class="doe-mee-straks">Binnenkort</p>{% endif %}
  </div>
  <div>
    <p class="doe-mee-label">Indienen</p>
    <p class="doe-mee-tekst">Heb je een use case? Stel een API voor.</p>
    <a class="btn" href="https://github.com/tiltshiftnl/zgw-next/issues/new?template=api-voorstel.yml">Dien in</a>
  </div>
</div>

## Meer manieren om mee te doen

- **Bekijk de [roadmap]({% link community/roadmap.md %})** en zie wat eraan komt en wanneer.
- **Bekijk de [backlog]({% link community/roadmap.md %}#backlog)** met wensen voor nieuwe API's.
- **Denk mee over de [prioritering]({% link community/prioritering.md %}):** welke API bouwen we eerst?
- **Reageer op [voorstellen op GitHub](https://github.com/tiltshiftnl/zgw-next/issues).** Laat bijvoorbeeld weten dat jouw organisatie dezelfde use case heeft.
- **Doe mee aan een API design sprint:** één week, gericht op één API.
