```text
https://www.tiltshift.nl/zgw-next/schemas/zaken/v0/
```

| Schema | Beschrijft |
|---|---|
| [`Zaak.schema.json`]({% link schemas/zaken/v0/Zaak.schema.json %}) | Het werk van de organisatie |
| [`Zaaktype.schema.json`]({% link schemas/zaken/v0/Zaaktype.schema.json %}) | Wat er in een zaak kan gebeuren |
| [`Status.schema.json`]({% link schemas/zaken/v0/Status.schema.json %}) | Hoever de organisatie is met de zaak |
| [`Resultaat.schema.json`]({% link schemas/zaken/v0/Resultaat.schema.json %}) | Waarmee de zaak eindigt |
| [`Besluit.schema.json`]({% link schemas/zaken/v0/Besluit.schema.json %}) | Een formele beslissing die uit de zaak volgt |
| [`Rol.schema.json`]({% link schemas/zaken/v0/Rol.schema.json %}) | Wie bij de zaak betrokken is, en hoe |
| [`Document.schema.json`]({% link schemas/zaken/v0/Document.schema.json %}) | Een document dat bij de zaak hoort |
| [`Zaakobject.schema.json`]({% link schemas/zaken/v0/Zaakobject.schema.json %}) | Waar de zaak over gaat |
| [`ZaakInzage.schema.json`]({% link schemas/zaken/v0/ZaakInzage.schema.json %}) | Het antwoord van [`/zaak-inzage`]({% link domeinen/zaken/zaak-inzage.md %}) |

Deze schema's zijn afgeleid van de [OpenAPI-specificatie van Open Zaak 2.0](https://github.com/open-zaak/open-zaak/blob/ab58088f3bf91d83a0fb953920c499e2744f4d4a/src/openzaak/components/zaken/openapi.yaml). Voor `/zaakoverzicht` is er nog geen schema, omdat het antwoord nog wordt ontworpen.
