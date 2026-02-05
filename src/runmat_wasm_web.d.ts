import type { RunMatWasm } from './types/runmat';

declare module './runmat_wasm_web.js' {
  const init: () => Promise<RunMatWasm>;
  export default init;
}
