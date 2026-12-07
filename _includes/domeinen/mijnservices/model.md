In het model van het domein MijnServices staat niet de zaak centraal, maar de **aanvraag**.

```mermaid
flowchart TB
  persoon["Aanvrager"] -->|doet| aanvraag["Aanvraag"]
  aanvraag -->|heeft één| uitkomst["Uitkomst"]
  aanvraag -->|wordt behandeld in een of meer| zaak["Zaak"]
  zaak -.->|vertaling per organisatie| uitkomst
```

| Begrip | Betekenis | Schema |
|---|---|---|
{% assign lijst = site.data.begrippen | where: "domein", "MijnServices" -%}
{% for b in lijst -%}
| **{{ b.begrip }}** | {{ b.betekenis }} | {% if b.schema %}[JSON]({% link {{ b.schema }} %}){% endif %} |
{% endfor -%}
| **Zaak** | Het werk van de organisatie, zoals vastgelegd in [ZGW 1.x](https://vng-realisatie.github.io/gemma-zaken/standaard/). | |


De **uitkomst** is iets anders dan de **zaakstatus**. Een zaakstatus zegt hoever de organisatie is met haar werk. In Amsterdam blijft een zaak bijvoorbeeld open nadat de vergunning is toegekend. De uitkomst is dan `toegekend`, terwijl de zaak nog loopt.
