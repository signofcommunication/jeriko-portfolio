export function useReveal(options: { immediate?: boolean } = {}) {
  const el = ref<HTMLElement | null>(null)
  const isVisible = ref(false)

  onMounted(async () => {
    await nextTick()

    if (!el.value) {
      isVisible.value = true
      return
    }

    if (
      options.immediate ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      isVisible.value = true
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          isVisible.value = true
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
    )

    observer.observe(el.value)

    // Fallback if the observer never fires (already in view, etc.)
    requestAnimationFrame(() => {
      if (!isVisible.value && el.value) {
        const rect = el.value.getBoundingClientRect()
        const inView = rect.top < window.innerHeight && rect.bottom > 0
        if (inView) isVisible.value = true
      }
    })

    onUnmounted(() => observer.disconnect())
  })

  return { el, isVisible }
}
