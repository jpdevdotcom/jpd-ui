# JPD UI demo

One page that shows what the skill produces: the palette in both themes, the type scale, DaisyUI components styled by the theme, a profile and project list, a settings list, and the motion rules you can try.

Live at [jpd-ui.pages.dev](https://jpd-ui.pages.dev), on Cloudflare Pages.

It's a Nuxt 4 app with Tailwind 4 and DaisyUI 5, and it uses the skill's own theme file, `skills/jpd-ui/assets/jpd-ui.css`, so nothing here is styled differently from what the skill hands to a new project.

```bash
cd demo
npm install
npm run dev
```

`npm run generate` builds a static site into `.output/public`.

`npm run deploy` builds it and uploads it to the `jpd-ui` Cloudflare Pages project (sign in first with `npx wrangler login`).
