// Type definitions for RunMat WASM module

export interface RunMatInitOptions {
  enableGpu?: boolean;
  enableJit?: boolean;
  telemetryConsent?: boolean;
}

export interface GpuStatus {
  active: boolean;
  adapter?: {
    name: string;
  };
}

export interface ExecutionResult {
  stdout?: Array<{
    text: string;
    stream: 'stdout' | 'stderr';
  }>;
  valueText?: string;
  warnings?: Array<{
    message: string;
  }>;
  workspace?: Workspace;
  executionTimeMs: number;
  error?: ExecutionError;
}

export interface ExecutionError {
  message: string;
  diagnostic?: string;
  span?: {
    line: number;
    column: number;
  };
}

export interface Workspace {
  values: WorkspaceVariable[];
}

export interface WorkspaceVariable {
  name: string;
  className: string;
  shape: number[];
  residency: 'cpu' | 'gpu';
  preview?: {
    values: number[];
    truncated: boolean;
  };
}

export interface RunMatSession {
  execute(code: string): Promise<ExecutionResult>;
  gpuStatus(): GpuStatus;
}

export interface RunMatWasm {
  initRunMat(options: RunMatInitOptions): Promise<RunMatSession>;
}
