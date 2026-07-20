<script setup lang="ts">
import { site } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative z-10 border-t border-white/[0.06]">
    <div class="mx-auto flex max-w-content flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
      <div>
        <p class="text-sm text-mist">{{ site.name }}</p>
        <p class="mt-1 text-xs text-mist-faint">{{ site.role }} · {{ site.location }}</p>
      </div>
      <nav class="flex flex-wrap gap-5 text-sm text-mist-dim" aria-label="Footer">
        <a
          v-for="item in site.nav"
          :key="item.href"
          :href="item.href"
          class="transition hover:text-mist"
        >
          {{ item.label }}
        </a>
        <a :href="site.linkedin" target="_blank" rel="noopener noreferrer" class="transition hover:text-mist">
          LinkedIn
        </a>
      </nav>
      <p class="text-xs text-mist-faint">
        © {{ year }} {{ site.shortName }}. Built with Nuxt.
      </p>
    </div>
  </footer>
</template>
