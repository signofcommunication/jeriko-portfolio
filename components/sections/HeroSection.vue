<script setup lang="ts">
import { site } from '~/data/site'

const { el, isVisible } = useReveal({ immediate: true })
</script>

<template>
  <section
    ref="el"
    class="mx-auto flex min-h-[100svh] max-w-content flex-col justify-center px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-32"
  >
    <div :class="['reveal', { 'is-visible': isVisible }]">
      <p class="mb-6 text-sm font-medium tracking-wide text-steel">
        {{ site.hero.eyebrow }}
      </p>
      <h1
        class="max-w-4xl font-display text-5xl leading-[1.05] tracking-tightest text-mist sm:text-6xl md:text-7xl lg:text-8xl"
      >
        <span
          v-for="(line, index) in site.hero.headline.split('\n')"
          :key="line"
          :class="['block', index > 0 ? 'italic text-mist-dim' : '']"
        >
          {{ line }}
        </span>
      </h1>
      <p class="mt-8 max-w-xl text-base leading-relaxed text-mist-dim md:text-lg">
        {{ site.hero.support }}
      </p>
      <div class="mt-10 flex flex-wrap gap-4">
        <a
          :href="`mailto:${site.email}`"
          class="inline-flex items-center rounded-full bg-mist px-6 py-3 text-sm font-medium text-ink transition hover:bg-steel-soft"
        >
          Start a Project
        </a>
        <a
          href="#work"
          class="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-mist transition hover:border-steel/50 hover:text-steel"
        >
          View Work
        </a>
      </div>
    </div>
  </section>
</template>
