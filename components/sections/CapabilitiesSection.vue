<script setup lang="ts">
import { capabilities } from '~/data/site'

const { el, isVisible } = useReveal()
</script>

<template>
  <section id="about" ref="el" class="mx-auto max-w-content px-6 py-24 md:px-10 md:py-32">
    <div :class="['reveal', { 'is-visible': isVisible }]">
      <p class="mb-4 text-sm font-medium tracking-wide text-steel">Capabilities</p>
      <h2 class="max-w-2xl font-display text-4xl tracking-tightest text-mist md:text-5xl">
        The intersection of
        <span class="italic text-mist-dim">craft and systems.</span>
      </h2>
      <p class="mt-5 max-w-2xl text-base leading-relaxed text-mist-dim">
        Engineering is more than writing code. It is designing interfaces that feel inevitable,
        solving problems with ruthless simplicity, and shipping work that lasts.
      </p>
    </div>

    <div class="mt-16 grid gap-10 sm:grid-cols-2 lg:gap-12">
      <article
        v-for="(item, index) in capabilities"
        :key="item.title"
        :class="[
          'reveal border-t border-white/[0.08] pt-6',
          `reveal-delay-${(index % 4) + 1}`,
          { 'is-visible': isVisible },
        ]"
      >
        <h3 class="font-sans text-lg font-medium text-mist">{{ item.title }}</h3>
        <p class="mt-3 text-sm leading-relaxed text-mist-dim">{{ item.body }}</p>
      </article>
    </div>
  </section>
</template>
