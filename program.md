---
title: Program
---

# プログラム

{% for block in site.data.program %}
<table class="program">
  <caption>{{ block.date }}　{{ block.session }}　座長-{{ block.chair }}</caption>
  <tbody>
    {%- for talk in block.talks %}
    <tr>
      <th class="time" scope="row">{{ talk.time }}</th>
      <td>{{ talk.title | escape }}</td>
      <td class="speaker">{{ talk.speaker | escape }}</td>
    </tr>
    {%- endfor %}
  </tbody>
</table>
{% endfor %}
