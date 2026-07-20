<template>
  <div class="relative min-h-screen">
    <div class="atmosphere" aria-hidden="true" />
    <AppNav />
    <main class="relative z-10">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
