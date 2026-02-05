import { useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
  Link,
} from '@mui/material';
import { PlayArrow as PlayIcon } from '@mui/icons-material';
import Editor from '@monaco-editor/react';
import { useRunMat } from './hooks/useRunMat';
import { ConsoleOutput } from './components/ConsoleOutput';
import type { ExecutionResult } from './types/runmat';

const DEFAULT_SCRIPT = `% Welcome to RunMat!
% Try running some MATLAB code:

x = 1:10;
y = x.^2;
disp('Hello from RunMat!')
disp(['Sum of squares: ', num2str(sum(y))])
`;

// Get initial script from URL parameter or use default
const getInitialScript = (): string => {
  const params = new URLSearchParams(window.location.search);
  const scriptParam = params.get('script');
  
  if (scriptParam) {
    try {
      // Decode from base64
      return atob(scriptParam);
    } catch (err) {
      console.error('Failed to decode script parameter:', err);
      return DEFAULT_SCRIPT;
    }
  }
  
  return DEFAULT_SCRIPT;
};

function App() {
  const [code, setCode] = useState<string>(getInitialScript);
  const [tabValue, setTabValue] = useState(0);
  const [outputs, setOutputs] = useState<ExecutionResult[]>([]);
  const { isLoading, isExecuting, error: runmatError, execute, gpuStatus } = useRunMat();

  const handleRun = async () => {
    // Clear console output before running
    setOutputs([]);
    
    const result = await execute(code);
    
    if (result) {
      setOutputs([result]);
      // Auto-switch to console tab
      setTabValue(1);
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* App Bar */}
      <AppBar position="static" sx={{ bgcolor: 'grey.200', boxShadow: 1 }}>
        <Toolbar variant="dense" sx={{ minHeight: 40 }}>
          <Typography variant="body2" component="div" sx={{ flexGrow: 1, color: 'text.secondary', fontWeight: 500 }}>
            RunMat Embed
          </Typography>
          <Typography variant="caption" sx={{ mr: 2, color: 'text.secondary', opacity: 0.7 }}>
            {isLoading ? 'Loading...' : gpuStatus}
          </Typography>
          <Button
            variant="contained"
            size="small"
            color="success"
            startIcon={isExecuting ? <CircularProgress size={16} color="inherit" /> : <PlayIcon />}
            onClick={handleRun}
            disabled={isLoading || isExecuting}
            sx={{ textTransform: 'none' }}
          >
            {isExecuting ? 'Running...' : 'Run'}
          </Button>
        </Toolbar>
      </AppBar>

      {/* Error Alert */}
      {runmatError && (
        <Alert severity="error" sx={{ m: 2 }}>
          {runmatError}
        </Alert>
      )}

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Tabs */}
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Editor" />
          <Tab label="Console" />
        </Tabs>

        {/* Tab Panels */}
        <Box sx={{ flexGrow: 1, overflow: 'hidden', display: tabValue === 0 ? 'block' : 'none' }}>
          <Editor
            height="100%"
            defaultLanguage="matlab"
            value={code}
            onChange={(value) => setCode(value || '')}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              wordWrap: 'on',
              automaticLayout: true,
            }}
          />
        </Box>

        <Box sx={{ flexGrow: 1, overflow: 'hidden', display: tabValue === 1 ? 'block' : 'none', p: 2 }}>
          <ConsoleOutput outputs={outputs} />
        </Box>
      </Box>

      {/* Footer with attribution */}
      <Box
        sx={{
          p: 1,
          bgcolor: '#f5f5f5',
          borderTop: 1,
          borderColor: 'divider',
          textAlign: 'center',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Powered by{' '}
          <Link href="https://runmat.org" target="_blank" rel="noopener">
            RunMat by Dystr
          </Link>
          {' | '}
          <Link href="https://github.com/runmat-org/runmat/blob/main/LICENSE.md" target="_blank" rel="noopener">
            License
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}

export default App;
