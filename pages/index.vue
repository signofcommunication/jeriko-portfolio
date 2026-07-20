<script setup lang="ts">
import { site } from '~/data/site'

useSeoMeta({
  title: site.seo.title,
  description: site.seo.description,
  ogTitle: site.seo.title,
  ogDescription: site.seo.description,
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div>
    <SectionsHeroSection />
    <SectionsCapabilitiesSection />
    <SectionsToolkitSection />
    <SectionsWorkSection />
    <SectionsContactSection />
  </div>
</template>
