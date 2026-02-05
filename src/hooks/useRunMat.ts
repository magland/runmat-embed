import { useState, useEffect, useCallback, useRef } from 'react';
import init from '../runmat_wasm_web.js';
import type { RunMatSession, ExecutionResult } from '../types/runmat';

interface UseRunMatReturn {
  session: RunMatSession | null;
  isLoading: boolean;
  isExecuting: boolean;
  error: string | null;
  execute: (code: string) => Promise<ExecutionResult | null>;
  gpuStatus: string;
}

export const useRunMat = (): UseRunMatReturn => {
  const [session, setSession] = useState<RunMatSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gpuStatus, setGpuStatus] = useState<string>('Unknown');
  const initializingRef = useRef(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    // Prevent double initialization
    if (initializingRef.current || initializedRef.current) {
      return;
    }

    const initializeRunMat = async () => {
      initializingRef.current = true;
      
      try {
        setIsLoading(true);
        setError(null);

        // Initialize the WASM module
        const wasm = await init();

        // Create a RunMat session
        const runmatSession = await wasm.initRunMat({
          enableGpu: false,  // Disable GPU to avoid WebGPU requirement
          enableJit: false,
          telemetryConsent: false
        });

        setSession(runmatSession);

        // Get GPU status
        const status = runmatSession.gpuStatus();
        if (status.active && status.adapter?.name) {
          setGpuStatus(`GPU: ${status.adapter.name}`);
        } else {
          setGpuStatus('CPU mode');
        }

        setIsLoading(false);
        initializedRef.current = true;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to initialize RunMat';
        setError(errorMessage);
        setIsLoading(false);
        initializingRef.current = false; // Allow retry on error
        console.error('RunMat initialization error:', err);
      }
    };

    initializeRunMat();
  }, []);

  const execute = useCallback(
    async (code: string): Promise<ExecutionResult | null> => {
      if (!session || isExecuting) return null;

      setIsExecuting(true);
      setError(null);

      try {
        const result = await session.execute(code);
        setIsExecuting(false);
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Execution failed';
        setError(errorMessage);
        setIsExecuting(false);
        console.error('Execution error:', err);
        return null;
      }
    },
    [session, isExecuting]
  );

  return {
    session,
    isLoading,
    isExecuting,
    error,
    execute,
    gpuStatus,
  };
};
