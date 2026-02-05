# RunMat WASM Files Location

The `runmat_wasm_web.js` and `runmat_wasm_web_bg.wasm` files have been moved to the `src/` directory to work properly with Vite's module system.

Vite doesn't allow importing ES modules from the `public/` folder, so these files need to be in `src/` where they can be properly bundled.

## Current location:
```
src/
├── runmat_wasm_web.js
└── runmat_wasm_web_bg.wasm
```

