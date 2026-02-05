# runmat-embed

> ⚠️ **Early Stage & Experimental** - This project is in very early development and should be considered experimental.

An embeddable web application for running MATLAB code in the browser using RunMat.

## Overview

runmat-embed provides an interactive MATLAB editor and execution environment that can be embedded as an iframe in documentation websites. It features:

- **Monaco Editor** with MATLAB syntax highlighting
- **RunMat integration** for executing MATLAB code in the browser
- **Console output** with execution results, errors, and warnings
- **URL-based script loading** via base64-encoded query parameters
- **Material-UI** for a clean, modern interface

## Setup

### Prerequisites

- Node.js 18+ and npm
- The `runmat_wasm_web.js` and `runmat_wasm_web_bg.wasm` files (WASM module for RunMat)

### Installation

1. Clone or navigate to this repository:
   ```bash
   cd runmat-embed
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. **Important:** Place the RunMat WASM files in the `src/` directory:
   ```bash
   # Copy runmat WASM files to src/
   cp /path/to/runmat_wasm_web.js src/
   cp /path/to/runmat_wasm_web_bg.wasm src/
   ```

   These files must be in the `src/` folder (not `public/`) because Vite requires ES modules to be within the source directory for proper bundling.

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Production Build

Build for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to be deployed.

Preview the production build:

```bash
npm run preview
```

## Usage

### Basic Usage

Open the application in your browser. You'll see a MATLAB editor with a default example script. Click the "Run" button to execute the code, and the results will appear in the Console tab.

### Loading Scripts via URL

You can pre-load a MATLAB script by passing it as a base64-encoded query parameter:

```
https://your-domain.com/?script=BASE64_ENCODED_SCRIPT
```

**Example:**

```javascript
// JavaScript example to encode a script
const script = `x = 1:10;\ny = x.^2;\ndisp(y)`;
const encoded = btoa(script);
const url = `https://your-domain.com/?script=${encoded}`;
```

### Embedding with the Web Component

RunMat Embed includes a custom web component `<runmat-embed>` that makes embedding even easier. This is the recommended way to embed RunMat in documentation, blog posts, or other web pages.

**Load the web component script:**

```html
<script src="https://magland.github.io/runmat-embed/runmat-embed.js"></script>
```

**Embed with inline script:**

```html
<runmat-embed>
  <iframe width="100%" height="600" frameborder="0"></iframe>
  <script type="text/plain" class="matlab-script">
% Your MATLAB code here
x = 1:10;
y = x.^2;
disp(y)
  </script>
</runmat-embed>
```

**Embed with external script file:**

```html
<runmat-embed script="./path/to/script.m">
  <iframe width="100%" height="600" frameborder="0"></iframe>
</runmat-embed>
```

**Attributes:**
- `script`: URL (relative or absolute) to a MATLAB script file
- `runmat-url`: Custom URL for the RunMat embed application (defaults to `https://magland.github.io/runmat-embed`)

See the [`examples/`](examples/) directory for complete working examples.

### Embedding in an iframe (Manual)

To manually embed runmat-embed in your documentation:

```html
<iframe 
  src="https://magland.github.io/runmat-embed/?script=BASE64_ENCODED_SCRIPT"
  width="100%"
  height="600"
  frameborder="0"
></iframe>
```

## Deployment

### GitHub Pages

This project is configured for deployment to GitHub Pages at https://magland.github.io/runmat-embed

The deployment workflow ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) automatically builds and deploys the application when changes are pushed to the `main` branch.

**Setup Requirements:**
1. Enable GitHub Pages in repository settings
2. Set the source to "GitHub Actions"
3. Push to the `main` branch to trigger deployment

The app will be available at: https://magland.github.io/runmat-embed

## License and Attribution

This project uses **RunMat by Dystr**, which is licensed under the MIT License with Attribution Requirements. 

### Attribution Requirements

As per the RunMat license, this application displays:
- "Powered by RunMat by Dystr" in the footer
- Links to the RunMat repository and license

The full RunMat license can be found in [`runmat_LICENSE.md`](runmat_LICENSE.md).

### RunMat License Summary

- ✅ Free to use, modify, and distribute
- ✅ Maintains attribution to "RunMat by Dystr"
- ✅ Open source under MIT with additional terms

For the complete license terms, see [`runmat_LICENSE.md`](runmat_LICENSE.md).

## Project Structure

```
runmat-embed/
├── public/
│   ├── runmat-embed.js        # Web component for easy embedding
│   └── vite.svg
├── src/
│   ├── components/
│   │   └── ConsoleOutput.tsx  # Console output display component
│   ├── hooks/
│   │   └── useRunMat.ts       # RunMat integration hook
│   ├── types/
│   │   └── runmat.d.ts        # TypeScript type definitions for RunMat
│   ├── runmat_wasm_web.js     # RunMat WASM module
│   ├── runmat_wasm_web.d.ts   # Type declaration for WASM module
│   ├── runmat_wasm_web_bg.wasm # RunMat WASM binary
│   ├── App.tsx                # Main application component
│   └── main.tsx               # Application entry point
├── examples/
│   ├── embed_example_1.html   # HTML embedding example with inline scripts
│   ├── embed_example_2.md     # Markdown embedding example
│   ├── embed_example_3.md     # External script file example
│   └── linear_system.m        # Sample MATLAB script
├── index.html                 # HTML entry point
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Technology Stack

- **Vite** - Build tool and development server
- **React** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Material-UI** - Component library
- **Monaco Editor** - Code editor (same as VS Code)
- **RunMat** - MATLAB execution engine (WASM)

## Development Notes

### RunMat Integration

The RunMat WASM module is loaded in [`index.html`](index.html) using dynamic import and made available globally via `window.initRunMat`. The files are located in the `src/` directory rather than `public/` to work with Vite's module bundler.

The [`useRunMat`](src/hooks/useRunMat.ts) hook manages:
- Initialization of the RunMat session
- Code execution
- GPU status checking
- Error handling

### Code Editor

The Monaco Editor is configured with:
- MATLAB language support
- Dark theme (vs-dark)
- Automatic layout adjustment
- Word wrap enabled

### Console Output

The [`ConsoleOutput`](src/components/ConsoleOutput.tsx) component displays:
- Standard output and error streams
- Return values
- Warnings
- Errors with line/column information
- Execution timing

## Troubleshooting

### "RunMat WASM module not loaded" Error

**Cause:** The `runmat_wasm_web.js` file is missing from the `public/` directory.

**Solution:** Copy `runmat_wasm_web.js` to the `public/` directory before running the application.

### Script parameter not loading

**Cause:** The base64 encoding may be incorrect or the URL is malformed.

**Solution:** Ensure you're using `btoa()` to encode the script and properly encoding the URL parameter.

## Contributing

When contributing to this project, please ensure:
1. All RunMat attribution requirements are maintained
2. TypeScript types are properly defined
3. The application remains embeddable and lightweight
4. Error handling is robust

## Support

For issues related to:
- **RunMat functionality**: See the [RunMat repository](https://github.com/flatironinstitute/runmat)
- **This application**: Open an issue in this repository
