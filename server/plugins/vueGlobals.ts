/**
 * Workaround for vue-router 5.5.2 SSR on Node.js:
 * vue-router.node.mjs sets global.__VUE_PROD_DEVTOOLS__ but omits
 * global.__VUE_OPTIONS_API__, causing ReferenceError during Nitro SSR navigation.
 */
export default defineNitroPlugin(() => {
  const g = globalThis as Record<string, unknown>
  if (typeof g.__VUE_OPTIONS_API__ === 'undefined') {
    g.__VUE_OPTIONS_API__ = true
  }
  if (typeof g.__VUE_PROD_DEVTOOLS__ === 'undefined') {
    g.__VUE_PROD_DEVTOOLS__ = false
  }
})
