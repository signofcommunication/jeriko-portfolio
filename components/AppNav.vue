<script setup lang="ts">
import { site } from '~/data/site'

const open = ref(false)

function close() {
  open.value = false
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink/70 backdrop-blur-md">
    <div class="mx-auto flex max-w-content items-center justify-between px-6 py-4 md:px-10">
      <a href="#" class="font-sans text-sm font-semibold tracking-wide text-mist transition hover:text-steel">
        {{ site.shortName }}
      </a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Primary">
        <a
          v-for="item in site.nav"
          :key="item.href"
          :href="item.href"
          class="text-sm text-mist-dim transition hover:text-mist"
        >
          {{ item.label }}
        </a>
        <a
          :href="`mailto:${site.email}`"
          class="rounded-full border border-white/10 px-4 py-1.5 text-sm text-mist transition hover:border-steel/40 hover:text-steel"
        >
          Start a Project
        </a>
      </nav>

      <button
        type="button"
        class="inline-flex items-center justify-center rounded-md p-2 text-mist-dim md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        aria-label="Toggle menu"
        @click="open = !open"
      >
        <span class="sr-only">Menu</span>
        <svg v-if="!open" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <nav
      v-show="open"
      id="mobile-nav"
      class="border-t border-white/[0.06] bg-ink/95 px-6 py-4 md:hidden"
      aria-label="Mobile"
    >
      <div class="flex flex-col gap-4">
        <a
          v-for="item in site.nav"
          :key="item.href"
          :href="item.href"
          class="text-sm text-mist-dim"
          @click="close"
        >
          {{ item.label }}
        </a>
        <a :href="`mailto:${site.email}`" class="text-sm text-steel" @click="close">
          Start a Project
        </a>
      </div>
    </nav>
  </header>
</template>
