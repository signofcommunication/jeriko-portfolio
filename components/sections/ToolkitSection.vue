<script setup lang="ts">
import { toolkit } from '~/data/site'

const { el, isVisible } = useReveal()
</script>

<template>
  <section ref="el" class="mx-auto max-w-content px-6 py-20 md:px-10 md:py-24">
    <div :class="['reveal', { 'is-visible': isVisible }]">
      <p class="mb-6 text-sm font-medium tracking-wide text-steel">The Toolkit</p>
      <ul class="flex flex-wrap gap-3">
        <li
          v-for="(tech, index) in toolkit"
          :key="tech"
          :class="[
            'reveal rounded-full border border-white/10 px-4 py-2 text-sm text-mist-dim transition hover:border-steel/40 hover:text-steel',
            index < 4 ? `reveal-delay-${index + 1}` : '',
            { 'is-visible': isVisible },
          ]"
        >
          {{ tech }}
        </li>
      </ul>
    </div>
  </section>
</template>
