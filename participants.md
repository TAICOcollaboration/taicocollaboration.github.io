---
title: Participants
---

# 招待講演者

<table>
  <thead>
    <tr><th scope="col">Name</th><th scope="col">Affiliation</th></tr>
  </thead>
  <tbody>
    {%- for person in site.data.speakers %}
    <tr><td>{{ person.name | escape }}</td><td>{{ person.affiliation | escape }}</td></tr>
    {%- endfor %}
  </tbody>
</table>
