<script setup lang="ts">
import { site } from '~/data/site'

const { el, isVisible } = useReveal()
</script>

<template>
  <section id="contact" ref="el" class="mx-auto max-w-content px-6 py-24 md:px-10 md:py-32">
    <div :class="['reveal border-t border-white/[0.08] pt-14 md:pt-20', { 'is-visible': isVisible }]">
      <p class="mb-4 text-sm font-medium tracking-wide text-steel">Contact</p>
      <h2 class="max-w-xl font-display text-4xl tracking-tightest text-mist md:text-5xl">
        Let's build something
        <span class="italic text-mist-dim">worthwhile.</span>
      </h2>
      <p class="mt-5 max-w-lg text-base leading-relaxed text-mist-dim">
        Open to internships, collaborations, and full-stack opportunities.
        Drop a line — I'll get back to you.
      </p>
      <div class="mt-10 flex flex-wrap gap-4">
        <a
          :href="`mailto:${site.email}`"
          class="inline-flex items-center rounded-full bg-mist px-6 py-3 text-sm font-medium text-ink transition hover:bg-steel-soft"
        >
          {{ site.email }}
        </a>
        <a
          :href="site.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-mist transition hover:border-steel/50 hover:text-steel"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>
