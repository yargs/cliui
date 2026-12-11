# Browser wrapping smoke test

From the repository root:

```sh
npm ci
npm exec --yes --package=esbuild@0.25.12 -- esbuild test/browser/wrapping.mjs --bundle --platform=browser --outfile=build/browser-wrapping.js
```

Open `test/browser/wrapping.html` in a browser. It should display
`PASS: browser wrapping tests`. This checks wrapping and column alignment
through the public entry point in a browser bundle. It also checks that
wrapping wide Unicode text preserves ANSI styles.
