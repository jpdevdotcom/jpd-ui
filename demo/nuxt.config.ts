import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: { strict: true },
  app: {
    head: {
      htmlAttrs: { lang: 'en', 'data-theme': 'jpd-light' },
      title: 'JPD UI, a calm and minimal UI system for Nuxt and DaisyUI',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'A live demo of JPD UI: hairline panels, one blue accent, Geist type and calm motion, built with Nuxt and DaisyUI.',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400..700&display=swap' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      script: [
        {
          // Apply the saved theme before first paint so there is no flash.
          innerHTML:
            "try{var t=localStorage.getItem('jpd-ui-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'jpd-dark':'jpd-light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}",
          tagPosition: 'head',
        },
      ],
    },
  },
})
