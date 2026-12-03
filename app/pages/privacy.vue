<script setup>
import { computed } from 'vue'
const { t } = useTranslate()

useHead({
  title: computed(() => `${t('legal.privacyTitle')} | Kristal Teknoloji`),
  meta: [
    { name: 'description', content: computed(() => t('legal.privacyDesc')) }
  ]
})

const sections = computed(() => [
  { title: t('legal.privacyS1Title'), body: t('legal.privacyS1Body') },
  { title: t('legal.privacyS2Title'), body: t('legal.privacyS2Body') },
  { title: t('legal.privacyS3Title'), body: t('legal.privacyS3Body') },
  { title: t('legal.privacyS4Title'), body: t('legal.privacyS4Body') },
  { title: t('legal.privacyS5Title'), body: t('legal.privacyS5Body') }
])
</script>

<template>
  <div class="app-layout min-h-dvh text-[#0f141a] dark:text-[#f2f5f8] font-sans antialiased">
    <BgMesh />
    <AppHeader />

    <main id="main-content" tabindex="-1" class="pt-32 pb-24">
      <div class="max-w-4xl mx-auto px-6">
        <div class="mb-12">
          <div class="kt-badge mb-5">
            <span class="w-1.5 h-1.5 bg-[#00bed6]" aria-hidden="true"></span>
            {{ t('legal.privacyTag') }}
          </div>
          <h1 class="text-4xl sm:text-5xl font-bold text-[#0f141a] dark:text-white tracking-tight mb-4">
            {{ t('legal.privacyTitle') }}
          </h1>
          <p class="text-base sm:text-lg text-[#52565b] dark:text-[#9ea2a8] leading-relaxed mb-3">
            {{ t('legal.privacyDesc') }}
          </p>
          <p class="font-mono text-xs text-[#808284]">
            {{ t('legal.updated') }}
          </p>
        </div>

        <div class="space-y-6">
          <section
            v-for="(item, idx) in sections"
            :key="idx"
            class="kt-panel rounded-2xl p-6 sm:p-8"
          >
            <h2 class="text-lg sm:text-xl font-bold text-[#0f141a] dark:text-white mb-3">
              {{ item.title }}
            </h2>
            <p class="text-sm sm:text-base text-[#52565b] dark:text-[#c4c7cc] leading-relaxed">
              {{ item.body }}
            </p>
          </section>
        </div>

        <div class="mt-10 pt-8 border-t border-[#808284]/20 flex flex-wrap items-center justify-between gap-4">
          <NuxtLink
            to="/terms"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#00bed6]/35 bg-[#00bed6]/10 text-sm font-semibold text-[#00bed6] hover:bg-[#00bed6] hover:text-[#061014] transition-colors"
          >
            {{ t('legal.switchToTerms') }}
          </NuxtLink>
          <NuxtLink
            to="/"
            class="text-sm font-medium text-[#52565b] dark:text-[#9ea2a8] hover:text-[#00bed6] transition-colors"
          >
            {{ t('legal.backHome') }}
          </NuxtLink>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>
