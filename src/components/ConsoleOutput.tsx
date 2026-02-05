import { Box, Typography, Paper } from '@mui/material';
import type { ExecutionResult } from '../types/runmat';

interface ConsoleOutputProps {
  outputs: ExecutionResult[];
}

export const ConsoleOutput = ({ outputs }: ConsoleOutputProps) => {
  return (
    <Paper
      sx={{
        height: '100%',
        overflow: 'auto',
        bgcolor: '#1e1e1e',
        color: '#d4d4d4',
        p: 2,
        fontFamily: 'monospace',
        fontSize: '14px',
      }}
    >
      {outputs.length === 0 ? (
        <Typography sx={{ color: '#858585', fontStyle: 'italic' }}>
          No output yet. Run your script to see results.
        </Typography>
      ) : (
        outputs.map((result, resultIdx) => (
          <Box key={resultIdx} sx={{ mb: 2 }}>
            <Typography
              sx={{
                color: '#569cd6',
                fontFamily: 'monospace',
                fontSize: '12px',
                mb: 1,
              }}
            >
              {'>> Execution #' + (resultIdx + 1)}
            </Typography>

            {/* Standard output */}
            {result.stdout &&
              result.stdout.map((entry, entryIdx) => (
                <Typography
                  key={entryIdx}
                  sx={{
                    color: entry.stream === 'stderr' ? '#f48771' : '#d4d4d4',
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {entry.text}
                </Typography>
              ))}

            {/* Value output */}
            {result.valueText && (
              <Typography
                sx={{
                  color: '#4ec9b0',
                  fontFamily: 'monospace',
                  whiteSpace: 'pre-wrap',
                  mt: 1,
                }}
              >
                {'ans = ' + result.valueText}
              </Typography>
            )}

            {/* Warnings */}
            {result.warnings &&
              result.warnings.map((warning, warnIdx) => (
                <Typography
                  key={warnIdx}
                  sx={{
                    color: '#dcdcaa',
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                    mt: 1,
                  }}
                >
                  {'Warning: ' + warning.message}
                </Typography>
              ))}

            {/* Errors */}
            {result.error && (
              <Box sx={{ mt: 1 }}>
                <Typography
                  sx={{
                    color: '#f48771',
                    fontFamily: 'monospace',
                    fontWeight: 'bold',
                  }}
                >
                  Error:
                </Typography>
                <Typography
                  sx={{
                    color: '#f48771',
                    fontFamily: 'monospace',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {result.error.diagnostic || result.error.message}
                </Typography>
                {result.error.span && (
                  <Typography
                    sx={{
                      color: '#f48771',
                      fontFamily: 'monospace',
                      fontSize: '12px',
                      mt: 0.5,
                    }}
                  >
                    {`At line ${result.error.span.line}, column ${result.error.span.column}`}
                  </Typography>
                )}
              </Box>
            )}

            {/* Execution time */}
            <Typography
              sx={{
                color: '#4ec9b0',
                fontFamily: 'monospace',
                fontSize: '12px',
                mt: 1,
              }}
            >
              {`Execution completed in ${result.executionTimeMs.toFixed(2)}ms`}
            </Typography>
          </Box>
        ))
      )}
    </Paper>
  );
};
