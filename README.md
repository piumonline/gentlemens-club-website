# Gentlemen's Club website

Astro build of the Figma "Home" design (1512px desktop frame, plus responsive layouts for smaller and larger screens).

```sh
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
npm run check    # type-check
```

## Editing content

- `src/data/site.ts` – shared copy and the destination of the last "Contact Us" button
- `src/data/vehicles.ts` – fleet cards

## Heading font

The design sets the section headings in **Lastik**, a commercial font that is not included here.
Libre Caslon Condensed, scaled to the same width, is used instead. Once you have a web licence,
put the file at `src/assets/fonts/Lastik.woff2` and add this to `src/styles/global.css`:

```css
@font-face {
  font-family: 'Lastik';
  src: url('../assets/fonts/Lastik.woff2') format('woff2');
  font-display: swap;
}
```
