---
layout: home
hero:
  name: Lessons Learned
  tagline: A chronological log of incidents, impact, causes, fixes, and related links.
  actions:
    - theme: brand
      text: How to Add a Log
      link: "/add-log"
---

<script setup lang="ts">
import { data as incidents } from "./incidents.data";
import { withBase } from "vitepress";
</script>

<section id="incident-log" class="incident-log">

## Incident Log

<p>
  Reports are listed newest first. Use the search box to find incidents by title,
  date, description, or report text.
</p>

<div v-if="incidents.length" class="incident-table-wrap">
  <table class="incident-table">
    <thead>
      <tr>
        <th>Date</th>
        <th>Incident</th>
        <th>Description</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="incident in incidents" :key="incident.url">
        <td class="incident-date">{{ incident.date }}</td>
        <td class="incident-title">
          <a :href="withBase(incident.url)">{{ incident.title }}</a>
        </td>
        <td class="incident-description">{{ incident.description }}</td>
      </tr>
    </tbody>
  </table>
</div>

<p v-else class="incident-empty">
  No incident reports have been added yet.
</p>

</section>
