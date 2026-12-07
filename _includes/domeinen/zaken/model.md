Het model van het domein Zaken gebruikt de begrippen van [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/). Elke API laat een ander deel ervan zien.

```mermaid
flowchart LR
  zaak["Zaak"] -->|is van het type| zaaktype["Zaaktype"]
  zaak -->|doorloopt| status["Status"]
  zaak -->|eindigt met| resultaat["Resultaat"]
  zaak -->|leidt tot| besluit["Besluit"]
  zaak -->|heeft als betrokkene| rol["Rol"]
  zaak -->|bevat| document["Document"]
  zaak -->|gaat over| object["Zaakobject"]
```

| Begrip | Betekenis | `/zaak-inzage` | `/zaakoverzicht` |
|---|---|---|---|
{% assign lijst = site.data.begrippen | where: "domein", "Zaken" -%}
{% for b in lijst -%}
| **[{{ b.begrip }}]({% link {{ b.schema }} %})** | {{ b.betekenis }} | {{ b.inzage }} | {{ b.overzicht }} |
{% endfor %}
