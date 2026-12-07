{% assign u = site.data.use_cases | where: "api", include.api | first -%}
> In **{{ u.domein }}**: als **{{ u.rol }}** wil ik **{{ u.functie }}**, zodat ik **{{ u.waarde }}**.
