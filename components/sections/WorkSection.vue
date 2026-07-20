<script setup lang="ts">
import { projects, experienceExtras, education } from '~/data/projects'

const { el, isVisible } = useReveal()
</script>

<template>
  <section id="work" ref="el" class="mx-auto max-w-content px-6 py-24 md:px-10 md:py-32">
    <div :class="['reveal', { 'is-visible': isVisible }]">
      <p class="mb-4 text-sm font-medium tracking-wide text-steel">Selected Work</p>
      <h2 class="max-w-2xl font-display text-4xl tracking-tightest text-mist md:text-5xl">
        Experience that
        <span class="italic text-mist-dim">ships.</span>
      </h2>
    </div>

    <div class="mt-16 space-y-0">
      <article
        v-for="(project, index) in projects"
        :key="project.company"
        :class="[
          'reveal group border-t border-white/[0.08] py-10 transition',
          `reveal-delay-${(index % 4) + 1}`,
          { 'is-visible': isVisible },
        ]"
      >
        <div class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div class="max-w-2xl">
            <p class="text-xs uppercase tracking-wider text-mist-faint">{{ project.period }}</p>
            <h3 class="mt-2 font-display text-3xl tracking-tightest text-mist transition group-hover:text-steel md:text-4xl">
              {{ project.company }}
            </h3>
            <p class="mt-1 text-sm text-steel">{{ project.role }}</p>
            <p class="mt-4 text-base leading-relaxed text-mist-dim">{{ project.summary }}</p>
            <ul class="mt-5 flex flex-wrap gap-2">
              <li
                v-for="tag in project.tags"
                :key="tag"
                class="rounded-full bg-white/[0.04] px-3 py-1 text-xs text-mist-dim"
              >
                {{ tag }}
              </li>
            </ul>
          </div>
          <p class="shrink-0 text-sm text-mist-faint md:pt-8">{{ project.location }}</p>
        </div>
      </article>
    </div>

    <div
      :class="[
        'reveal mt-16 grid gap-8 border-t border-white/[0.08] pt-10 sm:grid-cols-2 lg:grid-cols-3',
        { 'is-visible': isVisible },
      ]"
    >
      <div v-for="item in experienceExtras" :key="item.title">
        <h4 class="text-sm font-medium text-mist">{{ item.title }}</h4>
        <p class="mt-1 text-xs text-steel">{{ item.org }}</p>
        <p class="mt-2 text-sm text-mist-dim">{{ item.detail }}</p>
      </div>
      <div>
        <h4 class="text-sm font-medium text-mist">{{ education.degree }}</h4>
        <p class="mt-1 text-xs text-steel">{{ education.school }}</p>
        <p class="mt-2 text-sm text-mist-dim">{{ education.period }}</p>
      </div>
    </div>
  </section>
</template>
